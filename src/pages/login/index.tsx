import Taro from "@tarojs/taro";
import { useState } from "react";
// 导入组件
import { View, Text, Button } from "@tarojs/components";
// 导入store
import { useUserStore } from "@/stores";
// 导入样式
import "./index.scss";
// 导入组件（SVG 图标组件 + 注册表统一走 @/components 聚合出口）
import { SvgIcon, footprintSvg } from "@/components";

export default function Login() {
  const wxLogin = useUserStore((state) => state.wxLogin);
  // 定义登录状态
  const [loading, setLoading] = useState(false);

  // 登录
  const handleLogin = async () => {
    setLoading(true);
    const ok = await wxLogin();
    setLoading(false);
    // 成功进入首页
    if (ok) {
      Taro.switchTab({ url: "/pages/home/index" });
    }
  };

  return (
    <View className="page">
      <View className="card">
        <View className="logo">
          <SvgIcon svg={footprintSvg} className="logo-foot" color="#ffffff" />
        </View>
        <Text className="title">汀宝宝记忆</Text>
        <Text className="desc">记录宝宝的每一个成长瞬间</Text>
        <Button
          className="btn"
          loading={loading}
          disabled={loading}
          onClick={handleLogin}
        >
          微信一键登录
        </Button>
      </View>
    </View>
  );
}
