// utils/perlerUtils.js

// 定义像素化模式
const PixelationMode = {
  Dominant: 'dominant', // 卡通模式（主色）
  Average: 'average', // 真实模式（平均色）
};

// 透明键定义
const TRANSPARENT_KEY = 'ERASE';

// 透明色数据
const transparentColorData = {
  key: TRANSPARENT_KEY,
  color: '#FFFFFF',
  isExternal: true
};

// --- 必要的类型定义说明 (JS中无接口，仅作说明) ---
// RgbColor: { r: number; g: number; b: number;}
// PaletteColor: { key: string; hex: string; rgb: RgbColor;}
// MappedPixel: { x: number; y: number; originalRgb: RgbColor; rgb: RgbColor; hex: string; key: string; distance: number; }

/**
 * 将十六进制颜色字符串转换为 RGB 对象。
 * @param hex 十六进制颜色字符串 (e.g., "#RRGGBB")
 * @returns {RgbColor} RGB 对象
 */
function hexToRgb(hex) {
  const bigint = parseInt(hex.slice(1), 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return { r, g, b };
}

/**
 * 计算两个 RGB 颜色之间的欧几里得距离。
 * @param rgb1 {RgbColor} 第一个 RGB 颜色
 * @param rgb2 {RgbColor} 第二个 RGB 颜色
 * @returns {number} 颜色距离
 */
function colorDistance(rgb1, rgb2) {
  return Math.sqrt(
    Math.pow(rgb1.r - rgb2.r, 2) +
    Math.pow(rgb1.g - rgb2.g, 2) +
    Math.pow(rgb1.b - rgb2.b, 2)
  );
}

/**
 * 在给定调色板中找到与目标 RGB 颜色最接近的颜色。
 * @param targetRgb {RgbColor} 目标 RGB 颜色
 * @param palette {PaletteColor[]} 调色板数组
 * @returns {PaletteColor} 最接近的调色板颜色
 */
function findClosestPaletteColor(targetRgb, palette) {
  let closestColor = null;
  let minDistance = Infinity;

  for (const color of palette) {
    const dist = colorDistance(targetRgb, color.rgb);
    if (dist < minDistance) {
      minDistance = dist;
      closestColor = color;
    }
  }
  return closestColor;
}

/**
 * 计算单元格的代表颜色（平均色或主色）。
 * @param imageData 包含像素数据的 ImageData 对象
 * @param startX 区域起始 X 坐标
 * @param startY 区域起始 Y 坐标
 * @param width 区域宽度
 * @param height 区域高度
 * @param mode 像素化模式
 * @returns 代表色的 RGB 对象，或 null（如果区域无效或全透明）
 */
function calculateCellRepresentativeColor(
  imageData,
  startX,
  startY,
  width,
  height,
  mode
) {
  const data = imageData.data;
  const imgWidth = imageData.width;
  let rSum = 0, gSum = 0, bSum = 0;
  let pixelCount = 0;
  const colorCountsInCell = {};
  let dominantColorRgb = null;
  let maxCount = 0;

  const endX = startX + width;
  const endY = startY + height;

  for (let y = startY; y < endY; y++) {
    for (let x = startX; x < endX; x++) {
      const index = (y * imgWidth + x) * 4;
      // 检查 alpha 通道，忽略完全透明的像素
      if (data[index + 3] < 128) continue;

      const r = data[index];
      const g = data[index + 1];
      const b = data[index + 2];

      pixelCount++;

      if (mode === PixelationMode.Average) {
        rSum += r;
        gSum += g;
        bSum += b;
      } else { // Dominant mode
        const colorKey = `${r},${g},${b}`;
        colorCountsInCell[colorKey] = (colorCountsInCell[colorKey] || 0) + 1;
        if (colorCountsInCell[colorKey] > maxCount) {
          maxCount = colorCountsInCell[colorKey];
          dominantColorRgb = { r, g, b };
        }
      }
    }
  }

  if (pixelCount === 0) {
    return null; // 区域内没有不透明像素
  }

  if (mode === PixelationMode.Average) {
    return {
      r: Math.round(rSum / pixelCount),
      g: Math.round(gSum / pixelCount),
      b: Math.round(bSum / pixelCount),
    };
  } else { // Dominant mode
    return dominantColorRgb;
  }
}

/**
 * 根据原始图像数据、网格尺寸、调色板和模式计算像素化网格数据。
 * @param originalCtx Canvas 2D Context，用于获取原始图像数据
 * @param imgWidth 原始图像宽度
 * @param imgHeight 原始图像高度
 * @param N 网格横向数量
 * @param M 网格纵向数量
 * @param palette 当前使用的调色板
 * @param mode 像素化模式 (Dominant/Average)
 * @param t1FallbackColor T1 或其他备用颜色数据 (当前未直接使用，但保留接口)
 * @returns {MappedPixel[][]} 计算后的 MappedPixel 网格数据
 */
function calculatePixelGrid(
  originalCtx,
  imgWidth,
  imgHeight,
  N,
  M,
  palette,
  mode,
  t1FallbackColor // 传入备用色
) {
  const pixelGrid = Array(M).fill(null).map(() => Array(N).fill(transparentColorData));
  const cellWidthOriginal = imgWidth / N;
  const cellHeightOriginal = imgHeight / M;

  let fullImageData = null;
  try {
    fullImageData = originalCtx.getImageData(0, 0, imgWidth, imgHeight);
  } catch (e) {
    console.error("Failed to get full image data:", e);
    return pixelGrid;
  }

  for (let j = 0; j < M; j++) {
    for (let i = 0; i < N; i++) {
      const startXOriginal = Math.floor(i * cellWidthOriginal);
      const startYOriginal = Math.floor(j * cellHeightOriginal);
      const endXOriginal = Math.min(imgWidth, Math.ceil((i + 1) * cellWidthOriginal));
      const endYOriginal = Math.min(imgHeight, Math.ceil((j + 1) * cellHeightOriginal));
      const currentCellWidth = Math.max(1, endXOriginal - startXOriginal);
      const currentCellHeight = Math.max(1, endYOriginal - startYOriginal);

      const representativeRgb = calculateCellRepresentativeColor(
        fullImageData,
        startXOriginal,
        startYOriginal,
        currentCellWidth,
        currentCellHeight,
        mode
      );

      let finalCellColorData;
      if (representativeRgb) {
        const closestBead = findClosestPaletteColor(representativeRgb, palette);
        finalCellColorData = { key: closestBead.key, color: closestBead.hex, rgb: closestBead.rgb };
      } else {
        finalCellColorData = { ...transparentColorData };
      }
      pixelGrid[j][i] = finalCellColorData;
    }
  }
  return pixelGrid;
}


/**
 * 背景移除：从所有边界单元格开始洪水填充，
 * 标记与边界连通且颜色属于背景色号列表的单元格为透明。
 * @param pixelGrid {MappedPixel[][]} 像素化网格
 * @param backgroundKeys {string[]} 背景色号列表
 * @returns {MappedPixel[][]} 处理后的像素化网格
 */
function removeBackground(pixelGrid, backgroundKeys) {
  if (!pixelGrid || pixelGrid.length === 0 || pixelGrid[0].length === 0) {
    return pixelGrid;
  }

  const M = pixelGrid.length;
  const N = pixelGrid[0].length;
  const visited = Array(M).fill(null).map(() => Array(N).fill(false));
  const queue = [];

  for (let y = 0; y < M; y++) {
    for (let x = 0; x < N; x++) {
      if (x === 0 || x === N - 1 || y === 0 || y === M - 1) {
        const cell = pixelGrid[y][x];
        if (cell && cell.key && backgroundKeys.includes(cell.key) && !visited[y][x]) {
          queue.push({ x, y });
          visited[y][x] = true;
        }
      }
    }
  }

  const directions = [
    { dx: 0, dy: -1 },
    { dx: 0, dy: 1 },
    { dx: -1, dy: 0 },
    { dx: 1, dy: 0 },
  ];

  while (queue.length > 0) {
    const { x, y } = queue.shift();
    pixelGrid[y][x] = { ...transparentColorData };

    for (const { dx, dy } of directions) {
      const nx = x + dx;
      const ny = y + dy;
      if (
        nx >= 0 && nx < N &&
        ny >= 0 && ny < M &&
        !visited[ny][nx]
      ) {
        const cell = pixelGrid[ny][nx];
        if (cell && cell.key && backgroundKeys.includes(cell.key)) {
          queue.push({ x: nx, y: ny });
          visited[ny][nx] = true;
        }
      }
    }
  }

  return pixelGrid;
}

module.exports = {
  PixelationMode,
  hexToRgb,
  colorDistance,
  findClosestPaletteColor,
  calculateCellRepresentativeColor,
  calculatePixelGrid,
  removeBackground,
  TRANSPARENT_KEY,
  transparentColorData
};