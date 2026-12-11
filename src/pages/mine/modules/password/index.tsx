import { useState } from "react";
// 导入组件
import { Button, Input, Text, View } from "@tarojs/components";
// 导入store
import { useUserStore } from "@/stores";
import Taro, { useDidShow } from "@tarojs/taro";
import "./index.scss";

export default function Password() {
  // 是否设置过密码 → 决定本页是「设置」形态还是「修改」形态
  const hasPassword = useUserStore((s) => s.userInfo?.hasPassword ?? false);
  const setPassword = useUserStore((s) => s.setPassword);
  const changePassword = useUserStore((s) => s.changePassword);
  const getMe = useUserStore((s) => s.getMe);

  // 表单值
  const [username, setUsername] = useState("");
  const [oldPassword, setOldPassword] = useState("");
  const [password, setPasswordValue] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // 每次进页面都拉一次档案，保证 hasPassword 是最新的
  useDidShow(() => {
    getMe();
  });

  // 提交
  const handleSubmit = async () => {
    if (loading) {
      return;
    }
    setLoading(true);
    const ok = hasPassword
      ? await changePassword({
          oldPassword,
          newPassword: password,
          confirmPassword,
        })
      : await setPassword({ username, password, confirmPassword });
    setLoading(false);
    if (ok) {
      Taro.navigateBack(); // 返回
    }
  };

  return (
    <View className="page">
      <View className="card">
        <Text className="title">
          {hasPassword ? "修改密码" : "设置用户名和密码"}
        </Text>

        {!hasPassword && (
          <View className="field">
            <Text className="label">用户名</Text>
            <Input
              className="input"
              placeholder="用于账号密码登录，最长50字符"
              maxlength={50}
              value={username}
              onInput={(e) => setUsername(e.detail.value)}
            />
          </View>
        )}

        {hasPassword && (
          <View className="field">
            <Text className="label">原密码</Text>
            <Input
              className="input"
              password
              placeholder="请输入原密码"
              value={oldPassword}
              onInput={(e) => setOldPassword(e.detail.value)}
            />
          </View>
        )}

        <View className="field">
          <Text className="label">{hasPassword ? "新密码" : "密码"}</Text>
          <Input
            className="input"
            password
            placeholder="至少6位，含大小写字母、数字和特殊字符"
            value={password}
            onInput={(e) => setPasswordValue(e.detail.value)}
          />
        </View>

        <View className="field">
          <Text className="label">确认密码</Text>
          <Input
            className="input"
            password
            placeholder="请再次输入密码"
            value={confirmPassword}
            onInput={(e) => setConfirmPassword(e.detail.value)}
          />
        </View>

        <Button
          className="btn"
          loading={loading}
          disabled={loading}
          onClick={handleSubmit}
        >
          {hasPassword ? "修改密码" : "设 置"}
        </Button>
      </View>
    </View>
  );
}
