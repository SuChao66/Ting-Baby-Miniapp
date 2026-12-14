import { useState } from "react";
// 导入组件
import { Button, Image, Input, Picker, Text, View } from "@tarojs/components";
// 导入 Taro
import Taro from "@tarojs/taro";
// 导入样式
import "./index.scss";
// 导入工具函数
import { today } from "@/utils";
// 导入store
import { useUserStore } from "@/stores";

export default function UserManager() {
  const userInfo = useUserStore((state) => state.userInfo);
  const updateProfile = useUserStore((state) => state.updateProfile);

  // 定义变量
  const [avatarUrl, setAvatarUrl] = useState(userInfo?.avatarUrl || "");
  const [nickname, setNickname] = useState(userInfo?.nickname || "");
  const [gender, setGender] = useState<number | null>(userInfo?.gender ?? null); // 性别：0 女 1 男，null = 没选
  const [birthday, setBirthday] = useState(userInfo?.birthday || "");
  // 是否正在保存中
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (saving) return;
    setSaving(true);
    const ok = await updateProfile({
      nickname,
      avatarUrl,
      gender,
      birthday: birthday || null,
    });
    setSaving(false);
    if (ok) {
      Taro.navigateBack();
    }
  };

  return (
    <View className="page">
      <View className="card">
        {/* 头像：整块可点，openType=chooseAvatar 是合规拿头像的唯一入口，回调里拿临时路径 */}
        <Button
          className="avatar-btn"
          openType="chooseAvatar"
          onChooseAvatar={(e) => setAvatarUrl(e.detail.avatarUrl)}
        >
          <View className="avatar-wrap">
            {avatarUrl ? (
              <Image className="avatar" src={avatarUrl} mode="aspectFill" />
            ) : (
              <View className="avatar avatar-placeholder">
                <Text className="avatar-placeholder-text">
                  {(nickname || "微")[0]}
                </Text>
              </View>
            )}
            <Text className="avatar-tip">点击更换头像</Text>
          </View>
        </Button>

        {/* 昵称：onInput 实时同步；onBlur 兜底（type=nickname 快捷填入有时不触发 onInput） */}
        <View className="field">
          <Text className="label">昵称</Text>
          <Input
            className="input"
            type="nickname"
            placeholder="请输入昵称"
            maxlength={20}
            value={nickname}
            onInput={(e) => setNickname(e.detail.value)}
            onBlur={(e) => setNickname(e.detail.value)}
          />
        </View>

        {/* 性别：getUserProfile 已废，只能用户自己选；后端约定 0 女 1 男 */}
        <View className="field">
          <Text className="label">性别</Text>
          <View className="chips">
            <View
              className={`chip ${gender === 1 ? "chip-active" : ""}`}
              onClick={() => setGender(1)}
            >
              <Text className="chip-text">男</Text>
            </View>
            <View
              className={`chip ${gender === 0 ? "chip-active" : ""}`}
              onClick={() => setGender(0)}
            >
              <Text className="chip-text">女</Text>
            </View>
          </View>
        </View>

        {/* 生日：date 选择器最晚选到今天；Picker 本体隐形，包一层假输入框样式 */}
        <View className="field">
          <Text className="label">生日</Text>
          <Picker
            mode="date"
            value={birthday || today()}
            end={today()}
            onChange={(e) => setBirthday(e.detail.value)}
          >
            <View className="picker">
              <Text
                className={birthday ? "picker-value" : "picker-placeholder"}
              >
                {birthday || "请选择生日"}
              </Text>
              <Text className="arrow">›</Text>
            </View>
          </Picker>
        </View>

        {/* 保存 */}
        <Button className="btn" onClick={handleSave}>
          保 存
        </Button>
      </View>
    </View>
  );
}
