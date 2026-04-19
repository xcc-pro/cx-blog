<template>
  <div class="home-page">
    <section class="hero-wrap">
      <div class="hero-section">
        <div ref="heroLeft" class="hero-copy">
          <p class="hero-eyebrow">小蔡的个人博客网站</p>
          <h1 class="hero-title">学习 · 成长 · 记录</h1>
          <p class="hero-desc">
            这里记录我的前端学习、项目实践与成长笔记，也持续打磨更顺滑、更轻盈、更有秩序感的个人博客体验。
          </p>

          <div class="tech-row">
            <span v-for="item in techTags" :key="item" class="tech-pill">
              {{ item }}
            </span>
          </div>

          <div class="hero-actions">
            <a
              class="knowledge-link"
              href="https://www.yuque.com/cuggz/interview"
              target="_blank"
              rel="noreferrer"
            >
              进入知识库
            </a>
            <router-link class="text-link" to="/project">
              查看项目展示
            </router-link>
          </div>

          <div class="hero-meta">
            <span>持续整理前端知识</span>
            <span>沉淀真实项目经验</span>
            <span>保持页面过渡顺滑丝滑</span>
          </div>
        </div>

        <div ref="heroRight" class="hero-visual">
          <div ref="vantaRef" class="visual-backdrop"></div>

          <article class="browser-card">
            <div class="browser-topbar">
              <div class="window-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <div class="browser-address">velpro-blog.vercel.app</div>
            </div>

            <div class="browser-screen">
              <div class="screen-glow"></div>
              <img class="preview-image" :src="previewImage" alt="项目预览图" />
            </div>

            <div class="browser-footer">
              <div>
                <p class="footer-label">首页视觉卡片</p>
                <h3>项目预览画面</h3>
              </div>
              <p class="footer-note">浏览器窗口式预览卡片，只保留画面和简短说明，不再显示技术栈字样。</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="module-section">
      <article
        v-for="item in modules"
        :key="item.title"
        class="module-card observe-card"
      >
        <p class="module-card__eyebrow">{{ item.eyebrow }}</p>
        <h3>{{ item.title }}</h3>
        <p>{{ item.desc }}</p>
        <a
          v-if="item.external"
          class="module-link"
          :href="item.link"
          target="_blank"
          rel="noreferrer"
        >
          {{ item.action }}
        </a>
        <router-link v-else class="module-link" :to="item.link">
          {{ item.action }}
        </router-link>
      </article>
    </section>
  </div>
</template>

<script lang="ts">
import { defineComponent, nextTick, onBeforeUnmount, onMounted, ref } from "vue";
import { gsap } from "gsap";

interface VantaEffect {
  destroy?: () => void;
  resize?: () => void;
}

interface ModuleCard {
  eyebrow: string;
  title: string;
  desc: string;
  action: string;
  link: string;
  external?: boolean;
}

