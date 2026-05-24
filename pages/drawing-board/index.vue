<template>
  <view class="drawing-board-container">
    <view class="custom-nav-bar" :style="{ paddingTop: statusBarHeight + 'px' }">
      <view class="nav-content">
        <text class="back-icon" @click="onBack">ᐸ</text>
        <text class="nav-title">拼豆画板</text>
      </view>
    </view>

    <view class="main-content">
      <view class="controls-section">
        <view class="control-card">
          <text class="label">网格</text>
          <view class="stepper">
            <text class="stepper-btn" @click="changeGridSize(-5)">-</text>
            <text class="stepper-value">{{ gridSize }}</text>
            <text class="stepper-btn" @click="changeGridSize(5)">+</text>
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
        <view class="control-card">
          <text class="label">工具</text>
          <view class="tool-switch">
            <view
              class="tool-btn"
              :class="{ active: currentTool === 'pencil' }"
              @click="selectTool('pencil')"
            >
              <text>✏️</text>
            </view>
            <view
              class="tool-btn"
              :class="{ active: currentTool === 'eraser' }"
              @click="selectTool('eraser')"
            >
              <text>🧹</text>
            </view>
          </view>
        </view>
      </view>

      <view class="canvas-section">
        <view class="canvas-wrapper">
          <canvas
            type="2d"
            id="drawingCanvas"
            class="drawing-canvas"
            :style="{ width: canvasDisplaySize + 'px', height: canvasDisplaySize + 'px' }"
            @touchstart="onCanvasTouchStart"
            @touchmove="onCanvasTouchMove"
            @touchend="onCanvasTouchEnd"
          ></canvas>
          <view class="current-color-indicator" v-if="currentColor">
            <view
              class="color-dot"
              :style="{ backgroundColor: currentColor.hex }"
            ></view>
            <text class="color-label">{{ currentColor.key }}</text>
          </view>
        </view>

        <view class="canvas-buttons">
          <button class="action-button undo-button" @click="undo">
            <text>↩ 撤销</text>
          </button>
          <button class="action-button redo-button" @click="redo">
            <text>↪ 重做</text>
          </button>
          <button class="action-button clear-button" @click="clearGrid">
            <text>🗑 清空</text>
          </button>
          <button class="action-button download-button" @click="downloadImage">
            <text>💾 保存</text>
          </button>
        </view>
      </view>

      <view class="color-management-section">
        <view class="section-header">
          <text class="title">色板</text>
          <text class="subtitle">点击选择颜色</text>
        </view>
        <view class="color-palette">
          <text v-if="colorPalette.length === 0" class="no-data">加载中...</text>
          <scroll-view class="color-scroll-view" scroll-x="true" enable-flex="true">
            <view
              class="color-block"
              :class="{ selected: isColorSelected(color) }"
              v-for="(color, index) in colorPalette"
              :key="index"
              :style="{ backgroundColor: color.hex }"
              @click="selectColor(color)"
            >
              <text class="color-key" v-if="gridSize <= 30">{{ color.key }}</text>
            </view>
          </scroll-view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { generatePalette, colorSystemNames as allColorSystems } from '@/utils/colorSystemData';
import { TRANSPARENT_KEY } from '@/utils/perlerUtils';

