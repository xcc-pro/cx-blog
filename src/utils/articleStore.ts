import { ArticleDetailData, ArticleListItem } from "../types/index";

export interface ArticleCommentItem {
  id: string;
  author: string;
  content: string;
  create_time: string;
}

export interface ArticleStoreItem extends ArticleDetailData {
  img_url: string;
  comments: ArticleCommentItem[];
}

const covers = [
  new URL("../assets/noo.jpg", import.meta.url).href,
  new URL("../assets/bg.jpg", import.meta.url).href,
  new URL("../assets/logo.png", import.meta.url).href,
  new URL("../assets/userPhoto.jpg", import.meta.url).href,
  new URL("../assets/userLogo.jpeg", import.meta.url).href,
];

const defaultArticles: ArticleStoreItem[] = [
  {
    _id: "a1",
    title: "Vue 3 组件通信怎么做得更稳：从 props 到组合式状态抽离",
    desc: "围绕中后台和内容站常见场景，梳理 props、emit、provide/inject 与组合式函数的职责边界，让组件通信不再越写越乱。",
    img_url: covers[0],
    author: "蔡丽婷",
    create_time: "2026-04-18",
    tags: ["Vue 3", "组件通信", "Composition API"],
    meta: { views: 1320, likes: 96, comments: 2 },
    comments: [
      { id: "c1", author: "访客A", content: "关于 provide/inject 的边界总结得很清楚。", create_time: "2026-04-18 10:20" },
      { id: "c2", author: "访客B", content: "组合式状态抽离这部分很适合真实业务。", create_time: "2026-04-18 14:06" },
    ],
    content: `# 为什么组件通信会越来越复杂

当页面从展示型组件演变成业务模块时，组件之间的依赖关系会快速增长。如果没有提前约束通信方式，后期就很容易出现“谁改了数据、为什么联动”都说不清的问题。

## 先区分三种通信范围

- 父子之间：优先使用 \`props + emit\`
- 跨层级但局部：可以使用 \`provide / inject\`
- 可复用的业务状态：抽成组合式函数或状态模块

## props 和 emit 仍然是默认选择

很多复杂场景并不是 props 不够用，而是我们把太多逻辑提前塞进了子组件。一个稳定的子组件应该只接收必要输入，并把交互结果抛给外层。

## 什么场景适合 provide / inject

表单容器、主题配置、布局上下文这类“同一棵子树共享但不需要到处透传”的场景，很适合使用 provide / inject。

## 组合式函数适合解决什么问题

当多个页面都存在相似的筛选、分页、请求管理逻辑时，抽成 \`useTableList\`、\`useSearchForm\` 一类组合式函数会更稳。

## 落地建议

先把页面中的状态按“输入、派生、提交、展示”四类拆开，再决定它应该放在组件内部、父层还是组合式函数里。这样通信结构会清晰很多。`,
  },
  {
    _id: "a2",
    title: "前端工程化实践：中小团队也值得做的目录分层与模块治理",
    desc: "不是只有大团队才需要工程化。文章从目录分层、通用 hooks、接口管理和类型收口几个角度，聊聊可持续维护的项目结构。",
    img_url: covers[1],
    author: "蔡丽婷",
    create_time: "2026-04-17",
    tags: ["工程化", "项目结构", "TypeScript"],
    meta: { views: 1188, likes: 81, comments: 1 },
    comments: [
      { id: "c3", author: "访客C", content: "目录分层部分很适合刚起步的 Vue 项目。", create_time: "2026-04-17 21:35" },
    ],
    content: `# 工程化不是“上很多工具”

工程化更重要的是让团队知道代码应该放在哪里、状态应该如何流动、接口如何被统一处理。

## 目录分层的核心目标

- 页面目录只保留页面自身逻辑
- 可复用交互放入组件目录
- 请求逻辑集中在接口层
- 类型定义尽量靠近业务模块

## 通用 hooks 为什么好用

搜索、分页、弹窗开关、表单初始化这些逻辑天然适合抽成 hooks。这样页面会更薄，需求改动时也更容易定位。

## 类型收口的重要性

如果接口类型四散在页面里，后面联调时会很难统一修改。建议把接口返回结构与核心 DTO 放在一起管理。

## 中小团队也能做的最小实践

不用一次性把所有东西都重构掉，可以先从一个高频业务页面开始抽离通用逻辑，逐步沉淀目录规范和模板。`,
  },
  {
    _id: "a3",
    title: "前端性能优化不只看 Lighthouse：从体验角度拆解首屏与交互卡顿",
    desc: "把性能问题拆成首屏加载、列表滚动、表单交互和图片资源四部分，讨论更贴近真实用户体验的优化方法。",
    img_url: covers[2],
    author: "蔡丽婷",
    create_time: "2026-04-16",
    tags: ["性能优化", "首屏加载", "用户体验"],
    meta: { views: 1046, likes: 74, comments: 0 },
    comments: [],
    content: `# 为什么“跑分不错”不等于体验就好

很多页面的问题并不出现在实验室测试里，而是出现在真实用户的弱网、长列表滚动和频繁切换筛选条件的过程中。

## 先找最有体感的问题

- 首页打开白屏时间过长
- 列表滚动时掉帧
- 表单切换时卡顿
- 大图加载让页面跳动

## 首屏优化的几个重点

- 控制首屏依赖数量
- 延迟加载非关键模块
- 保持骨架与真实结构接近

## 长列表场景怎么优化

除了虚拟列表，还可以先检查是否有过多响应式计算、重复渲染和不必要的图片解码。

## 体验导向的结论

性能优化的目标不是“代码更漂亮”，而是让用户在等待、操作和切换过程中感受到顺滑。`,
  },
  {
    _id: "a4",
    title: "Element Plus 二次封装思路：让表单、表格和弹窗更贴近业务交付",
    desc: "结合后台管理系统里最常见的表格、搜索表单和抽屉弹窗，梳理一套更容易复用的二次封装思路。",
    img_url: covers[3],
    author: "蔡丽婷",
    create_time: "2026-04-15",
    tags: ["Element Plus", "组件封装", "后台管理"],
    meta: { views: 988, likes: 69, comments: 1 },
    comments: [
      { id: "c4", author: "访客D", content: "很喜欢把配置和行为拆开的做法。", create_time: "2026-04-15 18:42" },
    ],
    content: `# 为什么很多二次封装最后反而更难用

最常见的问题是把所有业务都想抽象到一个组件里，结果配置越来越重，反而没人愿意接着用。

## 哪些组件最值得先抽

- 列表页头部搜索区
- 通用表格容器
- 表单弹窗或抽屉

## 封装时要守住两个原则

1. 组件职责单一
2. 配置项数量可控

## 什么时候不要继续抽象

如果两个业务场景只是表面相似，但交互流程完全不同，就不应该硬合并。

## 一个更实用的方向

让组件承担“结构和默认行为”，把业务定制点通过插槽和少量配置交给页面层，这样封装会更轻。`,
  },
];

