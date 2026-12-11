import type { PropsWithChildren } from "react";
import { useLaunch } from "@tarojs/taro";
// 导入样式
import "./app.scss";
// 导入store
import { useUserStore } from "@/stores";

function App({ children }: PropsWithChildren) {
  useLaunch(() => {
    // 冷启动第一件事：把登录态支起来
    useUserStore.getState().bootstrap();
    console.log("App launched.");
  });

  // children 即当前页面，由 Taro 页面栈驱动渲染
  return children;
}

export default App;