export default {
  data() {
    return {
      statusBarHeight: 0,
      canvasDisplaySize: 320,
      gridSize: 30,
      canvasWidth: 300,
      canvasHeight: 300,
      canvas: null,
      ctx: null,
      dpr: 1,
      cellSize: 0,
      grid: [],
      colorPalette: [],
      colorSystem: 'MARD',
      colorSystemNames: allColorSystems,
      colorSystemIndex: 0,
      currentColor: null,
      currentTool: 'pencil',
      undoStack: [],
      redoStack: [],
      isDrawing: false,
      lastDrawnCell: null,
    };
  },
  onLoad() {
    const systemInfo = uni.getDeviceInfo();
    this.statusBarHeight = systemInfo.statusBarHeight;
    this.dpr = systemInfo.pixelRatio || 1;

    const maxDisplayWidth = Math.min(systemInfo.windowWidth - 30, 400);
    this.canvasDisplaySize = maxDisplayWidth;
    this.canvasWidth = maxDisplayWidth;
    this.canvasHeight = maxDisplayWidth;

    this.loadPalette();
    this.initGrid();
    this.$nextTick(() => {
      this.initCanvas();
    });
  },
  methods: {
    onBack() {
      uni.navigateBack();
    },
    loadPalette() {
      this.colorPalette = generatePalette(this.colorSystem, 30);
      if (this.colorPalette.length > 0 && !this.currentColor) {
        this.currentColor = this.colorPalette[0];
      }
    },
    initGrid() {
      const size = this.gridSize;
      this.grid = Array(size).fill(null).map(() => Array(size).fill(null));
      this.cellSize = Math.floor(this.canvasWidth / size);
      this.undoStack = [];
      this.redoStack = [];
    },
    initCanvas() {
      const query = uni.createSelectorQuery().in(this);
      query
        .select('#drawingCanvas')
        .fields({ node: true, size: true })
        .exec((res) => {
          if (!res || !res[0] || !res[0].node) {
            console.error('Canvas node not found, retrying...');
            setTimeout(() => this.initCanvas(), 100);
            return;
          }
          const canvas = res[0].node;
          this.canvas = canvas;
          this.ctx = canvas.getContext('2d');

          canvas.width = this.canvasWidth * this.dpr;
          canvas.height = this.canvasHeight * this.dpr;
          this.ctx.scale(this.dpr, this.dpr);

          this.render();
        });
    },
    render() {
      if (!this.ctx) return;

      const { ctx, grid, cellSize, canvasWidth, canvasHeight } = this;

      ctx.clearRect(0, 0, canvasWidth, canvasHeight);

      for (let y = 0; y < this.gridSize; y++) {
        for (let x = 0; x < this.gridSize; x++) {
          const cell = grid[y][x];
          const px = x * cellSize;
          const py = y * cellSize;

          if (cell) {
            ctx.fillStyle = cell.hex;
            ctx.fillRect(px, py, cellSize, cellSize);
          } else {
            ctx.fillStyle = '#F5F5F5';
            ctx.fillRect(px, py, cellSize, cellSize);
          }

          ctx.strokeStyle = 'rgba(0, 0, 0, 0.15)';
          ctx.lineWidth = 0.5;
          ctx.strokeRect(px, py, cellSize, cellSize);
        }
      }

      for (let y = 0; y < this.gridSize; y++) {
        for (let x = 0; x < this.gridSize; x++) {
          const cell = grid[y][x];
          if (cell && cellSize >= 10) {
            const centerX = x * cellSize + cellSize / 2;
            const centerY = y * cellSize + cellSize / 2;
            ctx.fillStyle = this.getContrastColor(cell.hex);
            ctx.font = `${Math.max(6, cellSize * 0.35)}px Arial`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(cell.key, centerX, centerY);
          }
        }
      }
    },
    getContrastColor(hex) {
      const r = parseInt(hex.slice(1, 3), 16);
      const g = parseInt(hex.slice(3, 5), 16);
      const b = parseInt(hex.slice(5, 7), 16);
      const brightness = (r * 299 + g * 587 + b * 114) / 1000;
      return brightness > 150 ? '#000000' : '#FFFFFF';
    },
    getCellFromTouch(e) {
      if (!this.canvas) return null;
      const touch = e.touches[0];
      if (!touch) return null;

      const query = uni.createSelectorQuery().in(this);
      let cellX = -1;
      let cellY = -1;

      query.select('#drawingCanvas').boundingClientRect((rect) => {
        if (rect) {
          const canvasX = touch.x - rect.left;
          const canvasY = touch.y - rect.top;
          cellX = Math.floor(canvasX / this.cellSize);
          cellY = Math.floor(canvasY / this.cellSize);
        }
      }).exec();

      if (cellX >= 0 && cellX < this.gridSize && cellY >= 0 && cellY < this.gridSize) {
        return { x: cellX, y: cellY };
      }
      return null;
    },
    onCanvasTouchStart(e) {
      this.isDrawing = true;
      this.lastDrawnCell = null;
      this.handleCanvasTouch(e);
    },
    onCanvasTouchMove(e) {
      if (!this.isDrawing) return;
      this.handleCanvasTouch(e);
    },
    onCanvasTouchEnd() {
      this.isDrawing = false;
      this.lastDrawnCell = null;
    },
    handleCanvasTouch(e) {
      const touch = e.touches[0];
      if (!touch) return;

      const query = uni.createSelectorQuery().in(this);
      query.select('#drawingCanvas').boundingClientRect((rect) => {
        if (!rect) return;

        const canvasX = touch.x - rect.left;
        const canvasY = touch.y - rect.top;
        const cellX = Math.floor(canvasX / this.cellSize);
        const cellY = Math.floor(canvasY / this.cellSize);

        if (cellX < 0 || cellX >= this.gridSize || cellY < 0 || cellY >= this.gridSize) return;

        const cellKey = `${cellX},${cellY}`;
        if (this.lastDrawnCell === cellKey) return;
        this.lastDrawnCell = cellKey;

        this.pushUndo();

        if (this.currentTool === 'pencil' && this.currentColor) {
          this.grid[cellY][cellX] = {
            hex: this.currentColor.hex,
            key: this.currentColor.key,
            rgb: this.currentColor.rgb,
          };
        } else if (this.currentTool === 'eraser') {
          this.grid[cellY][cellX] = null;
        }

        this.redoStack = [];
        this.render();
      }).exec();
    },
    pushUndo() {
      const snapshot = this.grid.map(row => row.map(cell => (cell ? { ...cell } : null)));
      this.undoStack.push(snapshot);
      if (this.undoStack.length > 50) {
        this.undoStack.shift();
      }
    },
    undo() {
      if (this.undoStack.length === 0) return;
      this.redoStack.push(this.grid.map(row => row.map(cell => (cell ? { ...cell } : null))));
      this.grid = this.undoStack.pop();
      if (this.redoStack.length > 50) {
        this.redoStack.shift();
      }
      this.render();
    },
    redo() {
      if (this.redoStack.length === 0) return;
      this.undoStack.push(this.grid.map(row => row.map(cell => (cell ? { ...cell } : null))));
      this.grid = this.redoStack.pop();
      this.render();
    },
    clearGrid() {
      if (this.undoStack.length === 0) {
        const hasContent = this.grid.some(row => row.some(cell => cell !== null));
        if (!hasContent) return;
      }
      uni.showModal({
        title: '确认清空',
        content: '确定要清空画布吗？此操作可撤销。',
        success: (res) => {
          if (res.confirm) {
            this.pushUndo();
            this.grid = Array(this.gridSize).fill(null).map(() => Array(this.gridSize).fill(null));
            this.redoStack = [];
            this.render();
          }
        },
      });
    },
    downloadImage() {
      if (!this.canvas || !this.ctx) {
        uni.showToast({ title: '画布未就绪', icon: 'none' });
        return;
      }

      uni.canvasToTempFilePath(
        {
          canvas: this.canvas,
          x: 0,
          y: 0,
          width: this.canvas.width / this.dpr,
          height: this.canvas.height / this.dpr,
          destWidth: this.canvas.width,
          destHeight: this.canvas.height,
          success: (res) => {
            uni.saveImageToPhotosAlbum({
              filePath: res.tempFilePath,
              success: () => {
                uni.showToast({ title: '图片已保存', icon: 'success' });
              },
              fail: (err) => {
                console.error('保存图片失败:', err);
                if (err.errMsg && err.errMsg.includes('auth deny')) {
                  uni.showModal({
                    title: '权限提示',
                    content: '需要您授权保存图片到相册',
                    showCancel: false,
                  });
                } else {
                  uni.showToast({ title: '保存图片失败', icon: 'none' });
                }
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
    changeGridSize(delta) {
      const newSize = Math.max(10, Math.min(80, this.gridSize + delta));
      if (newSize === this.gridSize) return;

      uni.showModal({
        title: '更改网格',
        content: `更改为 ${newSize}×${newSize} 将清空画布，确定继续？`,
        success: (res) => {
          if (res.confirm) {
            this.gridSize = newSize;
            this.cellSize = Math.floor(this.canvasWidth / newSize);
            this.initGrid();
            if (this.canvas && this.ctx) {
              this.render();
            }
          }
        },
      });
    },
    onColorSystemChange(e) {
      const index = e.detail.value;
      this.colorSystemIndex = index;
      this.colorSystem = this.colorSystemNames[index];
      this.loadPalette();
    },
    selectColor(color) {
      this.currentColor = color;
      this.currentTool = 'pencil';
    },
    selectTool(tool) {
      this.currentTool = tool;
    },
    isColorSelected(color) {
      return this.currentColor && this.currentColor.key === color.key;
    },
  },
};
</script>

<style lang="scss">
.drawing-board-container {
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
  margin-bottom: 15px;
  gap: 10px;

  .control-card {
    flex: 1;
    background-color: #fff;
    border-radius: 10px;
    padding: 10px 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    display: flex;
    flex-direction: column;
    align-items: center;

    .label {
      font-size: 12px;
      color: #999;
      margin-bottom: 8px;
    }

    .stepper {
      display: flex;
      align-items: center;
      background-color: #F8F8F8;
      border-radius: 5px;
      overflow: hidden;

      .stepper-btn {
        width: 28px;
        height: 28px;
        line-height: 28px;
        text-align: center;
        font-size: 16px;
        font-weight: bold;
        color: #FF69B4;
        background-color: #FFE0F0;
        &:active {
          background-color: #FFC0D9;
        }
      }

      .stepper-value {
        min-width: 35px;
        text-align: center;
        font-size: 15px;
        color: #333;
        padding: 0 5px;
      }
    }

    .picker-display {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 5px 8px;
      border: 1px solid #eee;
      border-radius: 5px;
      min-width: 70px;
      height: 28px;

      text {
        font-size: 13px;
        color: #333;
      }

      .dropdown-arrow {
        font-size: 10px;
        color: #999;
        margin-left: 4px;
      }
    }

    .tool-switch {
      display: flex;
      gap: 8px;

      .tool-btn {
        width: 36px;
        height: 36px;
        display: flex;
        align-items: center;
        justify-content: center;
        border: 2px solid #eee;
        border-radius: 8px;
        background-color: #F8F8F8;
        font-size: 18px;

        &.active {
          border-color: #FF69B4;
          background-color: #FFF0F5;
        }
      }
    }
  }
}

.canvas-section {
  background-color: #fff;
  border-radius: 10px;
  padding: 15px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  margin-bottom: 15px;
  display: flex;
  flex-direction: column;
  align-items: center;

  .canvas-wrapper {
    position: relative;
    width: 100%;
    display: flex;
    justify-content: center;

    .drawing-canvas {
      border: 1px solid #eee;
    }

    .current-color-indicator {
      position: absolute;
      bottom: 8px;
      right: 8px;
      display: flex;
      align-items: center;
      background-color: rgba(255, 255, 255, 0.9);
      border-radius: 12px;
      padding: 4px 10px;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.15);

      .color-dot {
        width: 16px;
        height: 16px;
        border-radius: 50%;
        border: 1px solid #ddd;
        margin-right: 6px;
      }

      .color-label {
        font-size: 12px;
        color: #333;
        font-weight: bold;
      }
    }
  }

  .canvas-buttons {
    display: flex;
    width: 100%;
    margin-top: 12px;
    gap: 6px;
    flex-wrap: wrap;

    .action-button {
      flex: 1;
      min-width: 60px;
      height: 36px;
      line-height: 36px;
      border-radius: 18px;
      font-size: 13px;
      font-weight: bold;
      color: #fff;
      text-align: center;
      border: none;
      padding: 0 6px;

      &.undo-button {
        background: linear-gradient(90deg, #A8E063, #56AB2F);
      }

      &.redo-button {
        background: linear-gradient(90deg, #4facfe, #00f2fe);
      }

      &.clear-button {
        background: linear-gradient(90deg, #FF6347, #FF8C00);
      }

      &.download-button {
        background: linear-gradient(90deg, #FF69B4, #FFB6C1);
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

    .subtitle {
      font-size: 12px;
      color: #999;
    }
  }

  .color-palette {
    min-height: 40px;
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
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: 32px;
        border-radius: 6px;
        border: 2px solid #eee;
        margin-right: 8px;
        flex-shrink: 0;
        position: relative;

        &.selected {
          border-color: #FF69B4;
          border-width: 3px;
          box-shadow: 0 0 6px rgba(255, 105, 180, 0.4);
          transform: scale(1.1);
        }

        .color-key {
          font-size: 8px;
          color: #fff;
          text-shadow: 0 0 2px rgba(0, 0, 0, 0.8);
          font-weight: bold;
          pointer-events: none;
        }
      }
    }
  }
}
</style>
