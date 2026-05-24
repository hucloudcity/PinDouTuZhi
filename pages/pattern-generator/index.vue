<template>
  <view class="pattern-generator-container">
    <view class="custom-nav-bar" :style="{ paddingTop: statusBarHeight + 'px' }">
      <view class="nav-content">
        <text class="back-icon" @click="onBack">ᐸ</text>
        <text class="nav-title">拼豆底稿生成器</text>
      </view>
    </view>

    <view class="main-content">
      <view class="controls-section">
        <view class="control-card">
          <text class="label">粒度</text>
          <view class="stepper">
            <text class="stepper-btn" @click="changeGridN(-1)">-</text>
            <text class="stepper-value">{{ gridN }}</text>
            <text class="stepper-btn" @click="changeGridN(1)">+</text>
          </view>
        </view>
        <view class="control-card">
          <text class="label">颜色合并</text>
          <view class="stepper">
            <text class="stepper-btn" @click="changeColorMerge(-5)">-</text>
            <text class="stepper-value">{{ colorMergeValue }}</text>
            <text class="stepper-btn" @click="changeColorMerge(5)">+</text>
          </view>
        </view>
        <view class="control-card">
          <text class="label">色系</text>
          <picker @change="onColorSystemChange" :value="colorSystemIndex" :range="colorSystemNames">
            <view class="picker-display">
              <text>{{ colorSystemNames[colorSystemIndex] }}</text>
              <text class="dropdown-arrow">▼</text>
            </view>
          </picker>
        </view>
      </view>

      <view class="canvas-section">
        <view class="canvas-placeholder" v-if="!originalImage">
          <text>空白画布</text>
        </view>
        <canvas
          type="2d"
          id="pixelCanvas"
          class="pixel-canvas"
          :style="{ width: canvasDisplayWidth + 'px', height: canvasDisplayHeight + 'px' }"
          :class="{ 'canvas-hidden': !originalImage }"
        ></canvas>
        <canvas
          type="2d"
          id="downloadCanvas"
          class="download-canvas-hidden"
          :style="{ width: '1px', height: '1px' }"
        ></canvas>

        <view class="canvas-buttons">
          <button class="action-button import-button" @click="chooseImage">导入</button>
          <button class="action-button download-button" @click="downloadImage">下载</button>
        </view>
      </view>

      <view class="color-management-section">
        <view class="section-header">
          <text class="title">颜色管理</text>
          <view class="nav-arrows">
            <text class="arrow" @click="scrollColors(-1)">ᐸ</text>
            <text class="arrow" @click="scrollColors(1)">ᐳ</text>
          </view>
        </view>
        <view class="color-hint">
          <text class="hint-text">去杂色</text>
          <text>点击下方颜色块去除（用已有颜色替代）</text>
        </view>
        <view class="color-palette">
          <text v-if="colorPalette.length === 0" class="no-data">暂无数据</text>
          <scroll-view class="color-scroll-view" scroll-x="true" enable-flex="true" :scroll-left="scrollLeftPosition">
            <view
              class="color-block"
              v-for="(color, index) in colorPalette"
              :key="index"
              :style="{ backgroundColor: 'rgb(' + color.rgb.r + ',' + color.rgb.g + ',' + color.rgb.b + ')' }"
              @click="removeColor(index)"
            ></view>
          </scroll-view>
        </view>
      </view>
    </view>

    <view class="bottom-filters">
      <view class="filter-item" :class="{ active: activeFilter === 'cartoon' }" @click="selectFilter('cartoon')">
        <text class="filter-icon">🎨</text>
        <text>卡通</text>
      </view>
      <view class="filter-item" :class="{ active: activeFilter === 'real' }" @click="selectFilter('real')">
        <text class="filter-icon">📷</text>
        <text>真实</text>
      </view>
      <view class="filter-item" :class="{ active: showGrid }" @click="selectFilter('grid')">
        <text class="filter-icon">🖼️</text>
        <text>网格</text>
      </view>
      <view class="filter-item" :class="{ active: showColorNumbers }" @click="selectFilter('colorkey')">
        <text class="filter-icon">#️⃣</text>
        <text>色号</text>
      </view>
      <view class="filter-item" :class="{ active: backgroundRemoved }" @click="selectFilter('removebg')">
        <text class="filter-icon">✂️</text>
        <text>去背</text>
      </view>
    </view>
  </view>
