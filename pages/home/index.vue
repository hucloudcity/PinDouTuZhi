<template>
  <view class="home-container">
    <view class="header">
        <text class="app-title">拼豆工具箱</text>
        <text class="app-slogan">创意无限，拼豆随心</text>
      </view>

    <view class="card-list">
      <!-- 照片转图纸模块 -->
      <view class="card hot-card">
        <view class="card-header">
          <text class="card-title">照片转图纸</text>
          <text class="tag hot">热门</text>
        </view>
        <text class="card-description">将照片智能转换为精美拼豆图纸</text>
        <button class="action-button gradient-pink" @click="goToPatternGenerator">
          <text class="button-icon">🚀</text>开始制作
        </button>
      </view>

      <!-- 拼豆画板模块 -->
      <view class="card recommended-card">
        <view class="card-header">
          <text class="card-title">拼豆画板</text>
          <text class="tag recommended">推荐</text>
        </view>
        <text class="card-description">自由绘制，创建个性化拼豆作品</text>
        <button class="action-button gradient-blue" @click="goToDrawingEditor">
          <text class="button-icon">🎨</text>开始绘制
        </button>
      </view>

      <!-- 更多功能模块 -->
      <view class="card coming-soon-card">
        <view class="card-header">
          <text class="card-title">更多功能</text>
          <text class="tag coming-soon">即将上线</text>
        </view>
        <text class="card-description">新功能开发中，敬请期待</text>
        <button class="action-button disabled-button" disabled>
          <text class="button-icon">🔒</text>敬请期待
        </button>
      </view>
    </view>

    <view class="footer-text">
      <text>让创意照进现实</text>
      <text class="sparkle">✨</text>
    </view>
  </view>
</template>

<script>
export default {
  methods: {
    goToPatternGenerator() {
      uni.navigateTo({
        url: '/pages/pattern-generator/index'
      });
    },
    goToDrawingEditor() {
      uni.navigateTo({
        url: '/pages/drawing-board/index'
      });
    }
  }
}
</script>

<style lang="scss">
.home-container {
  min-height: 100vh;
  padding: 20px;
  background: linear-gradient(135deg, #FFC0CB, #ADD8E6); /* 粉色到浅蓝色渐变 */
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: 'PingFang SC', 'Helvetica Neue', Helvetica, 'microsoft yahei', Arial, sans-serif;
}

.header {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 30px;
  padding-top: 30px;
}

.app-title {
  font-size: 28px;
  font-weight: bold;
  color: #333;
  margin-bottom: 5px;
}

.app-slogan {
  font-size: 16px;
  color: #666;
}

.card-list {
  width: 100%;
  max-width: 600px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 30px;
}

.card {
  background-color: #fff;
  border-radius: 15px;
  padding: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden; /* 确保标签在卡片内 */
}

.card-header {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
}

.card-title {
  font-size: 20px;
  font-weight: bold;
  color: #333;
  flex: 1; /* 占据剩余空间 */
}

.tag {
  position: absolute;
  top: 0;
  right: 0;
  padding: 5px 15px;
  color: #fff;
  font-size: 12px;
  border-bottom-left-radius: 10px;
  border-top-right-radius: 15px;
  font-weight: bold;
  transform: translateY(-1px) translateX(1px); /* 微调位置 */
}

.tag.hot {
  background-color: #FF69B4; /* 热点粉色 */
}

.tag.recommended {
  background-color: #1E90FF; /* 推荐蓝色 */
}

.tag.coming-soon {
  background-color: #FFD700; /* 即将上线黄色 */
  color: #333;
}

.card-description {
  font-size: 14px;
  color: #666;
  margin-bottom: 20px;
  line-height: 1.5;
}

.action-button {
  width: 100%;
  height: 45px;
  line-height: 45px;
  border-radius: 22.5px;
  color: #fff;
  font-size: 16px;
  font-weight: bold;
  text-align: center;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
}

.gradient-pink {
  background: linear-gradient(90deg, #EE609C, #FF9A9E); /* 按钮粉色渐变 */
}

.gradient-blue {
  background: linear-gradient(90deg, #4facfe, #00f2fe); /* 按钮蓝色渐变 */
}

.disabled-button {
  background-color: #ccc;
  color: #888;
}

.button-icon {
  margin-right: 8px;
  font-size: 18px; /* 调整图标大小 */
}

.footer-text {
  margin-top: 20px;
  font-size: 14px;
  color: #666;
  display: flex;
  align-items: center;
}

.sparkle {
  margin-left: 5px;
  font-size: 16px;
}
</style>