export default defineComponent({
  name: "Home",
  setup() {
    const techTags = ["Vue 3", "TypeScript", "GSAP", "Element Plus", "Vanta.js"];

    const modules: ModuleCard[] = [
      {
        eyebrow: "Knowledge",
        title: "知识库入口",
        desc: "不再堆叠前端相关文章列表，直接提供高质量外部知识入口，学习路径更清晰。",
        action: "前往知识库",
        link: "https://www.yuque.com/cuggz/interview",
        external: true,
      },
      {
        eyebrow: "Projects",
        title: "项目展示",
        desc: "集中呈现后台管理、移动端业务与小程序项目，更突出真实业务经验与工程化能力。",
        action: "查看项目",
        link: "/project",
      },
      {
        eyebrow: "Profile",
        title: "个人介绍",
        desc: "保持浅色、轻盈的信息表达方式，聚焦个人定位、工作经历与成长轨迹。",
        action: "查看个人介绍",
        link: "/resume",
      },
      {
        eyebrow: "Content",
        title: "内容管理",
        desc: "后续可继续扩展登录、内容录入和知识沉淀能力，同时不打断当前首页体验。",
        action: "进入内容管理",
        link: "/article-create",
      },
    ];

    const previewImage = new URL("../assets/noo.jpg", import.meta.url).href;
    const heroLeft = ref<HTMLElement | null>(null);
    const heroRight = ref<HTMLElement | null>(null);
    const vantaRef = ref<HTMLElement | null>(null);

    let vantaEffect: VantaEffect | null = null;
    let observer: IntersectionObserver | null = null;

    const initHeroAnimation = () => {
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReducedMotion) {
        return;
      }

      if (!heroLeft.value || !heroRight.value) {
        return;
      }

      const tags = heroLeft.value?.querySelectorAll(".tech-pill") || [];
      const meta = heroLeft.value?.querySelectorAll(".hero-meta span") || [];
      const browserCard = heroRight.value.querySelector<HTMLElement>(".browser-card");

      if (!browserCard) {
        return;
      }

      gsap.timeline({
        defaults: {
          duration: 0.88,
          ease: "power3.out",
        },
      })
        .from(heroLeft.value, { opacity: 0, y: 28 })
        .from(browserCard, { opacity: 0, y: 30, rotateX: 5 }, "-=0.62")
        .from(tags, { opacity: 0, y: 18, stagger: 0.06 }, "-=0.42")
        .from(meta, { opacity: 0, y: 16, stagger: 0.08 }, "-=0.42");

      gsap.to(browserCard, {
        y: -8,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    };

    const initObserver = () => {
      const items = document.querySelectorAll(".observe-card");
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.18 }
      );

      items.forEach((item) => observer?.observe(item));
    };

    const initVanta = async () => {
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!vantaRef.value || prefersReducedMotion || window.innerWidth < 900) {
        return;
      }

      const [{ default: HALO }, THREE] = await Promise.all([
        import("vanta/dist/vanta.halo.min"),
        import("three"),
      ]);

      vantaEffect = HALO({
        el: vantaRef.value,
        THREE,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 420,
        minWidth: 420,
        baseColor: 0x75b8dc,
        backgroundColor: 0xf7fbff,
        amplitudeFactor: 0.8,
        size: 0.8,
      });
    };

    const handleResize = () => {
      vantaEffect?.resize?.();
    };

    onMounted(async () => {
      await nextTick();
      initHeroAnimation();
      initObserver();
      await initVanta();
      window.addEventListener("resize", handleResize);
    });

    onBeforeUnmount(() => {
      observer?.disconnect();
      vantaEffect?.destroy?.();
      window.removeEventListener("resize", handleResize);
    });

    return {
      heroLeft,
      heroRight,
      modules,
      previewImage,
      techTags,
      vantaRef,
    };
  },
});
</script>

<style scoped lang="less">
.home-page {
  width: 100%;
  padding: 32px 0 54px;
}

.hero-wrap {
  position: relative;
  padding: 18px;
  border-radius: 38px;
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.82) 0%, rgba(248, 251, 255, 0.76) 100%);
  border: 1px solid var(--line-soft);
  box-shadow: 0 24px 60px rgba(107, 164, 203, 0.1);
}

.hero-wrap::before {
  content: "";
  position: absolute;
  inset: 22px auto auto 28px;
  width: 180px;
  height: 180px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(126, 190, 223, 0.18) 0%, rgba(126, 190, 223, 0) 72%);
  pointer-events: none;
}

.hero-wrap::after {
  content: "";
  position: absolute;
  right: 34px;
  bottom: 28px;
  width: 240px;
  height: 240px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 224, 194, 0.18) 0%, rgba(255, 224, 194, 0) 72%);
  pointer-events: none;
}

.hero-section {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(420px, 0.92fr);
  gap: 34px;
  align-items: center;
}

.hero-copy {
  position: relative;
  z-index: 1;
  padding: 34px 24px 34px 18px;
}

.hero-eyebrow {
  margin: 0;
  color: var(--primary);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.hero-title {
  margin: 18px 0 14px;
  font-size: 68px;
  line-height: 1.02;
  font-weight: 800;
  color: var(--text-main);
}

.hero-desc {
  max-width: 560px;
  margin: 0;
  color: var(--text-muted);
  font-size: 17px;
  line-height: 1.95;
}

.tech-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 24px;
}

.tech-pill {
  display: inline-flex;
  align-items: center;
  min-height: 38px;
  padding: 0 14px;
  border-radius: 999px;
  background: var(--surface-soft);
  border: 1px solid var(--line-soft);
  color: var(--primary-strong);
  font-size: 14px;
  font-weight: 600;
}

.hero-actions {
  display: flex;
  align-items: center;
  gap: 18px;
  margin-top: 28px;
}

.knowledge-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 54px;
  padding: 0 28px;
  border-radius: 999px;
  background: linear-gradient(135deg, var(--primary) 0%, var(--primary-strong) 100%);
  color: #ffffff;
  font-weight: 700;
  box-shadow: 0 16px 28px rgba(107, 164, 203, 0.26);
  transition: background 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
}

.knowledge-link:hover {
  transform: translateY(-2px);
  background: linear-gradient(135deg, var(--primary-strong) 0%, #458ec1 100%);
  box-shadow: 0 20px 34px rgba(107, 164, 203, 0.32);
}

.text-link {
  color: var(--primary-strong);
  font-weight: 600;
}

.hero-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  margin-top: 30px;
}

.hero-meta span {
  position: relative;
  padding-left: 16px;
  color: var(--text-soft);
  font-size: 14px;
}

