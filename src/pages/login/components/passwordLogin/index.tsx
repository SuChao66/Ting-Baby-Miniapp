import { useState } from "react";
// 导入组件
import Taro from "@tarojs/taro";
import { View, Input, Button } from "@tarojs/components";
// 导入store
import { useUserStore } from "@/stores";
// 导入样式
import "./index.scss";

export default function PasswordLogin() {
  const passwordLogin = useUserStore((state) => state.passwordLogin);

  // 表单值
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  // 定义登录状态
  const [loading, setLoading] = useState(false);

  // 用户密码登录
  const handlePasswordLogin = async () => {
    setLoading(true);
    const ok = await passwordLogin({ username, password });
    setLoading(false);
    if (ok) {
      Taro.switchTab({ url: "/pages/home/index" });
    }
  };

  return (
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
  );
}
