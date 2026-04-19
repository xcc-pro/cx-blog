<template>
  <div class="left github-page">
    <div class="page-header">
      <h2>GitHub</h2>
      <p>把个人项目、前端练习和博客相关沉淀逐步汇总到 GitHub，方便在主页和简历页统一展示。</p>
    </div>

    <div class="summary-card">
      <h3>GitHub 沉淀方向</h3>
      <div class="tags">
        <span v-for="item in tags" :key="item" class="tag">{{ item }}</span>
      </div>
    </div>

    <div class="activity-grid">
      <div v-for="item in cards" :key="item.title" class="activity-card">
        <h3>{{ item.title }}</h3>
        <p>{{ item.desc }}</p>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { GithubActivityCard } from "../types/index";

export default defineComponent({
  name: "GithubActivity",
  setup() {
    const tags = ["后台管理系统", "移动端业务", "组件抽象", "小程序", "博客内容沉淀"];

    const cards: GithubActivityCard[] = [
      {
        title: "后台管理系统",
        desc: "持续整理后台业务模块、权限控制、通用表格与表单方案，沉淀可复用的工程化能力。",
      },
      {
        title: "移动端业务",
        desc: "汇总移动端点餐、地址管理、订单流程等真实业务场景的页面实现与状态设计经验。",
      },
      {
        title: "组件抽象",
        desc: "持续抽离业务通用组件与组合式函数，形成可重复使用的前端资产。",
      },
      {
        title: "小程序",
        desc: "围绕 uni-app 与小程序原生能力实践，整理跨平台项目开发中的模块化经验。",
      },
      {
        title: "博客内容沉淀",
        desc: "把前端文章、实战总结和项目复盘逐步同步到 GitHub，形成长期积累的个人技术内容库。",
      },
    ];

    return {
      tags,
      cards,
    };
  },
});
</script>

<style scoped lang="less">
.github-page {
  padding: 32px 0 40px;
}
.page-header {
  margin-bottom: 24px;
}
.page-header p {
  color: #6b7280;
  line-height: 1.9;
}
.summary-card,
.activity-card {
  padding: 24px;
  border: 1px solid #c8e3f5;
  border-radius: 18px;
  background: #fff;
}
.tags {
  margin-top: 14px;
}
.tag {
  display: inline-block;
  margin: 10px 10px 0 0;
  padding: 8px 14px;
  border-radius: 999px;
  background: #fff6e7;
  color: #6d97b7;
}
.activity-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
  margin-top: 20px;
}
.activity-card p {
  line-height: 1.9;
  color: #4b5563;
}
</style>