</template>

<script>
import {
  PixelationMode,
  calculatePixelGrid,
  TRANSPARENT_KEY,
  colorDistance,
  removeBackground as removeBgUtil,
} from '@/utils/perlerUtils';
import { generatePalette, colorSystemNames as allColorSystems } from '@/utils/colorSystemData';

export default {
  data() {
    return {
      statusBarHeight: 0,
      originalImage: '',
      canvasWidth: 300,
      canvasHeight: 300,
      canvasDisplayWidth: 300,
      canvasDisplayHeight: 300,
      gridN: 50,
      colorMergeValue: 30,
      pixelationMode: PixelationMode.Average,
      colorSystem: 'MARD',
      colorSystemNames: allColorSystems,
      colorSystemIndex: 0,
      canvas: null,
      ctx: null,
      downloadCanvas: null,
      downloadCtx: null,
      colorPalette: [],
      excludedColors: [],
      scrollLeftPosition: 0,
      showGrid: false,
      showColorNumbers: false,
      backgroundRemoved: false,
      activeFilter: 'real',
      pixelGridCache: null,
      _canvasDpr: 1,
      _canvasReady: false,
      _downloadCanvasReady: false,
      _renderState: null,
    };
  },
  mounted() {
    const systemInfo = uni.getDeviceInfo();
    this.statusBarHeight = systemInfo.statusBarHeight;
    this.initCanvasWithRetry();
    this.initDownloadCanvasWithRetry();
  },
  methods: {
    onBack() {
      uni.navigateBack();
    },
    initCanvasWithRetry(retryCount) {
      const maxRetries = 10;
      const count = retryCount || 0;
      if (count >= maxRetries) {
        console.error('Canvas init failed after max retries');
        return;
      }
      const query = uni.createSelectorQuery().in(this);
      query
        .select('#pixelCanvas')
        .fields({ node: true, size: true })
        .exec((res) => {
          if (!res || !res[0] || !res[0].node) {
            setTimeout(() => this.initCanvasWithRetry(count + 1), 150);
            return;
          }
          const canvas = res[0].node;
          this.canvas = canvas;
          this.ctx = canvas.getContext('2d');

          const dpr = uni.getSystemInfoSync().pixelRatio;
          canvas.width = this.canvasWidth * dpr;
          canvas.height = this.canvasHeight * dpr;
          this.ctx.scale(dpr, dpr);

          this._canvasDpr = dpr;
          this._canvasReady = true;
        });
    },
    initDownloadCanvasWithRetry(retryCount) {
      const maxRetries = 10;
      const count = retryCount || 0;
      if (count >= maxRetries) {
        console.error('Download canvas init failed after max retries');
        return;
      }
      const query = uni.createSelectorQuery().in(this);
      query
        .select('#downloadCanvas')
        .fields({ node: true, size: true })
        .exec((res) => {
          if (!res || !res[0] || !res[0].node) {
            setTimeout(() => this.initDownloadCanvasWithRetry(count + 1), 150);
            return;
          }
          const canvas = res[0].node;
          this.downloadCanvas = canvas;
          this.downloadCtx = canvas.getContext('2d');
          this._downloadCanvasReady = true;
        });
    },
    ensureCanvas(callback) {
      if (this._canvasReady && this.canvas && this.ctx) {
        callback();
        return;
      }
      const check = () => {
        if (this._canvasReady && this.canvas && this.ctx) {
          callback();
          return;
        }
        this.initCanvasWithRetry();
        setTimeout(check, 200);
      };
      this.initCanvasWithRetry();
      setTimeout(check, 150);
    },
    ensureDownloadCanvas(callback) {
      if (this._downloadCanvasReady && this.downloadCanvas && this.downloadCtx) {
        callback();
        return;
      }
      const check = () => {
        if (this._downloadCanvasReady && this.downloadCanvas && this.downloadCtx) {
          callback();
          return;
        }
        this.initDownloadCanvasWithRetry();
        setTimeout(check, 200);
      };
      this.initDownloadCanvasWithRetry();
      setTimeout(check, 150);
    },
    chooseImage() {
      uni.chooseImage({
        count: 1,
        sizeType: ['original', 'compressed'],
        sourceType: ['album', 'camera'],
        success: (res) => {
          const tempFilePath = res.tempFilePaths[0];
          this.originalImage = tempFilePath;
          this.ensureCanvas(() => {
            this.processImage(tempFilePath);
          });
        },
        fail: (err) => {
          console.error('选择图片失败:', err);
          uni.showToast({ title: '选择图片失败', icon: 'none' });
        },
      });
    },
    processImage(imagePath) {
      this.ensureCanvas(() => {
        this._doProcessImage(imagePath);
      });
    },
    _doProcessImage(imagePath) {
      if (!this.canvas || !this.ctx) return;

      const { canvasDisplayWidth, canvasDisplayHeight, gridN, pixelationMode, colorSystem } = this;
      const dpr = this._canvasDpr || uni.getSystemInfoSync().pixelRatio;

      uni.getImageInfo({
        src: imagePath,
        success: (imgInfoRes) => {
          const imgWidth = imgInfoRes.width;
          const imgHeight = imgInfoRes.height;

          const calculatedGridM = Math.round(gridN * (imgHeight / imgWidth));

          const img = this.canvas.createImage();
          img.src = imagePath;

          img.onload = () => {
            const offscreenCanvas = uni.createOffscreenCanvas({
              type: '2d',
              width: imgWidth,
              height: imgHeight,
            });
            const offscreenCtx = offscreenCanvas.getContext('2d');
            offscreenCtx.drawImage(img, 0, 0, imgWidth, imgHeight);

            let initialPalette = generatePalette(colorSystem, this.colorMergeValue);

            const activePalette = initialPalette.filter(
              (pColor) =>
                !this.excludedColors.some(
                  (eColor) =>
                    eColor.rgb.r === pColor.rgb.r &&
                    eColor.rgb.g === pColor.rgb.g &&
                    eColor.rgb.b === pColor.rgb.b
                )
            );

            if (activePalette.length === 0) {
              activePalette.push({ key: 'Fallback', hex: '#FFFFFF', rgb: { r: 255, g: 255, b: 255 } });
            }

            let pixelGrid = calculatePixelGrid(
              offscreenCtx,
              imgWidth,
              imgHeight,
              gridN,
              calculatedGridM,
              activePalette,
              pixelationMode,
              '#FFFFFF'
            );

            const BACKGROUND_COLOR_KEYS = ['A29', 'A30', 'A31', 'A52', 'A06', 'A07', 'A08', 'F42'];
            pixelGrid = removeBgUtil(pixelGrid, BACKGROUND_COLOR_KEYS);

            const maxDisplaySide = Math.min(canvasDisplayWidth, canvasDisplayHeight);

            const imageAspectRatio = imgWidth / imgHeight;

            let cellPxSize;
            if (imageAspectRatio > 1) {
              cellPxSize = Math.floor(maxDisplaySide / gridN);
            } else {
              cellPxSize = Math.floor(maxDisplaySide / calculatedGridM);
            }
            if (cellPxSize < 1) {
              cellPxSize = 1;
            }

            const renderContentWidth = gridN * cellPxSize;
            const renderContentHeight = calculatedGridM * cellPxSize;

            const offsetX = (maxDisplaySide - renderContentWidth) / 2;
            const offsetY = (maxDisplaySide - renderContentHeight) / 2;

            const uniqueColors = new Map();
            pixelGrid.forEach((row) => {
              row.forEach((cell) => {
                if (cell && cell.key !== TRANSPARENT_KEY) {
                  const colorKey = `${cell.rgb.r},${cell.rgb.g},${cell.rgb.b}`;
                  if (!uniqueColors.has(colorKey)) {
                    uniqueColors.set(colorKey, { rgb: cell.rgb, hex: cell.color, key: cell.key });
                  }
                }
              });
            });
            const colorPalette = Array.from(uniqueColors.values());

            this.pixelGridCache = pixelGrid;
            this.colorPalette = colorPalette;
            this.canvasDisplayWidth = maxDisplaySide;
            this.canvasDisplayHeight = maxDisplaySide;

            this._renderState = {
              gridN,
              gridM: calculatedGridM,
              cellPxSize,
              renderContentWidth,
              renderContentHeight,
              offsetX,
              offsetY,
              maxDisplaySide,
              dpr,
            };

            this.canvas.width = maxDisplaySide * dpr;
            this.canvas.height = maxDisplaySide * dpr;
            this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            this._renderToCanvas(this.ctx, this._renderState, pixelGrid);
          };
          img.onerror = (err) => {
            console.error('图片加载失败:', err);
            uni.showToast({ title: '图片加载失败', icon: 'none' });
          };
        },
        fail: (err) => {
          console.error('获取图片信息失败:', err);
          uni.showToast({ title: '获取图片信息失败', icon: 'none' });
        },
      });
    },
    _renderToCanvas(ctx, renderState, pixelGrid) {
      if (!ctx || !renderState || !pixelGrid) return;

      const {
        gridN,
        gridM,
        cellPxSize,
        renderContentWidth,
        renderContentHeight,
        offsetX,
        offsetY,
        maxDisplaySide,
      } = renderState;

      ctx.clearRect(0, 0, maxDisplaySide, maxDisplaySide);

      pixelGrid.forEach((row, y) => {
        row.forEach((cell, x) => {
          const px = offsetX + x * cellPxSize;
          const py = offsetY + y * cellPxSize;
          if (cell && cell.key !== TRANSPARENT_KEY) {
            const { r, g, b } = cell.rgb;
            ctx.fillStyle = `rgb(${r},${g},${b})`;
            ctx.fillRect(px, py, cellPxSize, cellPxSize);
          } else {
            ctx.clearRect(px, py, cellPxSize, cellPxSize);
          }
        });
      });

      if (this.showGrid) {
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.2)';
        ctx.lineWidth = 0.5;
        for (let i = 0; i <= gridN; i++) {
          ctx.beginPath();
          ctx.moveTo(offsetX + i * cellPxSize, offsetY);
          ctx.lineTo(offsetX + i * cellPxSize, offsetY + renderContentHeight);
          ctx.stroke();
        }
        for (let i = 0; i <= gridM; i++) {
          ctx.beginPath();
          ctx.moveTo(offsetX, offsetY + i * cellPxSize);
          ctx.lineTo(offsetX + renderContentWidth, offsetY + i * cellPxSize);
          ctx.stroke();
        }
      }

      if (this.backgroundRemoved) {
        ctx.fillStyle = 'rgba(200, 200, 200, 0.3)';
        pixelGrid.forEach((row, y) => {
          row.forEach((cell, x) => {
            if (cell && cell.key === TRANSPARENT_KEY) {
              ctx.fillRect(offsetX + x * cellPxSize, offsetY + y * cellPxSize, cellPxSize, cellPxSize);
            }
          });
        });
      }

      if (this.showColorNumbers) {
        ctx.font = `${Math.max(8, cellPxSize * 0.4)}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        pixelGrid.forEach((row, y) => {
          row.forEach((cell, x) => {
            if (cell && cell.key !== TRANSPARENT_KEY && cellPxSize >= 8) {
              const centerX = offsetX + x * cellPxSize + cellPxSize / 2;
              const centerY = offsetY + y * cellPxSize + cellPxSize / 2;
              const luminance = 0.299 * cell.rgb.r + 0.587 * cell.rgb.g + 0.114 * cell.rgb.b;
              ctx.fillStyle = luminance > 150 ? '#000000' : '#FFFFFF';
              ctx.fillText(cell.key, centerX, centerY);
            }
          });
        });
      }
    },
    changeGridN(delta) {
      this.gridN = Math.max(10, Math.min(100, this.gridN + delta));
      if (this.originalImage) {
        this.processImage(this.originalImage);
      }
    },
    changeColorMerge(delta) {
      this.colorMergeValue = Math.max(0, Math.min(100, this.colorMergeValue + delta));
      if (this.originalImage) {
        this.processImage(this.originalImage);
      }
    },
    onColorSystemChange(e) {
      const index = e.detail.value;
      this.colorSystemIndex = index;
      this.colorSystem = this.colorSystemNames[index];
      this.excludedColors = [];
      if (this.originalImage) {
        this.processImage(this.originalImage);
      }
    },
    removeColor(index) {
      if (!this.pixelGridCache || !this._renderState) return;

      const colorToRemove = this.colorPalette[index];
      if (!colorToRemove) return;

      const remainingColors = this.colorPalette.filter((_, i) => i !== index);
      if (remainingColors.length === 0) return;

      let replacement = remainingColors[0];
      let minDist = Infinity;
      for (const pColor of remainingColors) {
        const dist = colorDistance(colorToRemove.rgb, pColor.rgb);
        if (dist < minDist) {
          minDist = dist;
          replacement = pColor;
        }
      }

      const pixelGrid = this.pixelGridCache;
      for (let y = 0; y < pixelGrid.length; y++) {
        for (let x = 0; x < pixelGrid[y].length; x++) {
          const cell = pixelGrid[y][x];
          if (cell && cell.key !== TRANSPARENT_KEY && cell.key === colorToRemove.key) {
            pixelGrid[y][x] = {
              key: replacement.key,
              color: replacement.hex,
              rgb: { r: replacement.rgb.r, g: replacement.rgb.g, b: replacement.rgb.b },
            };
          }
        }
      }

      this.colorPalette = remainingColors;

      this.excludedColors.push(colorToRemove);

      if (this._canvasReady && this.ctx) {
        this._renderToCanvas(this.ctx, this._renderState, pixelGrid);
      }
    },
    scrollColors(direction) {
      const scrollAmount = 60;
      this.scrollLeftPosition += direction * scrollAmount;
      if (this.scrollLeftPosition < 0) {
        this.scrollLeftPosition = 0;
      }
    },
    selectFilter(filterName) {
      if (filterName === 'cartoon') {
        this.activeFilter = 'cartoon';
        this.pixelationMode = PixelationMode.Dominant;
        if (this.originalImage) {
          this.processImage(this.originalImage);
        }
      } else if (filterName === 'real') {
        this.activeFilter = 'real';
        this.pixelationMode = PixelationMode.Average;
        if (this.originalImage) {
          this.processImage(this.originalImage);
        }
      } else if (filterName === 'grid') {
        this.showGrid = !this.showGrid;
        if (this.pixelGridCache && this._renderState && this._canvasReady && this.ctx) {
          this._renderToCanvas(this.ctx, this._renderState, this.pixelGridCache);
        }
      } else if (filterName === 'colorkey') {
        this.showColorNumbers = !this.showColorNumbers;
        if (this.pixelGridCache && this._renderState && this._canvasReady && this.ctx) {
          this._renderToCanvas(this.ctx, this._renderState, this.pixelGridCache);
        }
      } else if (filterName === 'removebg') {
        this.backgroundRemoved = !this.backgroundRemoved;
        if (this.pixelGridCache && this._renderState && this._canvasReady && this.ctx) {
          this._renderToCanvas(this.ctx, this._renderState, this.pixelGridCache);
        }
      }
    },
    downloadImage() {
      if (!this.pixelGridCache || !this._renderState || this.pixelGridCache.length === 0) {
        uni.showToast({ title: '请先导入图片并等待绘制完成', icon: 'none' });
        return;
      }

      this.ensureDownloadCanvas(() => {
        this._doDownloadImage();
      });
    },
    _doDownloadImage() {
      const pixelGrid = this.pixelGridCache;
      const renderState = this._renderState;
      const { gridN, gridM } = renderState;
      const dpr = this._canvasDpr || uni.getSystemInfoSync().pixelRatio;

      const downloadCellSize = 14;
      const gridCanvasW = gridN * downloadCellSize;
      const gridCanvasH = gridM * downloadCellSize;

      const colorCounts = new Map();
      pixelGrid.forEach((row) => {
        row.forEach((cell) => {
          if (cell && cell.key !== TRANSPARENT_KEY) {
            colorCounts.set(cell.key, (colorCounts.get(cell.key) || 0) + 1);
          }
        });
      });

      const legendColors = [];
      for (const [key, count] of colorCounts) {
        for (const row of pixelGrid) {
          let found = false;
          for (const cell of row) {
            if (cell && cell.key === key && cell.key !== TRANSPARENT_KEY) {
              legendColors.push({ key, count, rgb: { r: cell.rgb.r, g: cell.rgb.g, b: cell.rgb.b } });
              found = true;
              break;
            }
          }
          if (found) break;
        }
      }
      legendColors.sort((a, b) => b.count - a.count);

      const totalCount = legendColors.reduce((sum, c) => sum + c.count, 0);

      const legendPadding = 20;
      const legendTitleHeight = 36;
      const legendItemHeight = 30;
      const swatchSize = 16;
      const legendAvailableWidth = gridCanvasW - legendPadding * 2;
      const minItemWidth = 110;
      const itemsPerRow = Math.max(1, Math.floor(legendAvailableWidth / minItemWidth));
      const legendRows = Math.ceil(legendColors.length / itemsPerRow);
      const legendHeight = legendPadding + legendTitleHeight + legendRows * legendItemHeight + legendPadding;

      const summaryHeight = 36;
      const totalCanvasH = gridCanvasH + legendHeight + summaryHeight;

      const canvas = this.downloadCanvas;
      const ctx = this.downloadCtx;
      const canvasW = gridCanvasW;
      const canvasH = totalCanvasH;

      canvas.width = canvasW * dpr;
      canvas.height = canvasH * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvasW, canvasH);

      for (let y = 0; y < gridM; y++) {
        for (let x = 0; x < gridN; x++) {
          const cell = pixelGrid[y][x];
          const px = x * downloadCellSize;
          const py = y * downloadCellSize;
          if (cell && cell.key !== TRANSPARENT_KEY) {
            const { r, g, b } = cell.rgb;
            ctx.fillStyle = `rgb(${r},${g},${b})`;
            ctx.fillRect(px, py, downloadCellSize, downloadCellSize);
          }
        }
      }

      ctx.strokeStyle = 'rgba(0, 0, 0, 0.15)';
      ctx.lineWidth = 0.5;
      for (let i = 0; i <= gridN; i++) {
        ctx.beginPath();
        ctx.moveTo(i * downloadCellSize, 0);
        ctx.lineTo(i * downloadCellSize, gridCanvasH);
        ctx.stroke();
      }
      for (let i = 0; i <= gridM; i++) {
        ctx.beginPath();
        ctx.moveTo(0, i * downloadCellSize);
        ctx.lineTo(gridCanvasW, i * downloadCellSize);
        ctx.stroke();
      }

      if (downloadCellSize >= 10) {
        ctx.font = `${Math.max(7, downloadCellSize * 0.32)}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (let y = 0; y < gridM; y++) {
          for (let x = 0; x < gridN; x++) {
            const cell = pixelGrid[y][x];
            if (cell && cell.key !== TRANSPARENT_KEY) {
              const cx = x * downloadCellSize + downloadCellSize / 2;
              const cy = y * downloadCellSize + downloadCellSize / 2;
              const luminance = 0.299 * cell.rgb.r + 0.587 * cell.rgb.g + 0.114 * cell.rgb.b;
              ctx.fillStyle = luminance > 150 ? '#000000' : '#FFFFFF';
              ctx.fillText(cell.key, cx, cy);
            }
          }
        }
      }

      ctx.fillStyle = '#333333';
      ctx.font = 'bold 16px Arial';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      const legendStartY = gridCanvasH;
      ctx.fillText('色号说明', legendPadding, legendStartY + legendPadding);

      ctx.font = '12px Arial';
      const legendItemStartY = legendStartY + legendPadding + legendTitleHeight;

      legendColors.forEach((item, i) => {
        const row = Math.floor(i / itemsPerRow);
        const col = i % itemsPerRow;
        const lx = legendPadding + col * minItemWidth;
        const ly = legendItemStartY + row * legendItemHeight;
        const swatchY = ly + (legendItemHeight - swatchSize) / 2;

        ctx.fillStyle = `rgb(${item.rgb.r},${item.rgb.g},${item.rgb.b})`;
        ctx.fillRect(lx, swatchY, swatchSize, swatchSize);
        ctx.strokeStyle = '#999999';
        ctx.lineWidth = 1;
        ctx.strokeRect(lx, swatchY, swatchSize, swatchSize);

        ctx.fillStyle = '#333333';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(`${item.key} ×${item.count}`, lx + swatchSize + 6, ly + legendItemHeight / 2);
      });

      const summaryY = legendItemStartY + legendRows * legendItemHeight + 16;
      ctx.fillStyle = '#333333';
      ctx.font = 'bold 14px Arial';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(`共 ${legendColors.length} 种颜色，总计 ${totalCount} 颗`, legendPadding, summaryY);

      uni.canvasToTempFilePath(
        {
          canvas: canvas,
          x: 0,
          y: 0,
          width: canvasW,
          height: canvasH,
          destWidth: canvasW * dpr,
          destHeight: canvasH * dpr,
          success: (res) => {
            uni.saveImageToPhotosAlbum({
              filePath: res.tempFilePath,
              success: () => {
                uni.showToast({ title: '图纸已保存（含色号说明）', icon: 'success' });
              },
              fail: (err) => {
                console.error('保存图片失败:', err);
                uni.showToast({ title: '保存失败：' + (err.errMsg || '未知错误'), icon: 'none' });
              },
            });
          },
          fail: (err) => {
            console.error('生成图片失败:', err);
            uni.showToast({ title: '生成图片失败', icon: 'none' });
          },
        },
        this
      );
    },
  },
};
</script>

