/**
 * MedDiet Pro — Generador Nativo de Códigos QR en SVG (ISO/IEC 18004 · 0 librerías externas)
 * Codifica cualquier URL o código de sincronización familiar en modo Byte (Nivel L)
 * con corrección de errores Reed-Solomon sobre GF(256) para escaneo directo con la cámara del móvil.
 */

const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);

(function initGaloisField() {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) {
    GF_EXP[i] = GF_EXP[i - 255];
  }
})();

function gfMul(a, b) {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function getGeneratorPoly(degree) {
  let poly = new Uint8Array([1]);
  for (let i = 0; i < degree; i++) {
    const next = new Uint8Array(poly.length + 1);
    const root = GF_EXP[i];
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], root);
    }
    poly = next;
  }
  return poly;
}

function computeReedSolomon(data, ecLen) {
  const gen = getGeneratorPoly(ecLen);
  const msg = new Uint8Array(data.length + ecLen);
  msg.set(data, 0);
  for (let i = 0; i < data.length; i++) {
    const coef = msg[i];
    if (coef !== 0) {
      for (let j = 0; j < gen.length; j++) {
        msg[i + j] ^= gfMul(gen[j], coef);
      }
    }
  }
  return msg.slice(data.length);
}

// Parámetros ISO/IEC 18004 Nivel L (Versiones 1 a 10)
const QR_VERSION_TABLE_L = [
  null,
  { version: 1, totalCodewords: 26, ecCodewordsPerBlock: 7, blocks: 1, align: [] },
  { version: 2, totalCodewords: 44, ecCodewordsPerBlock: 10, blocks: 1, align: [6, 18] },
  { version: 3, totalCodewords: 70, ecCodewordsPerBlock: 15, blocks: 1, align: [6, 22] },
  { version: 4, totalCodewords: 100, ecCodewordsPerBlock: 20, blocks: 1, align: [6, 26] },
  { version: 5, totalCodewords: 134, ecCodewordsPerBlock: 26, blocks: 1, align: [6, 30] },
  { version: 6, totalCodewords: 172, ecCodewordsPerBlock: 18, blocks: 2, align: [6, 34] },
  { version: 7, totalCodewords: 196, ecCodewordsPerBlock: 20, blocks: 2, align: [6, 22, 38] },
  { version: 8, totalCodewords: 242, ecCodewordsPerBlock: 24, blocks: 2, align: [6, 24, 42] },
  { version: 9, totalCodewords: 292, ecCodewordsPerBlock: 30, blocks: 2, align: [6, 26, 46] },
  { version: 10, totalCodewords: 346, ecCodewordsPerBlock: 18, blocks: 4, align: [6, 28, 50] }
];

function selectQrVersion(byteLen) {
  for (let v = 1; v <= 10; v++) {
    const spec = QR_VERSION_TABLE_L[v];
    const dataCapacityBytes = spec.totalCodewords - spec.ecCodewordsPerBlock * spec.blocks;
    const headerOverhead = v <= 9 ? 2 : 3;
    if (byteLen + headerOverhead <= dataCapacityBytes) {
      return spec;
    }
  }
  return QR_VERSION_TABLE_L[10];
}

