/**
 * 页面注册表（对应 H5 router/index.ts 路由表）
 * 注意：不 import @tarojs/taro（defineAppConfig）——Taro CLI 用 esbuild 解析本文件时
 * 会连带打包 @tarojs/runtime，其顶层常量（ENABLE_INNER_HTML 等）在 CLI 阶段未注入，
 * 直接 ReferenceError（Taro 4.3.2 已知坑），纯对象导出即可。
 *
 * 主应用入口两页：home/mine（对应 H5 布局）
 * 登录页：login
 * 注意：tabBar 页面之间跳转必须用 Taro.switchTab，navigateTo 无法打开 tabBar 页。
 */
export default {
  pages: [
    "pages/login/index",
    "pages/home/index",
    "pages/mine/index",
    "pages/mine/modules/password/index",
    "pages/mine/modules/userManager/index",
    "pages/mine/modules/babyManager/index",
    "pages/ai/index",
  ],
  entryPagePath: "pages/home/index",
  tabBar: {
    color: "#999999",
    // 品牌主色，与色板 src/styles/variables.scss 的 $brand 一致（纯对象文件吃不到 scss 变量）
    selectedColor: "#8070F4",
    backgroundColor: "#ffffff",
    borderStyle: "black",
    list: [
      {
        pagePath: "pages/home/index",
        text: "成长记录",
        iconPath: "assets/images/tabbar/home.png",
        selectedIconPath: "assets/images/tabbar/home-active.png",
      },
      {
        pagePath: "pages/mine/index",
        text: "我的",
        iconPath: "assets/images/tabbar/mine.png",
        selectedIconPath: "assets/images/tabbar/mine-active.png",
      },
    ],
  },
  window: {
    // 导航栏/下拉背板对齐全局页面底色 $bg-page=#f1ebff（纯对象文件吃不到 scss 变量）
    backgroundColor: "#f1ebff",
    backgroundTextStyle: "light",
    backgroundColorTop: "#f1ebff",
    navigationBarBackgroundColor: "#f1ebff",
    navigationBarTitleText: "汀宝宝记忆",
    navigationBarTextStyle: "black", // 标题颜色：white / black
  },
};
