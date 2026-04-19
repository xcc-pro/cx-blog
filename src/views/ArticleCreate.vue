<template>
  <div class="left article-create-page">
    <div class="section">
      <h2>新增文章</h2>
      <p>支持新增本地文章，发布后可直接进入详情页查看完整内容并进行点赞评论。</p>
      <el-input v-model="form.title" placeholder="文章标题"></el-input>
      <el-input v-model="form.desc" placeholder="文章摘要" style="margin-top: 12px"></el-input>
      <el-input v-model="form.tags" placeholder="标签，多个用逗号分隔" style="margin-top: 12px"></el-input>
      <el-input v-model="form.imgUrl" placeholder="封面图片地址，留空则使用默认图片" style="margin-top: 12px"></el-input>
      <el-input v-model="form.content" type="textarea" :rows="14" placeholder="请输入 Markdown 文章内容" style="margin-top: 12px"></el-input>
      <div class="actions">
        <el-button class="submit-btn" @click="handleSubmit">发布文章</el-button>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, reactive } from "vue";
import { useRouter } from "vue-router";
import { addArticle } from "../utils/articleStore";

export default defineComponent({
  name: "ArticleCreate",
  setup() {
    const router = useRouter();
    const form = reactive({
      title: "",
      desc: "",
      tags: "",
      imgUrl: "",
      content: "",
    });

    const handleSubmit = () => {
      if (!form.title || !form.desc || !form.content) return;
      const article = addArticle({
        title: form.title,
        desc: form.desc,
        content: form.content,
        img_url: form.imgUrl || new URL("../assets/bg.jpg", import.meta.url).href,
        tags: form.tags ? form.tags.split(",").map((item) => item.trim()).filter(Boolean) : ["前端", "原创"],
        author: "蔡丽婷",
      });
      router.push(`/article-detail?article_id=${article._id}`);
    };

    return {
      form,
      handleSubmit,
    };
  },
});
</script>

<style scoped lang="less">
.article-create-page {
  padding: 32px 0 40px;
}

.section {
  padding: 24px;
  border-radius: 18px;
  background: #fff;
  border: 1px solid #c8e3f5;
}

.section p {
  margin-bottom: 18px;
  color: #6b7280;
}

.actions {
  margin-top: 16px;
}

.submit-btn {
  background: #93c2e2;
  border-color: #93c2e2;
  color: #fff;
}
</style>
