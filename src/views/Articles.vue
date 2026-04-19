<template>
  <div class="left knowledge-page">
    <section class="knowledge-hero">
      <h1>知识库入口</h1>
      <p class="knowledge-hero__desc">
        这里保留语雀知识入口，同时整理几篇站内前端文章，方便继续查阅 Vue3、工程化、性能优化和组件设计相关内容。
      </p>
      <a
        class="knowledge-link"
        href="https://www.yuque.com/cuggz/interview"
        target="_blank"
        rel="noreferrer"
      >
        进入语雀知识库
      </a>
    </section>

    <section class="articles-section">
      <div class="articles-header reveal-item">
        <h2>前端文章</h2>
      </div>

      <div class="articles-list">
        <router-link
          v-for="article in articles"
          :key="article._id"
          class="article-card reveal-item"
          :to="`/article-detail?article_id=${article._id}`"
        >
          <div class="article-card__content">
            <div class="article-card__meta">
              <span>{{ article.create_time }}</span>
              <span>阅读 {{ article.meta.views }}</span>
            </div>
            <h3>{{ article.title }}</h3>
            <p>{{ article.desc }}</p>
            <div class="article-card__tags">
              <span v-for="tag in article.tags" :key="tag">{{ tag }}</span>
            </div>
          </div>
        </router-link>
      </div>
    </section>
  </div>
</template>

<script lang="ts">
import { defineComponent, onBeforeUnmount, onMounted, ref } from "vue";
import { ArticleListItem } from "../types/index";
import { getArticleList } from "../utils/articleStore";

export default defineComponent({
  name: "Articles",
  setup() {
    const articles = ref<ArticleListItem[]>(getArticleList());
    let observer: IntersectionObserver | null = null;

    onMounted(() => {
      const cards = document.querySelectorAll(".reveal-item");
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.16 }
      );

      cards.forEach((card) => observer?.observe(card));
    });

    onBeforeUnmount(() => {
      observer?.disconnect();
    });

    return {
      articles,
    };
  },
});
</script>

<style scoped lang="less">
.knowledge-page {
  padding: 28px 0 36px;
}

.knowledge-hero {
  padding: 34px;
  border-radius: 30px;
  border: 1px solid rgba(146, 193, 224, 0.28);
  background: linear-gradient(145deg, rgba(255, 249, 241, 0.97) 0%, rgba(255, 255, 255, 0.98) 48%, rgba(238, 247, 253, 0.98) 100%);
  box-shadow: 0 18px 42px rgba(123, 174, 212, 0.12);
}

.knowledge-hero h1 {
  margin: 0 0 12px;
  font-size: 42px;
  color: #243746;
}

.knowledge-hero__desc {
  max-width: 760px;
  margin: 0;
  line-height: 1.9;
  color: #637584;
}

.knowledge-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 50px;
  margin-top: 24px;
  padding: 0 24px;
  border-radius: 999px;
  background: linear-gradient(135deg, #91c1e1 0%, #73a9d2 100%);
  color: #ffffff;
  font-weight: 600;
  box-shadow: 0 14px 26px rgba(123, 174, 212, 0.24);
}

.articles-section {
  margin-top: 24px;
}

.articles-header,
.article-card {
  opacity: 0;
  transform: translateX(28px);
  transition: opacity 0.7s ease, transform 0.7s ease, box-shadow 0.3s ease;
}

.is-visible {
  opacity: 1;
  transform: translateX(0);
}

.articles-header {
  margin-bottom: 18px;
  padding: 24px 28px;
  border-radius: 24px;
  border: 1px solid rgba(146, 193, 224, 0.22);
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.96) 0%, rgba(246, 250, 255, 0.98) 100%);
  box-shadow: 0 12px 26px rgba(123, 174, 212, 0.1);
}

.articles-header h2 {
  margin: 0;
}

.articles-header p {
  margin: 0;
  color: #617381;
  line-height: 1.8;
}

.articles-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.article-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 24px;
  border: 1px solid rgba(146, 193, 224, 0.22);
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.96) 0%, rgba(246, 250, 255, 0.98) 100%);
  box-shadow: 0 12px 26px rgba(123, 174, 212, 0.1);
  color: inherit;
}

.article-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 18px 34px rgba(123, 174, 212, 0.16);
}

.article-card.is-visible:hover {
  transform: translateY(-6px);
}

.article-card__content {
  padding: 20px 22px 22px;
}

.article-card__meta {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  color: #7a8e9e;
  font-size: 13px;
}

.article-card h3 {
  margin: 14px 0 10px;
  color: #243746;
}

.article-card p {
  margin: 0;
  line-height: 1.85;
  color: #617381;
}

.article-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 16px;
}

.article-card__tags span {
  display: inline-flex;
  align-items: center;
  min-height: 32px;
  padding: 0 12px;
  border-radius: 999px;
  background: rgba(238, 247, 253, 0.92);
  color: #5c7f99;
  border: 1px solid rgba(146, 193, 224, 0.24);
}

@media screen and (max-width: 900px) {
  .articles-list {
    grid-template-columns: 1fr;
  }
}

@media screen and (max-width: 800px) {
  .knowledge-hero {
    padding: 22px;
  }

  .knowledge-hero h1 {
    font-size: 34px;
  }

  .articles-header {
    padding: 20px 22px;
  }
}
</style>
