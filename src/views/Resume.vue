<template>
  <div class="left resume-page">
    <section class="resume-hero reveal-card">
      <div class="resume-identity">
        <p class="resume-hero__eyebrow">Personal Profile</p>
        <h1>蔡丽婷</h1>
        <p class="resume-hero__job">前端开发工程师</p>
      </div>
      <div class="resume-contact">
        <span>电话：13502547659</span>
        <span>邮箱：13502547659@163.com</span>
      </div>
    </section>

    <section class="resume-section reveal-card">
      <h2>基础信息</h2>
      <div class="pill-list">
        <span class="pill">求职状态：已离职 / 可立刻到岗</span>
        <span class="pill">工作经验：2 年</span>
        <span class="pill">所在城市：佛山 / 广州</span>
        <span class="pill">学历：大专</span>
        <span class="pill">性别：女</span>
        <span class="pill">年龄：23 岁</span>
        <span class="pill pill--wide">擅长方向：Vue 工程化、后台管理系统、移动端业务系统与小程序开发</span>
      </div>
    </section>

    <section class="resume-section reveal-card">
      <h2>专业技能</h2>
      <div class="resume-grid">
        <article v-for="item in skills" :key="item.title" class="info-card">
          <h3>{{ item.title }}</h3>
          <p>{{ item.content }}</p>
        </article>
      </div>
    </section>

    <section class="resume-section reveal-card">
      <h2>工作经历</h2>
      <article class="experience-card">
        <div class="experience-head">
          <div>
            <h3>杭州智云互联科技有限公司</h3>
            <p class="experience-role">前端开发工程师</p>
          </div>
          <span class="experience-time">2024.04 - 2026.04</span>
        </div>
        <p class="experience-summary">
          独立负责公司移动端（小程序、H5）和 PC 端后台管理系统的前端架构设计、开发与迭代维护，与产品、后端同事紧密配合，完成智慧景区导览、本地生活服务商城等多个核心项目的交付。
        </p>
        <ul class="detail-list">
          <li v-for="item in duties" :key="item">{{ item }}</li>
        </ul>
      </article>
    </section>

    <section class="resume-section reveal-card">
      <h2>教育背景</h2>
      <article class="info-card info-card--single">
        <div class="education-head">
          <h3>广东酒店管理职业技术学院</h3>
          <span>2019.09 - 2024.07</span>
        </div>
        <p class="education-major">商务英语</p>
      </article>
    </section>
  </div>
</template>

<script lang="ts">
import { defineComponent, onBeforeUnmount, onMounted } from "vue";
import { gsap } from "gsap";

interface SkillItem {
  title: string;
  content: string;
}

export default defineComponent({
  name: "Resume",
  setup() {
    let observer: IntersectionObserver | null = null;

    const skills: SkillItem[] = [
      {
        title: "核心框架",
        content: "熟练使用 Vue3 全家桶（Vue Router、Pinia / Vuex）进行项目开发，具备页面拆分、状态管理与模块化组织经验。",
      },
      {
        title: "跨端开发",
        content: "熟练使用 uni-app 开发小程序，具备 H5 兼容性处理经验，能够通过条件编译和统一 API 封装维护多端代码。",
      },
      {
        title: "组件与工程化",
        content: "熟悉 Element Plus、Vant、Webpack、Vite，能独立完成代理配置、HTTP 封装、权限控制与通用组件抽象。",
      },
      {
        title: "补充能力",
        content: "熟悉 TypeScript、ECharts、GSAP、Three.js，并有 AI 辅助开发实践，能用 Cursor / Copilot / ChatGPT 提升开发效率。",
      },
    ];

    const duties = [
      "独立负责公司移动端（小程序、H5）和 PC 端后台管理系统的前端架构设计、开发与迭代维护。",
      "与产品、后端同事紧密配合，完成智慧景区导览、本地生活服务商城等多个核心项目的交付。",
      "封装和维护项目中的通用组件（如瀑布流、图片上传、步进器）和工具函数（如 HTTP 请求、鉴权），提升团队开发效率。",
      "解决项目中的关键技术难点，如移动端适配、长列表性能优化、Token 无感刷新、跨端兼容等。",
    ];

    const revealSection = (target: Element) => {
      gsap.to(target, {
        opacity: 1,
        x: 0,
        duration: 0.85,
        ease: "power3.out",
      });
    };

    onMounted(() => {
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const cards = document.querySelectorAll(".reveal-card");

      if (prefersReducedMotion) {
        cards.forEach((card) => {
          (card as HTMLElement).style.opacity = "1";
          (card as HTMLElement).style.transform = "none";
        });
        return;
      }

      cards.forEach((card, index) => {
        gsap.set(card, {
          opacity: 0,
          x: index === 0 ? 0 : 28,
        });
      });

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              revealSection(entry.target);
              observer?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.2 }
      );

      cards.forEach((card) => observer?.observe(card));
    });

    onBeforeUnmount(() => {
      observer?.disconnect();
    });

    return {
      duties,
      skills,
    };
  },
});
</script>