<style lang="scss">
.pattern-generator-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: linear-gradient(180deg, #FFD7EB 0%, #D8BFD8 100%);
  font-family: 'PingFang SC', 'Helvetica Neue', Helvetica, 'microsoft yahei', Arial, sans-serif;
}

.custom-nav-bar {
  background: linear-gradient(90deg, #FF8CBB, #FFB6C1);
  color: #fff;
  font-size: 18px;
  font-weight: bold;
  text-align: center;
  padding-bottom: 10px;

  .nav-content {
    position: relative;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .back-icon {
    position: absolute;
    left: 15px;
    font-size: 24px;
    font-weight: bold;
    color: #fff;
  }

  .nav-title {
    color: #fff;
  }
}

.main-content {
  flex: 1;
  padding: 15px;
  padding-top: 0;
}

.controls-section {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
  gap: 10px;

  .control-card {
    flex: 1;
    background-color: #fff;
    border-radius: 10px;
    padding: 15px 10px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    display: flex;
    flex-direction: column;
    align-items: center;

    .label {
      font-size: 14px;
      color: #666;
      margin-bottom: 10px;
    }

    .stepper {
      display: flex;
      align-items: center;
      background-color: #F8F8F8;
      border-radius: 5px;
      overflow: hidden;

      .stepper-btn {
        width: 30px;
        height: 30px;
        line-height: 30px;
        text-align: center;
        font-size: 18px;
        font-weight: bold;
        color: #FF69B4;
        background-color: #FFE0F0;
        &:active {
          background-color: #FFC0D9;
        }
      }

      .stepper-value {
        min-width: 40px;
        text-align: center;
        font-size: 16px;
        color: #333;
        padding: 0 5px;
      }
    }

    .picker-display {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 5px 10px;
      border: 1px solid #eee;
      border-radius: 5px;
      min-width: 80px;
      height: 30px;

      text {
        font-size: 15px;
        color: #333;
      }

      .dropdown-arrow {
        font-size: 12px;
        color: #999;
        margin-left: 5px;
      }
    }
  }
}

.canvas-section {
  background-color: #fff;
  border-radius: 10px;
  padding: 15px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  margin-bottom: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;

  .canvas-placeholder {
    width: 100%;
    height: 200px;
    border: 1px dashed #ccc;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #999;
    margin-bottom: 20px;
  }

  #pixelCanvas.pixel-canvas {
    display: block;
    border: 1px dashed #ccc;
    margin-top: 20px;
  }

  .canvas-hidden {
    display: none !important;
  }

  .download-canvas-hidden {
    position: fixed;
    left: -9999px;
    top: -9999px;
    width: 1px;
    height: 1px;
    opacity: 0;
    pointer-events: none;
  }

  .canvas-buttons {
    display: flex;
    width: 100%;
    margin-top: 20px;

    .action-button {
      flex: 1;
      height: 40px;
      line-height: 40px;
      border-radius: 20px;
      font-size: 16px;
      font-weight: bold;
      color: #fff;
      text-align: center;
      border: none;
      margin: 0 5px;

      &.import-button {
        background: linear-gradient(90deg, #FF69B4, #FFB6C1);
      }

      &.download-button {
        background: linear-gradient(90deg, #A8E063, #56AB2F);
      }
    }
  }
}

.color-management-section {
  background-color: #fff;
  border-radius: 10px;
  padding: 15px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  margin-bottom: 20px;

  .section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;

    .title {
      font-size: 16px;
      font-weight: bold;
      color: #333;
    }

    .nav-arrows {
      display: flex;

      .arrow {
        width: 24px;
        height: 24px;
        line-height: 22px;
        text-align: center;
        border: 1px solid #eee;
        border-radius: 50%;
        font-size: 14px;
        color: #999;
        margin-left: 5px;
        &:active {
          background-color: #f0f0f0;
        }
      }
    }
  }

  .color-hint {
    display: flex;
    align-items: center;
    font-size: 13px;
    color: #666;
    margin-bottom: 10px;

    .hint-text {
      color: #FF69B4;
      font-weight: bold;
      margin-right: 5px;
    }
  }

  .color-palette {
    min-height: 50px;
    display: flex;
    align-items: center;

    .no-data {
      color: #999;
      font-size: 14px;
      text-align: center;
      width: 100%;
    }

    .color-scroll-view {
      width: 100%;
      white-space: nowrap;

      .color-block {
        display: inline-block;
        width: 30px;
        height: 30px;
        border-radius: 5px;
        border: 1px solid #eee;
        margin-right: 10px;
        flex-shrink: 0;
      }
    }
  }
}

.bottom-filters {
  display: flex;
  justify-content: space-around;
  padding: 10px 0;
  background-color: #fff;
  border-top-left-radius: 15px;
  border-top-right-radius: 15px;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.05);
  z-index: 100;

  .filter-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    font-size: 12px;
    color: #666;
    padding: 4px 8px;
    border-radius: 8px;

    .filter-icon {
      font-size: 20px;
      margin-bottom: 5px;
    }

    &.active {
      color: #FF69B4;
      background-color: #FFF0F5;
    }
  }
}
</style>
