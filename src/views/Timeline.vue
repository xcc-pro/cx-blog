<template>
  <div class="placeholder-page left">
    <el-empty description="该页面已下线"></el-empty>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "Timeline",
});
</script>

<style scoped>
.placeholder-page {
  padding: 60px 0;
}
</style>