function encodeDataCodewords(utf8Bytes, spec) {
  const totalDataCodewords = spec.totalCodewords - spec.ecCodewordsPerBlock * spec.blocks;
  const countBits = spec.version <= 9 ? 8 : 16;
  const maxPayload = Math.min(utf8Bytes.length, totalDataCodewords - (countBits === 8 ? 2 : 3));
  const payload = utf8Bytes.slice(0, maxPayload);

  const bits = [];
  const pushBits = (val, len) => {
    for (let i = len - 1; i >= 0; i--) {
      bits.push((val >>> i) & 1);
    }
  };

  // Modo Byte (0100)
  pushBits(0b0100, 4);
  pushBits(payload.length, countBits);
  for (let i = 0; i < payload.length; i++) {
    pushBits(payload[i], 8);
  }

  // Terminador (hasta 4 ceros)
  const maxBits = totalDataCodewords * 8;
  const termLen = Math.min(4, maxBits - bits.length);
  pushBits(0, termLen);

  // Relleno hasta múltiplo de 8
  while (bits.length % 8 !== 0) {
    bits.push(0);
  }

  const codewords = new Uint8Array(totalDataCodewords);
  let byteIdx = 0;
  for (let i = 0; i < bits.length; i += 8) {
    let b = 0;
    for (let j = 0; j < 8; j++) {
      b = (b << 1) | bits[i + j];
    }
    codewords[byteIdx++] = b;
  }

  // Pad bytes alternos 0xEC, 0x11
  let padToggle = true;
  while (byteIdx < totalDataCodewords) {
    codewords[byteIdx++] = padToggle ? 0xec : 0x11;
    padToggle = !padToggle;
  }

  // Dividir en bloques y calcular Reed-Solomon
  const blockDataLen = Math.floor(totalDataCodewords / spec.blocks);
  const dataBlocks = [];
  const ecBlocks = [];
  let offset = 0;
  for (let b = 0; b < spec.blocks; b++) {
    const slice = codewords.slice(offset, offset + blockDataLen);
    offset += blockDataLen;
    dataBlocks.push(slice);
    ecBlocks.push(computeReedSolomon(slice, spec.ecCodewordsPerBlock));
  }

  // Intercalar bloques
  const finalCodewords = [];
  for (let i = 0; i < blockDataLen; i++) {
    for (let b = 0; b < spec.blocks; b++) {
      finalCodewords.push(dataBlocks[b][i]);
    }
  }
  for (let i = 0; i < spec.ecCodewordsPerBlock; i++) {
    for (let b = 0; b < spec.blocks; b++) {
      finalCodewords.push(ecBlocks[b][i]);
    }
  }

  return finalCodewords;
}

function computeFormatBits(ecLevelBits, maskPattern) {
  const data = (ecLevelBits << 3) | maskPattern;
  let rem = data << 10;
  const gen = 0b10100110111;
  for (let i = 14; i >= 10; i--) {
    if ((rem >>> i) & 1) {
      rem ^= gen << (i - 10);
    }
  }
  return ((data << 10) | rem) ^ 0b101010000010010;
}

/**
 * Genera una matriz QR ISO/IEC 18004 y devuelve un código SVG limpio y escalable.
 *
 * @param {string} text - URL o código a codificar en el QR
 * @param {Object} [options={}]
 * @param {number} [options.size=210] - Tamaño del SVG en píxeles
 * @param {string} [options.darkColor='#1C231D'] - Color de los módulos oscuros
 * @param {string} [options.lightColor='#FFFFFF'] - Color del fondo
 * @returns {string} Código HTML <svg>
 */