.hero-meta span::before {
  content: "";
  position: absolute;
  left: 0;
  top: 50%;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--primary);
  transform: translateY(-50%);
}

.hero-visual {
  position: relative;
  min-height: 540px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.visual-backdrop {
  position: absolute;
  inset: 24px 10px 24px 10px;
  border-radius: 34px;
  background: linear-gradient(145deg, rgba(245, 250, 255, 0.8) 0%, rgba(255, 249, 243, 0.56) 100%);
  border: 1px solid rgba(137, 192, 222, 0.2);
}

.browser-card {
  position: relative;
  z-index: 1;
  width: min(100%, 470px);
  padding: 16px;
  border-radius: 30px;
  background: rgba(255, 255, 255, 0.88);
  border: 1px solid rgba(140, 192, 221, 0.24);
  box-shadow: 0 26px 54px rgba(98, 150, 188, 0.16);
  backdrop-filter: blur(12px);
  transform-origin: center center;
}

.browser-topbar {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 8px 10px 14px;
}

.window-dots {
  display: flex;
  gap: 8px;
}

.window-dots span {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}

.window-dots span:nth-child(1) {
  background: #ff8d7f;
}

.window-dots span:nth-child(2) {
  background: #ffd36b;
}

.window-dots span:nth-child(3) {
  background: #64d4a4;
}

.browser-address {
  flex: 1;
  height: 38px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  background: rgba(244, 249, 253, 0.92);
  color: var(--text-soft);
  font-size: 13px;
}

.browser-screen {
  position: relative;
  overflow: hidden;
  min-height: 320px;
  border-radius: 24px;
  background: linear-gradient(160deg, #101924 0%, #1d3042 100%);
}

.screen-glow {
  position: absolute;
  inset: 18% auto auto 50%;
  width: 260px;
  height: 260px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(126, 190, 223, 0.45) 0%, rgba(126, 190, 223, 0) 68%);
  transform: translateX(-50%);
  filter: blur(12px);
}

.preview-image {
  position: relative;
  z-index: 1;
  width: 100%;
  height: 320px;
  object-fit: cover;
  display: block;
  opacity: 0.88;
}

.browser-footer {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 18px;
  padding: 18px 8px 6px;
}

.footer-label {
  margin: 0;
  color: var(--primary);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.browser-footer h3 {
  margin: 8px 0 0;
  color: var(--text-main);
  font-size: 24px;
}

.footer-note {
  max-width: 180px;
  margin: 0;
  color: var(--text-muted);
  line-height: 1.8;
  font-size: 14px;
  text-align: left;
}

.module-section {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
  margin-top: 30px;
}

.module-card {
  padding: 24px;
  border-radius: 24px;
  border: 1px solid var(--line-soft);
  background: var(--surface-card);
  box-shadow: 0 14px 28px rgba(107, 164, 203, 0.1);
  opacity: 0;
  transform: translateY(24px);
  transition: transform 0.7s ease, opacity 0.7s ease, box-shadow 0.35s ease;
}

.module-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 34px rgba(107, 164, 203, 0.16);
}

.module-card.is-visible {
  opacity: 1;
  transform: translateY(0);
}

.module-card.is-visible:hover {
  transform: translateY(-8px);
}

.module-card__eyebrow {
  margin: 0;
  color: var(--primary);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-size: 12px;
  font-weight: 700;
}

.module-card h3 {
  margin: 12px 0;
  color: var(--text-main);
}

.module-card p {
  margin: 0;
  line-height: 1.85;
  color: var(--text-muted);
}

.module-link {
  display: inline-flex;
  align-items: center;
  margin-top: 18px;
  color: var(--primary-strong);
  font-weight: 700;
}

@media screen and (max-width: 1200px) {
  .hero-title {
    font-size: 56px;
  }

  .module-section {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media screen and (max-width: 980px) {
  .hero-section {
    grid-template-columns: 1fr;
  }

  .hero-copy {
    padding: 28px 12px 18px;
  }

  .hero-visual {
    min-height: 460px;
  }
}

@media screen and (max-width: 640px) {
  .home-page {
    padding: 16px 0 34px;
  }

  .hero-wrap {
    padding: 12px;
    border-radius: 28px;
  }

  .hero-title {
    font-size: 40px;
  }

  .hero-desc {
    font-size: 15px;
  }

  .hero-actions {
    flex-direction: column;
    align-items: flex-start;
  }

  .hero-visual {
    min-height: 380px;
  }

  .browser-card {
    width: 100%;
  }

  .browser-footer {
    flex-direction: column;
    align-items: flex-start;
  }

  .footer-note {
    max-width: none;
  }

  .module-section {
    grid-template-columns: 1fr;
  }
}
</style>
