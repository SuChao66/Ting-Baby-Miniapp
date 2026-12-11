import Taro from "@tarojs/taro";
import { useState } from "react";
// 导入组件
import { View, Text, Button, Input } from "@tarojs/components";
// 导入store
import { useUserStore } from "@/stores";
// 导入样式
import "./index.scss";
// 导入组件（SVG 图标组件 + 注册表统一走 @/components 聚合出口）
import { SvgIcon, footprintSvg } from "@/components";

export default function Login() {
  const wxLogin = useUserStore((state) => state.wxLogin);
  const passwordLogin = useUserStore((state) => state.passwordLogin);
  // 定义登录状态
  const [loading, setLoading] = useState(false);
  // 是否展开账号密码登录表单
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  // 表单值
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // 微信登录
  const handleLogin = async () => {
    setLoading(true);
    const ok = await wxLogin();
    setLoading(false);
    // 成功进入首页
    if (ok) {
      Taro.switchTab({ url: "/pages/home/index" });
    }
  };

  // 账号密码登录（白名单接口，退出状态下也能用）
  const handlePasswordLogin = async () => {
    setLoading(true);
    const ok = await passwordLogin({ username, password });
    setLoading(false);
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
        {!showPasswordForm && (
          <Button
            className="btn"
            loading={loading}
            disabled={loading}
            onClick={handleLogin}
          >
            微信一键登录
          </Button>
        )}

        {/* 账号密码登录表单 */}
        {showPasswordForm && (
          <View className="password-form">
            <Input
              className="input"
              placeholder="用户名"
              maxlength={50}
              value={username}
              onInput={(e) => setUsername(e.detail.value)}
            />
            <Input
              className="input"
              password
              placeholder="密码"
              value={password}
              onInput={(e) => setPassword(e.detail.value)}
            />
            <Button
              className="btn btn-plain"
              loading={loading}
              disabled={loading}
              onClick={handlePasswordLogin}
            >
              登 录
            </Button>
          </View>
        )}

        {/* 折叠入口：默认只露一行小字 */}
        <Text
          className="toggle"
          onClick={() => setShowPasswordForm(!showPasswordForm)}
        >
          {showPasswordForm ? "微信一键登录" : "账号密码登录"}
        </Text>
      </View>
    </View>
  );
}
