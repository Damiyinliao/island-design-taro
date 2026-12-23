# 公共组件迁移

## 本地联调

`coffee-taro` 通过 `link:../../island-design-taro` 引用本库。新环境需保留两个仓库的相对位置。首次运行或修改组件源码后，先构建组件库，再启动或构建小程序。在 ISLAND 目录执行以下命令。

```powershell
pnpm --dir island-design-taro install
pnpm --dir island-design-taro run typecheck
pnpm --dir island-design-taro test
pnpm --dir coffee/coffee-taro install
pnpm --dir coffee/coffee-taro run build:weapp
```

`test` 会先构建，再检查每个组件的包入口、类型文件、样式路径、按需解析和 Vue 注册。该测试在 Node 中隔离了 Taro 运行时。地图定位、支付、动画和原生导航仍需在小程序环境中验证。

咖啡项目的 Webpack 配置使用 `IslandDesignTaroResolver({ importStyle: false })`，并在 `src/app.ts` 引入一次 `island-design-taro/style.css`。组件 JS 按需加载，样式共用一份。新增组件时同步维护 [组件目录](./src/catalog.ts) 和 [导出入口](./src/components/index.ts)。

## 组件来源

按各项目 `src/components` 下的一级目录计数。6 个来源共 81 个目录，合并同类实现后为 33 个组件，包含库中原有的 4 个。未纳入 crew-resume-h5 和 NutUI。

| 来源 | 目录数 | 主要用途 |
| --- | ---: | --- |
| coffee/coffee-taro | 13 | 咖啡页面、弹窗、地图、充值 |
| coffee/coffee-ordering | 15 | 对照 uni-app 交互、底部导航和地图 |
| consular-protection | 7 | 导航、文本、图片、返回顶部 |
| island-workbench | 11 | 按钮、图标、动画、加载和页面容器 |
| mini-program-1.0 | 29 | 商品、滚动、瀑布流和骨架屏 |
| cultural-creatives | 6 | 规格、图标、图片占位和页面布局 |

## 名称对照

模板中可以使用 PascalCase 或短横线形式，如 `IslandNavbar` 和 `island-navbar`。下表按用途对应。项目专属资源、接口和状态由调用方传入，其他项目接入时请核对属性和事件。

| 原组件名 | 组件库导出 |
| --- | --- |
| ocean-navbar、consul-navbar、taro-navbar、cultural-navbar、island-navbar | IslandNavbar |
| ocean-image、consul-image、taro-image、island-image | IslandImage |
| ocean-text、consul-text、taro-text、island-text | IslandText |
| ocean-page、general-page、island-page | IslandPage |
| ocean-modal、modal、island-modal | IslandModal |
| ocean-scroll、island-scroll | IslandScroll |
| ocean-tab、taro-tab | IslandTab |
| animate-modal、address-popup | IslandAnimateModal、IslandAddressPopup |
| bottom-close、close-icon-button | IslandBottomClose、IslandCloseIconButton |
| island-map、map-display | IslandMap |
| recharge-panel、coffee-tabbar | IslandRechargePanel、IslandTabbar |
| back-top、island-footer、island-button | IslandBackTop、IslandFooter、IslandButton |
| island-icon、svg-icon、weapp-svg | IslandIcon |
| image-placeholder、taro-empty | IslandImagePlaceholder、IslandEmpty |
| island-lottie、island-page-loading | IslandLottie、IslandPageLoading |
| scroll-col、scroll-row | IslandScrollCol、IslandScrollRow |
| island-cart、island-stepper | IslandCart、IslandStepper |
| price-box、product-box | IslandPriceBox、IslandProductBox |
| taro-sku、goods-spec-popup | IslandSku |
| skeleton-card、stagger-enter | IslandSkeletonCard、IslandStaggerEnter |
| waterfall-layout、waterfall-item | IslandWaterfallLayout、IslandWaterfallItem |

## 接入要点

- `IslandNavbar` 用 `@back` 监听返回。自定义返回逻辑通过 `backFunc` 传入。咖啡项目的首页为 `/pages/home/index`，使用 `show-home-icon` 和 `home-url` 指定。在页面栈只有一页时显示首页按钮。
- `IslandPage` 接收 `nav-title`、`home-url` 和 `background-image`。`IslandTab` 通过 `v-model:tab` 绑定选中项 ID，`tab-list` 每项包含 `id` 和 `name`。
- `IslandScroll` 由页面维护 `loading`，监听 `@refresh` 和 `@load`。可传 `data-len` 与 `data-total` 或使用 `load-done` 表示分页结束。
- `IslandIcon` 接收 `src` 或 `name` 与 `icons` 字典。`IslandLottie` 绘制内置岛标动画。`IslandMap` 可通过 `marker-icon` 覆盖默认标记图片。
- `IslandSku` 接收扁平的 `options` 数组，每项包含 `id`、`name` 和可选的 `stock`、`disabled`。用 `v-model:visible` 控制弹层，`@confirm` 返回选项和数量。多维组合、实时库存和下单由业务层处理。
- `IslandCart` 展示数量并触发 `open`。`IslandRechargePanel` 的 `v-model` 是方案下标。咖啡项目的 `recharge-panel` 保留接口、支付和用户状态。咖啡项目使用微信自定义 tabBar，保留原设计的独立阴影底座和无文字图标。
