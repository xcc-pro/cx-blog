<template>
  <div class="container">
    <Nav v-if="state.isShowNav" />
    <div v-if="!state.isArticleDetail" class="layout">
      <router-view v-slot="{ Component, route }">
        <transition name="page-fade" mode="out-in">
          <component :is="Component" :key="route.fullPath" />
        </transition>
      </router-view>
      <CustomSlider v-if="state.isShowSlider"></CustomSlider>
    </div>
    <router-view v-else v-slot="{ Component, route }">
      <transition name="page-fade" mode="out-in">
        <component :is="Component" :key="route.fullPath" />
      </transition>
    </router-view>
    <ArrowUp></ArrowUp>
  </div>
</template>

<script lang="ts">
import { defineComponent, defineAsyncComponent, reactive, onMounted } from "vue";
import { useRoute } from "vue-router";
import { isMobileOrPc } from "./utils/utils";

if (isMobileOrPc()) {
  const width = window.screen.width;
  window.document.getElementsByTagName("html")[0].style.fontSize = width / 7.5 + "px";
}

export default defineComponent({
  name: "App",
  components: {
    Nav: defineAsyncComponent(() => import("./components/Nav.vue")),
    CustomSlider: defineAsyncComponent(() => import("./components/CustomSlider.vue")),
    ArrowUp: defineAsyncComponent(() => import("./components/ArrowUp.vue")),
  },
  watch: {
    $route(val: any, oldVal: any) {
      this.routeChange(val, oldVal);
    },
  },
  setup() {
    const state = reactive({
      isShowNav: true,
      isShowSlider: false,
      isArticleDetail: false,
    });

    const route = useRoute();

    const routeChange = (val: any): void => {
      const referrer: any = document.getElementById("referrer");
      state.isShowNav = true;
      state.isArticleDetail = val.path === "/article-detail";
      if (referrer) {
        referrer.setAttribute("content", "never");
      }
      const sliderRoutes = ["/project", "/skills"];
      state.isShowSlider = sliderRoutes.includes(val.path) && !isMobileOrPc();
    };

    onMounted(() => {
      routeChange(route);
    });

    return {
      state,
      routeChange,
    };
  },
});
</script>

<style lang="less">
@import url("./less/monokai_sublime.less");
@import url("./less/index.less");
@import url("./less/mobile.less");
#app {
  font-family: "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: left;
  color: #2c3e50;
  padding-top: 61px;
}

.page-fade-enter-active,
.page-fade-leave-active {
  transition: opacity 0.42s ease, transform 0.42s cubic-bezier(0.22, 1, 0.36, 1);
}

.page-fade-enter-from,
.page-fade-leave-to {
  opacity: 0;
  transform: translateY(16px);
}

img {
  vertical-align: bottom;
}
</style>
