<template>
  <div class="container article-layout-page">
    <div class="article-main">
      <div class="article clearfix">
        <div v-if="article" class="article-left">
          <div class="header">
            <h1 class="title">{{ article.title }}</h1>
            <div class="author">
              <div class="info">
                <span class="name">{{ article.author }}</span>
                <div class="meta">
                  <span>{{ article.create_time }}</span>
                  <span>阅读 {{ article.meta.views }}</span>
                  <span>点赞 {{ article.meta.likes }}</span>
                  <span>评论 {{ article.meta.comments }}</span>
                </div>
              </div>
            </div>
          </div>
          <div class="content">
            <div id="content" class="article-detail" v-html="state.renderedContent"></div>
          </div>
          <div class="action-bar">
            <el-button class="action-btn" @click="handleLike">点赞 {{ article.meta.likes }}</el-button>
          </div>
          <div class="comment-box">
            <h3>评论区</h3>
            <el-input v-model="state.commentAuthor" placeholder="你的昵称"></el-input>
            <el-input v-model="state.commentContent" type="textarea" :rows="4" placeholder="写下你的评论" style="margin-top: 12px"></el-input>
            <el-button class="submit-btn" @click="handleComment">发表评论</el-button>
          </div>
          <div class="comment-list">
            <div v-for="item in article.comments" :key="item.id" class="comment-item">
              <div class="comment-top">
                <strong>{{ item.author }}</strong>
                <span>{{ item.create_time }}</span>
              </div>
              <p>{{ item.content }}</p>
            </div>
          </div>
        </div>
        <el-empty v-if="!article" description="未找到文章内容"></el-empty>
      </div>
    </div>
    <aside v-if="!state.isMobileOrPc" class="article-sidebar">
      <div class="sidebar-card" v-html="state.toc"></div>
    </aside>
  </div>
</template>

<script lang="ts">
import { computed, defineComponent, onMounted, reactive } from "vue";
import { useRoute } from "vue-router";
import markdown from "../utils/markdown";
import { isMobileOrPc } from "../utils/utils";
import { addComment, getArticleById, likeArticle } from "../utils/articleStore";

export default defineComponent({
  name: "ArticleDetail",
  setup() {
    const route = useRoute();
    const articleId = computed(() => (route.query.article_id as string) || "a1");
    const state = reactive({
      isMobileOrPc: isMobileOrPc(),
      renderedContent: "",
      toc: "",
      commentAuthor: "",
      commentContent: "",
      refreshKey: 0,
    });

    const article = computed(() => {
      state.refreshKey;
      return getArticleById(articleId.value);
    });

    const renderArticle = async () => {
      if (article.value) {
        const result = await markdown.marked(article.value.content);
        state.renderedContent = result.content;
        state.toc = result.toc;
        document.title = article.value.title;
      }
    };

    const handleLike = async () => {
      likeArticle(articleId.value);
      state.refreshKey++;
      await renderArticle();
    };

    const handleComment = async () => {
      if (!state.commentAuthor || !state.commentContent) return;
      addComment(articleId.value, state.commentAuthor, state.commentContent);
      state.commentAuthor = "";
      state.commentContent = "";
      state.refreshKey++;
      await renderArticle();
    };

    onMounted(async () => {
      await renderArticle();
    });

    return {
      state,
      article,
      handleLike,
      handleComment,
    };
  },
});
</script>

<style lang="less" scoped>
.article-layout-page {
  display: flex;
  gap: 24px;
  padding-top: 24px;
}
.article-main {
  flex: 1;
}
.article-sidebar {
  width: 300px;
}
.sidebar-card {
  position: sticky;
  top: 100px;
  padding: 20px;
  border-radius: 18px;
  background: linear-gradient(180deg, #fffdf7 0%, #eef7fd 100%);
  border: 1px solid #c8e3f5;
}
.sidebar-card :deep(.anchor-ul) {
  padding-left: 18px;
}
.sidebar-card a {
  color: #587c98;
}
.article {
  width: 100%;
  padding: 0 0 32px;
}
.header .title {
  margin: 16px 0 0;
  text-align: center;
  font-size: 34px;
  font-weight: bold;
}
.author {
  display: flex;
  align-items: center;
  gap: 16px;
  margin: 24px 0 20px;
  padding: 14px 18px;
  border-radius: 18px;
  background: linear-gradient(135deg, #fffdf7 0%, #eef7fd 100%);
  border: 1px solid #c8e3f5;
}
.info {
  display: flex;
  flex-direction: column;
}
.name {
  margin-right: 3px;
  font-size: 16px;
  vertical-align: middle;
}
.meta {
  margin-top: 5px;
  font-size: 12px;
  color: #969696;
}
.meta span {
  padding-right: 8px;
}
.content {
  min-height: 300px;
}
.action-bar {
  margin-top: 24px;
}
.action-btn,
.submit-btn {
  background: #93c2e2;
  border-color: #93c2e2;
  color: #fff;
}
.comment-box {
  margin-top: 28px;
  padding: 24px;
  border-radius: 18px;
  background: #fff6e7;
}
.submit-btn {
  margin-top: 14px;
}
.comment-list {
  margin-top: 20px;
}
.comment-item {
  padding: 18px 20px;
  margin-bottom: 16px;
  border-radius: 18px;
  background: #fff;
  border: 1px solid #c8e3f5;
}
.comment-top {
  display: flex;
  justify-content: space-between;
  color: #6b7280;
}
</style>
