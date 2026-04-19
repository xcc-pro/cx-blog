<template>
  <div class="left project-page">
    <div class="page-header fade-item">
      <h2>项目展示</h2>
      <p>围绕真实业务场景与个人实践项目，集中展示移动端、小程序、后台管理系统与技术博客的项目经验。</p>
    </div>

    <div v-for="item in projects" :key="item.title" class="project-card fade-item">
      <div class="project-card__head">
        <h3>{{ item.title }}</h3>
        <span>{{ item.time }}</span>
      </div>
      <p class="project-stack"><strong>核心技术：</strong>{{ item.stack }}</p>
      <p class="desc"><strong>项目描述：</strong>{{ item.desc }}</p>
      <ul>
        <li v-for="point in item.highlights" :key="point">{{ point }}</li>
      </ul>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted } from "vue";
import { ProjectCard } from "../types/index";

export default defineComponent({
  name: "Project",
  setup() {
    const projects: ProjectCard[] = [
      {
        title: "智慧景区导览小程序",
        time: "2024.06 - 至今",
        stack: "uni-app + Pinia + uni.createIntersectionObserver",
        desc: "一款为景区打造的导览小程序，提供景点介绍、路线推荐、个性化收藏等功能，前端同时兼顾小程序与 H5 双端体验。",
        highlights: [
          "独立负责前端从 0 到 1 的架构搭建与开发，使用 Mock 数据在后端接口未就绪时保证进度，确保项目按期上线。",
          "实现瀑布流首页，动态计算左右两列高度，并结合图片懒加载与分页加载，解决低端机白屏与滚动卡顿问题。",
          "封装 Token 无感刷新机制，通过请求挂起队列和刷新锁解决多请求并发过期问题，实现双端登录态平滑续期。",
        ],
      },
      {
        title: "商城后台管理系统",
        time: "2024.06 - 至今",
        stack: "Vue 3 + Element Plus + ECharts + Axios",
        desc: "为 H5 商城与景区小程序配套开发的后台管理系统，用于管理商品、订单、用户、景区图库和系统配置。",
        highlights: [
          "二次封装 Axios，统一处理请求/响应拦截、全局 Loading 和状态提示，并为 Token 刷新预留扩展点。",
          "根据后端返回的角色菜单动态添加路由，完成不同角色下的菜单展示和权限控制。",
          "独立开发商品管理、图库管理、订单管理与首页数据可视化模块，并协助处理 History 路由部署问题。",
        ],
      },
      {
        title: "移动端仿美团外卖项目（H5 商城）",
        time: "2023.03 - 2023.09",
        stack: "Vue 3 + Vant UI + Pinia + amfe-flexible",
        desc: "嵌入在公众号中的 H5 电商商城，包含首页、购物车、订单、个人中心等核心模块，支持商品浏览、下单与地址管理。",
        highlights: [
          "采用 amfe-flexible + postcss-pxtorem 方案完成移动端适配，实现不同屏幕尺寸下的 UI 等比例缩放。",
          "使用 Pinia 管理全局购物车状态，实现商品数量步进器、实时总价计算、编辑模式切换等复杂逻辑。",
          "通过路由守卫、本地存储和 replace 更新策略，解决登录拦截与订单支付状态“假更新”问题。",
        ],
      },
      {
        title: "个人技术博客（独立项目 + vibe coding实践）",
        time: "2026.01 - 至今",
        stack: "Vue3 + TypeScript + Vite + Vuex + Element Plus + GSAP + Three.js",
        desc: "独立开发的个人技术博客系统，定位为个人品牌展示、技术文章输出和知识库整合入口。支持 Markdown 文章发布、点赞评论、项目展示等功能。",
        highlights: [
          "独立完成全栈架构：从 0 到 1 搭建项目，使用 Vue3 + TypeScript + Vite，封装路由、状态管理和请求层。",
          "实现文章内容管理：基于 marked 解析 Markdown，highlight.js 实现代码高亮；文章数据暂用 localStorage 持久化，预留后端接口扩展能力。",
          "丰富视觉与动效：集成 GSAP 实现滚动渐显动画，使用 Vanta.js + Three.js 为首页添加动态 3D 背景。",
          "完成核心页面开发：包括首页、知识库、项目展示、个人介绍、文章详情与创建页，并实现移动端导航适配。",
          "探索 AI 辅助开发模式：将该项目作为 vibe coding 实践项目，利用 AI 工具辅助代码生成、问题排查和方案设计，沉淀高效工作流。",
        ],
      },
    ];

    onMounted(() => {
      const items = document.querySelectorAll(".fade-item");
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("show");
            }
          });
        },
        { threshold: 0.18 }
      );
      items.forEach((item) => observer.observe(item));
    });

    return {
      projects,
    };
  },
});
</script>

<style scoped lang="less">
.project-page {
  padding: 32px 0 40px;
}

.page-header {
  margin-bottom: 24px;
}

.page-header p {
  color: #6b7280;
  line-height: 1.9;
}

.project-card,
.page-header {
  opacity: 0;
  transform: translateY(24px);
  transition: all 0.8s ease;
}

.show {
  opacity: 1 !important;
  transform: translateY(0) !important;
}

.project-card {
  margin-bottom: 20px;
  padding: 24px;
  border: 1px solid #e5e7eb;
  border-radius: 18px;
  background: linear-gradient(135deg, #ffffff 0%, #fffaf0 60%, #eef7fd 100%);
  box-shadow: 0 12px 28px rgba(147, 194, 226, 0.12);
}

.project-card__head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
}

.project-card__head h3 {
  margin: 0;
}

.project-card__head span {
  color: #6e8ca6;
  font-weight: 700;
  white-space: nowrap;
}

.project-stack,
.desc,
.project-card li {
  line-height: 1.9;
}

.project-stack {
  margin: 14px 0 0;
  color: #5f7180;
}

.desc {
  margin: 10px 0 0;
  color: #5f7180;
}

.project-card ul {
  margin: 14px 0 0;
  padding-left: 20px;
  color: #5f7180;
}

@media screen and (max-width: 720px) {
  .project-card__head {
    flex-direction: column;
  }
}
</style>
