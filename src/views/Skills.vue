<template>
  <div class="left knowledge-link-page">
    <div class="knowledge-card">
      <div class="page-header">
        <h2>知识库</h2>
        <p>当前不再展示前端相关文章内容，直接跳转到精选学习资源入口。</p>
      </div>
      <a class="resource-link" href="https://www.taniarascia.com/" target="_blank" rel="noreferrer">进入 Tania Rascia 知识库</a>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "Skills",
});
</script>

<style scoped lang="less">
.knowledge-link-page {
  padding: 32px 0 40px;
}
.knowledge-card {
  padding: 32px;
  border-radius: 24px;
  background: linear-gradient(135deg, #ffffff 0%, #fffaf0 56%, #eef7fd 100%);
  border: 1px solid #d8eaf7;
  box-shadow: 0 16px 36px rgba(147, 194, 226, 0.12);
}
.page-header p {
  color: #6b7280;
  line-height: 1.9;
}
.resource-link {
  display: inline-block;
  margin-top: 18px;
  padding: 14px 22px;
  border-radius: 999px;
  background: linear-gradient(135deg, #93c2e2 0%, #7caed4 100%);
  color: #fff;
}
</style>