<style scoped lang="less">
.resume-page {
  padding: 28px 0 36px;
}

.resume-hero,
.resume-section {
  padding: 26px;
  border-radius: 26px;
  border: 1px solid rgba(146, 193, 224, 0.28);
  background: linear-gradient(145deg, rgba(255, 248, 239, 0.98) 0%, rgba(255, 255, 255, 0.98) 50%, rgba(238, 247, 253, 0.98) 100%);
  box-shadow: 0 16px 34px rgba(123, 174, 212, 0.12);
  will-change: transform, opacity;
}

.resume-section {
  margin-top: 18px;
}

.resume-hero {
  display: flex;
  align-items: flex-end;
  justify-content: flex-start;
  gap: 24px 36px;
}

.resume-identity {
  flex: 0 0 520px;
  min-width: 260px;
}

.resume-hero__eyebrow {
  margin: 0 0 10px;
  color: #8ab6d4;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.resume-hero h1 {
  margin: 0 0 8px;
  font-size: 52px;
  color: #243645;
}

.resume-hero__job {
  margin: 0;
  color: #678eab;
  font-weight: 700;
  font-size: 22px;
}

.resume-contact {
  flex: 0 0 220px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  color: #5c6f7e;
  font-size: 15px;
  text-align: left;
}

.pill-list {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.pill {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 18px;
  border-radius: 16px;
  background: rgba(238, 247, 253, 0.92);
  border: 1px solid rgba(146, 193, 224, 0.28);
  color: #5f7f98;
  font-weight: 600;
}

.pill--wide {
  width: 100%;
  justify-content: flex-start;
  background: linear-gradient(145deg, rgba(255, 246, 231, 0.96) 0%, rgba(238, 247, 253, 0.96) 100%);
}

.resume-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.info-card,
.experience-card {
  padding: 22px;
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.76);
  border: 1px solid rgba(146, 193, 224, 0.22);
  box-shadow: 0 12px 24px rgba(123, 174, 212, 0.08);
}

.info-card h3,
.experience-card h3 {
  margin: 0;
  color: #284053;
  font-size: 22px;
}

.info-card p,
.experience-summary,
.detail-list li {
  line-height: 1.85;
  color: #5f7180;
}

.info-card p {
  margin: 12px 0 0;
}

.experience-head,
.education-head {
  display: flex;
  align-items: flex-start;
  justify-content: flex-start;
  gap: 32px;
}

.experience-role {
  margin: 10px 0 0;
  color: #6f94af;
  font-weight: 700;
}

.experience-time,
.education-head span {
  color: #7f97a7;
  font-weight: 600;
  white-space: nowrap;
}

.experience-time {
  margin-left: 12px;
}

.education-head h3 {
  flex: 0 0 420px;
}

.experience-summary {
  margin: 18px 0 0;
}

.education-major {
  color: #6d90ab;
  font-weight: 700;
}

.detail-list {
  margin: 16px 0 0;
  padding-left: 20px;
}

.detail-list li + li {
  margin-top: 10px;
}

.info-card--single {
  padding: 24px;
}

@media screen and (max-width: 960px) {
  .resume-grid {
    grid-template-columns: 1fr;
  }
}

@media screen and (max-width: 780px) {
  .resume-hero,
  .experience-head,
  .education-head {
    flex-direction: column;
    align-items: flex-start;
  }

  .resume-hero h1 {
    font-size: 38px;
  }

  .resume-hero__job {
    font-size: 18px;
  }

  .resume-contact {
    text-align: left;
  }
}
</style>