const storageKey = "ai-blog-articles";

export function getArticlesStore(): ArticleStoreItem[] {
  const cache = window.localStorage.getItem(storageKey);
  if (cache) {
    return JSON.parse(cache);
  }
  window.localStorage.setItem(storageKey, JSON.stringify(defaultArticles));
  return defaultArticles;
}

export function saveArticlesStore(list: ArticleStoreItem[]) {
  window.localStorage.setItem(storageKey, JSON.stringify(list));
}

export function getArticleList(): ArticleListItem[] {
  return getArticlesStore().map((item) => ({
    _id: item._id,
    title: item.title,
    desc: item.desc,
    img_url: item.img_url,
    create_time: item.create_time,
    meta: item.meta,
    tags: item.tags,
  }));
}

export function getArticleById(id: string) {
  return getArticlesStore().find((item) => item._id === id);
}

export function addArticle(data: { title: string; desc: string; content: string; tags: string[]; img_url: string; author: string }) {
  const list = getArticlesStore();
  const item: ArticleStoreItem = {
    _id: `a${Date.now()}`,
    title: data.title,
    desc: data.desc,
    content: data.content,
    img_url: data.img_url,
    author: data.author,
    create_time: new Date().toISOString().slice(0, 10),
    tags: data.tags,
    meta: { views: 0, likes: 0, comments: 0 },
    comments: [],
  };
  const next = [item, ...list];
  saveArticlesStore(next);
  return item;
}

export function likeArticle(id: string) {
  const list = getArticlesStore().map((item) =>
    item._id === id ? { ...item, meta: { ...item.meta, likes: item.meta.likes + 1 } } : item
  );
  saveArticlesStore(list);
  return list.find((item) => item._id === id);
}

export function addComment(id: string, author: string, content: string) {
  const list = getArticlesStore().map((item) => {
    if (item._id !== id) return item;
    const comments = [
      ...item.comments,
      { id: `c${Date.now()}`, author, content, create_time: new Date().toLocaleString() },
    ];
    return {
      ...item,
      comments,
      meta: { ...item.meta, comments: comments.length },
    };
  });
  saveArticlesStore(list);
  return list.find((item) => item._id === id);
}
