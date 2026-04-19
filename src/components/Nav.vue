<template>
  <div>
    <div v-if="!state.isMobile" class="nav">
      <div class="nav-content">
        <div class="nav-inner">
          <router-link to="/home" class="brand-area">
            <span class="brand-mark"></span>
            <span class="brand-text">
              <strong>小蔡 Blog</strong>
              <em>Learning and Building</em>
            </span>
          </router-link>

          <el-menu
            :router="true"
            :default-active="state.activeIndex"
            active-text-color="var(--primary-strong)"
            class="el-menu-demo"
            mode="horizontal"
            @select="handleSelect"
          >
            <el-menu-item
              v-for="item in state.list"
              :key="item.index"
              :route="item.path"
              :index="item.index"
            >
              {{ item.name }}
            </el-menu-item>
          </el-menu>
        </div>
      </div>
    </div>

    <div v-else class="nav">
      <div class="nav-mobile">
        <div class="title">{{ state.title }}</div>
        <div class="menu" @click="handleMenu"><i class="el-icon-menu"></i></div>
      </div>

      <div
        v-if="state.isShow"
        class="nav-mobile-content"
        :class="{ 'enter-slideUp': state.enterSlideUp, 'leave-slideDown': state.leaveSlideDown }"
      >
        <div class="list">
          <div v-for="item in state.list" :key="item.index" class="item" @click="handleClickMenu">
            <router-link :to="item.path">{{ item.name }}</router-link>
          </div>
        </div>
      </div>
    </div>

    <div
      v-if="state.isShow"
      class="mask"
      :class="{ 'mask-fade-out': state.leaveSlideDown }"
      @click="handleHideMenu"
    ></div>
  </div>
</template>

<script lang="ts">
import { defineComponent, reactive } from "vue";
import { isMobileOrPc } from "../utils/utils";
import { NavListItem } from "../types/index";

export default defineComponent({
  name: "Nav",
  watch: {
    $route: {
      handler(val: any, oldVal: any) {
        this.routeChange(val, oldVal);
      },
      immediate: true,
    },
  },
  setup() {
    const state = reactive({
      title: "首页",
      list: [
        { index: "1", path: "/home", name: "首页" },
        { index: "2", path: "/articles", name: "知识库" },
        { index: "3", path: "/project", name: "项目展示" },
        { index: "4", path: "/resume", name: "个人介绍" },
      ] as Array<NavListItem>,
      activeIndex: "1",
      enterSlideUp: false,
      leaveSlideDown: false,
      isShow: false,
      isMobile: isMobileOrPc(),
    });

    const routeChange = (val: any): void => {
      for (let i = 0; i < state.list.length; i++) {
        const item = state.list[i];
        if (item.path === val.path) {
          state.activeIndex = String(i + 1);
          state.title = item.name;
          break;
        }
      }
    };

    const handleSelect = (val: string): void => {
      state.activeIndex = val;
    };

    const handleClickMenu = (): void => {
      state.isShow = false;
    };

    const handleMenu = (): void => {
      state.isShow = true;
      state.enterSlideUp = true;
    };

    const handleHideMenu = (): void => {
      state.enterSlideUp = false;
      state.leaveSlideDown = true;
      setTimeout(() => {
        state.leaveSlideDown = false;
        state.isShow = false;
      }, 300);
    };

    return {
      state,
      routeChange,
      handleSelect,
      handleMenu,
      handleClickMenu,
      handleHideMenu,
    };
  },
});
</script>

<style scoped lang="less">
.nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: rgba(255, 252, 247, 0.78);
  border-bottom: 1px solid var(--line-soft);
  backdrop-filter: blur(18px);
}

.nav-content {
  width: 1260px;
  margin: 0 auto;
  padding: 0 12px;
}

.nav-inner {
  display: grid;
  grid-template-columns: 220px 1fr;
  align-items: center;
  gap: 24px;
  min-height: 72px;
}

.brand-area {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: var(--text-main);
}

.brand-mark {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--primary) 0%, #9fd4ea 100%);
  box-shadow: 0 0 0 10px rgba(168, 217, 239, 0.18);
}

.brand-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.brand-text strong {
  font-size: 18px;
  color: var(--text-main);
}

.brand-text em {
  font-style: normal;
  font-size: 12px;
  color: var(--text-soft);
}

:deep(.el-menu.el-menu--horizontal) {
  border-bottom: none;
  background: transparent;
  justify-content: center;
}

:deep(.el-menu--horizontal > .el-menu-item) {
  height: 72px;
  line-height: 72px;
  color: var(--text-muted);
  background: transparent !important;
}

:deep(.el-menu--horizontal > .el-menu-item.is-active) {
  border-bottom: 2px solid var(--primary);
  color: var(--primary-strong) !important;
}

.nav-mobile {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: rgba(255, 252, 247, 0.9);
}

.title {
  font-size: 16px;
  font-weight: 700;
  color: var(--text-main);
}

.menu {
  font-size: 22px;
  color: var(--text-main);
}

.nav-mobile-content {
  position: fixed;
  left: 0;
  right: 0;
  top: 61px;
  background: var(--surface-card);
  z-index: 1001;
  padding: 12px 16px 18px;
  border-bottom: 1px solid var(--line-soft);
}

.item {
  padding: 12px 0;
  border-bottom: 1px solid var(--line-soft);
}

.item a {
  color: var(--text-main);
}

.mask {
  position: fixed;
  inset: 0;
  background: rgba(21, 29, 37, 0.28);
  z-index: 999;
}

.enter-slideUp {
  animation: slideUp 0.3s ease;
}

.leave-slideDown {
  animation: slideDown 0.3s ease;
}

@keyframes slideUp {
  from {
    transform: translateY(-10px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

@keyframes slideDown {
  from {
    transform: translateY(0);
    opacity: 1;
  }
  to {
    transform: translateY(-10px);
    opacity: 0;
  }
}

@media screen and (max-width: 1260px) {
  .nav-content {
    width: 100%;
  }
}
</style>
