import Taro from "@tarojs/taro";
import { create } from "zustand";
// 导入接口
import { getMeApi, logoutApi, wxLoginApi } from "@/api/module/user";
// 导入常量
import { TOKEN_KEY, USER_KEY } from "@/enums";
// 导入类型
import type { UserState } from "@/stores/types";

export const useUserStore = create<UserState>()((set, get) => ({
  token: (Taro.getStorageSync(TOKEN_KEY) as string) || null,
  userInfo: (Taro.getStorageSync(USER_KEY) as any) || null,

  bootstrap: async () => {
    // 判断是否有token
    const token = get().token;
    if (!token) {
      // 没有token，静默登录
      await get().wxLogin();
      return;
    }
    // 如果token存在，需要获取用户信息
    try {
      const user = await getMeApi();
      set({ userInfo: user });
      Taro.setStorageSync(USER_KEY, user);
    } catch {
      // 静默失败即可
    }
  },

  /**
   * 微信登录
   * @returns
   */
  wxLogin: async () => {
    try {
      // 1.通过wx.login 获取code
      const { code } = await Taro.login();
      // 2.拿code登录
      const result = await wxLoginApi(code);
      // 3.拿到token和用户信息
      Taro.setStorageSync(TOKEN_KEY, result?.token);
      Taro.setStorageSync(USER_KEY, result?.user);
      set({ token: result?.token, userInfo: result?.user });
      // 4.提示
      if (result?.isNewUser) {
        Taro.showToast({
          title: "欢迎加入汀宝宝",
          icon: "none",
        });
      }
      return true;
    } catch {
      return false;
    }
  },

  /**
   * 退出登录
   */
  logout: async () => {
    try {
      await logoutApi();
    } catch {
      // 静默处理：登出失败的唯一影响是旧 token 多活一会儿
    }
    Taro.removeStorageSync(TOKEN_KEY);
    Taro.removeStorageSync(USER_KEY);
    set({ token: null, userInfo: null });
    // 跳转回登录页
    Taro.reLaunch({ url: "/pages/login/index" });
  },
}));
