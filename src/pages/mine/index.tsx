import Taro, { useDidShow } from "@tarojs/taro";
import { View, Text, Image, Button } from "@tarojs/components";
// 导入组件与图标（SvgIcon 管线：实心图形 + color 注入）
import { SvgIcon, userSvg, babySvg, lockSvg, logoutSvg } from "@/components";
// 导入store
import { useUserStore } from "@/stores";
import "./index.scss";

export default function Mine() {
  // 获取用户信息
  const userInfo = useUserStore((state) => state.userInfo);
  const getMe = useUserStore((state) => state.getMe);
  const logout = useUserStore((state) => state.logout);

  // 页面显示/切入前台时触发。等同于 componentDidShow 页面生命周期钩子
  useDidShow(() => {
    if (!userInfo) {
      getMe();
    }
  });

  // 跳转至密码管理页面
  const goPassword = () => {
    Taro.navigateTo({ url: "/pages/mine/modules/password/index" });
  };

  // 跳转至用户管理页面
  const goUserManager = () => {
    Taro.navigateTo({ url: "/pages/mine/modules/userManager/index" });
  };

  // 跳转至用户管理页面
  const goBabyManager = () => {
    Taro.navigateTo({ url: "/pages/mine/modules/babyManager/index" });
  };

  // 退出登录 (二次确认)
  const handleLogout = () => {
    Taro.showModal({
      title: "退出登录",
      content: "退出后需要重新登录才能继续使用",
      confirmColor: "#8070F4", // 品牌主色，与色板 $brand 一致
      success: (res) => {
        if (res.confirm) {
          logout();
        }
      },
    });
  };

  // 菜单项（图标色值写死 #8070F4，与色板 $brand 一致——TSX 吃不到 scss 变量）
  const menuItems = [
    {
      icon: userSvg,
      title: "我的信息",
      onClick: goUserManager,
    },
    {
      icon: babySvg,
      title: "宝宝管理",
      onClick: goBabyManager,
    },
    {
      icon: lockSvg,
      title: userInfo?.hasPassword ? "修改密码" : "设置用户名和密码",
      onClick: goPassword,
    },
  ];

  return (
    <View className="page">
      {/* 用户信息卡：浅紫渐变横排（头像白圈 + 昵称 + 加入时间） */}
      <View className="user-card">
        {userInfo?.avatarUrl ? (
          <Image className="avatar" src={userInfo.avatarUrl} />
        ) : (
          <View className="avatar avatar-placeholder">
            <Text className="avatar-text">
              {(userInfo?.nickname || "微")[0]}
            </Text>
          </View>
        )}
        <View className="user-info">
          <Text className="nickname">{userInfo?.nickname || "微信用户"}</Text>
          <Text className="since">
            {userInfo?.createdAt
              ? `${userInfo.createdAt.slice(0, 10)} 加入`
              : ""}
          </Text>
        </View>
      </View>

      {/* 菜单卡：图标 tile + 标题 + 箭头 */}
      <View className="menus">
        {menuItems.map((item) => (
          <View key={item.title} className="menu-card" onClick={item.onClick}>
            <View className="icon-tile">
              <SvgIcon svg={item.icon} color="#8070F4" className="tile-icon" />
            </View>
            <Text className="cell-title">{item.title}</Text>
            <Text className="arrow">›</Text>
          </View>
        ))}
      </View>

      {/* 退出登录 */}
      <Button className="logout-btn" onClick={handleLogout}>
        <View className="logout-inner">
          <SvgIcon svg={logoutSvg} color="#FF4D6D" className="logout-icon" />
          <Text className="logout-text">退出登录</Text>
        </View>
      </Button>
    </View>
  );
}