export function generateQrCodeSvg(text, options = {}) {
  const {
    size = 210,
    darkColor = '#1C231D',
    lightColor = '#FFFFFF'
  } = options;

  const encoder = new TextEncoder();
  const utf8Bytes = encoder.encode(String(text || 'MEDDIET-PRO'));
  const spec = selectQrVersion(utf8Bytes.length);
  const modulesCount = spec.version * 4 + 17;

  const matrix = Array.from({ length: modulesCount }, () => new Uint8Array(modulesCount));
  const isFunction = Array.from({ length: modulesCount }, () => new Uint8Array(modulesCount));

  const setFunctionModule = (r, c, dark) => {
    if (r < 0 || r >= modulesCount || c < 0 || c >= modulesCount) return;
    matrix[r][c] = dark ? 1 : 0;
    isFunction[r][c] = 1;
  };

  // 1. Finder patterns (3 esquinas + separadores blancos)
  const placeFinder = (row, col) => {
    for (let dy = -1; dy <= 7; dy++) {
      for (let dx = -1; dx <= 7; dx++) {
        const r = row + dy;
        const c = col + dx;
        if (r < 0 || r >= modulesCount || c < 0 || c >= modulesCount) continue;
        const inOuter = dy >= 0 && dy <= 6 && dx >= 0 && dx <= 6;
        const isBorder = dy === 0 || dy === 6 || dx === 0 || dx === 6;
        const isCenter = dy >= 2 && dy <= 4 && dx >= 2 && dx <= 4;
        setFunctionModule(r, c, inOuter && (isBorder || isCenter));
      }
    }
  };

  placeFinder(0, 0);
  placeFinder(0, modulesCount - 7);
  placeFinder(modulesCount - 7, 0);

  // 2. Timing patterns
  for (let i = 8; i < modulesCount - 8; i++) {
    setFunctionModule(6, i, i % 2 === 0);
    setFunctionModule(i, 6, i % 2 === 0);
  }

  // 3. Alignment patterns
  const alignCoords = spec.align;
  for (let i = 0; i < alignCoords.length; i++) {
    for (let j = 0; j < alignCoords.length; j++) {
      const r = alignCoords[i];
      const c = alignCoords[j];
      if (isFunction[r][c]) continue;
      for (let dy = -2; dy <= 2; dy++) {
        for (let dx = -2; dx <= 2; dx++) {
          const isDark = Math.max(Math.abs(dx), Math.abs(dy)) !== 1;
          setFunctionModule(r + dy, c + dx, isDark);
        }
      }
    }
  }

  // 4. Dark module fijo y reserva de áreas de formato
  setFunctionModule(4 * spec.version + 9, 8, true);
  for (let i = 0; i < 9; i++) {
    if (!isFunction[8][i]) setFunctionModule(8, i, false);
    if (!isFunction[i][8]) setFunctionModule(i, 8, false);
  }
  for (let i = 0; i < 8; i++) {
    setFunctionModule(8, modulesCount - 1 - i, false);
    setFunctionModule(modulesCount - 1 - i, 8, false);
  }

  // 5. Colocar bits de datos y corrección Reed-Solomon en zigzag
  const codewords = encodeDataCodewords(utf8Bytes, spec);
  const dataBits = [];
  for (let i = 0; i < codewords.length; i++) {
    for (let b = 7; b >= 0; b--) {
      dataBits.push((codewords[i] >>> b) & 1);
    }
  }

  let bitIdx = 0;
  let upward = true;
  for (let rightCol = modulesCount - 1; rightCol >= 1; rightCol -= 2) {
    if (rightCol === 6) rightCol = 5; // Saltar columna de timing vertical
    for (let step = 0; step < modulesCount; step++) {
      const r = upward ? modulesCount - 1 - step : step;
      for (let dx = 0; dx < 2; dx++) {
        const c = rightCol - dx;
        if (!isFunction[r][c]) {
          const bit = bitIdx < dataBits.length ? dataBits[bitIdx++] : 0;
          // Aplicar máscara 0: (r + c) % 2 === 0
          const maskedBit = (r + c) % 2 === 0 ? bit ^ 1 : bit;
          matrix[r][c] = maskedBit;
        }
      }
    }
    upward = !upward;
  }

  // 6. Escribir bits de información de formato (Nivel L = 01, Máscara 0 = 000)
  const formatBits = computeFormatBits(0b01, 0);
  for (let i = 0; i <= 5; i++) setFunctionModule(8, i, ((formatBits >>> i) & 1) === 1);
  setFunctionModule(8, 7, ((formatBits >>> 6) & 1) === 1);
  setFunctionModule(8, 8, ((formatBits >>> 7) & 1) === 1);
  setFunctionModule(7, 8, ((formatBits >>> 8) & 1) === 1);
  for (let i = 9; i < 15; i++) setFunctionModule(14 - i, 8, ((formatBits >>> i) & 1) === 1);

  for (let i = 0; i < 8; i++) setFunctionModule(8, modulesCount - 1 - i, ((formatBits >>> i) & 1) === 1);
  for (let i = 8; i < 15; i++) setFunctionModule(modulesCount - 15 + i, 8, ((formatBits >>> i) & 1) === 1);

  // 7. Construir SVG con margen silencioso de 3 módulos
  const margin = 3;
  const viewBoxSize = modulesCount + margin * 2;
  const paths = [];
  for (let r = 0; r < modulesCount; r++) {
    for (let c = 0; c < modulesCount; c++) {
      if (matrix[r][c]) {
        paths.push(`M${c + margin},${r + margin}h1v1h-1z`);
      }
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${viewBoxSize} ${viewBoxSize}" width="${size}" height="${size}" role="img" aria-label="Código QR de sincronización familiar MedDiet Pro" style="border-radius: 10px; border: 1px solid #E4DEC9; background: ${lightColor}; display: block; margin: 0 auto;">
    <rect width="100%" height="100%" fill="${lightColor}" />
    <path d="${paths.join('')}" fill="${darkColor}" shape-rendering="crispEdges" />
  </svg>`;
}
