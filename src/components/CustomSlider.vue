<template>
  <div class="right slider">
    <img class="right-logo" src="../assets/userPhoto.jpg" alt="小蔡" />
    <div class="title">小蔡</div>
    <div class="subtitle">前端开发工程师</div>

    <div class="card">
      <div class="card-title">求职信息</div>
      <div class="content">
        <p>求职方向：前端开发 / 随时到岗</p>
        <p>当前城市：佛山 / 广州方向</p>
        <p>工作年限：2 年前端经验</p>
        <p>擅长方向：Vue 工程化与业务页面开发</p>
      </div>
    </div>

    <div class="card tags">
      <div class="card-title">能力关键词</div>
      <span v-for="item in state.list" :key="item" class="item">{{ item }}</span>
    </div>

    <div class="card">
      <div class="card-title">博客定位</div>
      <div class="content">
        <p>聚焦知识沉淀、项目展示、个人介绍与更轻盈顺滑的视觉体验。</p>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, reactive } from "vue";

export default defineComponent({
  name: "CustomSlider",
  setup() {
    const state = reactive({
      list: ["Vue 3", "TypeScript", "后台管理", "移动端", "小程序", "组件抽象", "GSAP", "Vanta.js"],
    });

    return {
      state,
    };
  },
});
</script>

<style scoped lang="less">
.slider {
  padding-top: 30px;
  text-align: center;
}

.right-logo {
  width: 120px;
  height: 120px;
  object-fit: cover;
  border-radius: 50%;
  box-shadow: 0 14px 30px rgba(123, 174, 212, 0.22);
}

.title {
  margin-top: 14px;
  font-size: 24px;
  font-weight: 700;
  color: #355067;
}

.subtitle {
  margin-top: 8px;
  color: #7b93a6;
}

.card {
  margin-top: 20px;
  padding: 20px;
  border: 1px solid rgba(146, 193, 224, 0.26);
  border-radius: 18px;
  text-align: left;
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.96) 0%, rgba(246, 250, 255, 0.98) 100%);
  box-shadow: 0 12px 28px rgba(123, 174, 212, 0.1);
}

.card-title {
  font-size: 16px;
  font-weight: 700;
  color: #587b97;
}

.content p {
  margin: 10px 0 0;
  line-height: 1.8;
  color: #5f7180;
}

.tags .item {
  display: inline-flex;
  align-items: center;
  margin: 10px 8px 0 0;
  min-height: 32px;
  padding: 0 12px;
  border-radius: 999px;
  background: linear-gradient(135deg, rgba(255, 246, 231, 0.9) 0%, rgba(200, 227, 245, 0.9) 100%);
  color: #5d7e96;
}
</style>
