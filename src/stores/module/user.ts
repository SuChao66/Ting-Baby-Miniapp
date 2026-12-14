import Taro from "@tarojs/taro";
import { create } from "zustand";
// 导入接口
import {
  getMeApi,
  logoutApi,
  passwordLoginApi,
  wxLoginApi,
  setPasswordApi,
  changePasswordApi,
  updateProfileApi,
} from "@/api/module/user";
// 导入常量
import { TOKEN_KEY, USER_KEY, PASSWORD_REGEX } from "@/enums";
// 导入类型
import type { UserState } from "@/stores/types";
import type {
  PasswordLoginParams,
  SetPasswordParams,
  ChangePasswordParams,
  LoginResult,
  UpdateProfileParams,
} from "@/types/user";
// 导入工具函数
import { encrypt } from "@/utils";

// 统一轻提示
const toast = (title: string) => {
  Taro.showToast({ title, icon: "none" });
};

// 密码校验：非空 → 强度 → 两次一致
const checkNewPassword = (
  password: string,
  confirmPassword: string,
): boolean => {
  if (!password) {
    toast("请输入密码");
    return false;
  }
  if (!confirmPassword) {
    toast("请输入确认密码");
    return false;
  }
  if (!PASSWORD_REGEX.test(password)) {
    toast("密码至少6位，需包含大小写字母、数字和特殊字符");
    return false;
  }
  if (password !== confirmPassword) {
    toast("两次输入的密码不一致");
    return false;
  }
  return true;
};

// 统一更新Token，user和userInfo
const updateTokenAndUserInfo = (result: LoginResult) => {
  Taro.setStorageSync(TOKEN_KEY, result?.token);
  Taro.setStorageSync(USER_KEY, result?.user);
};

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
    await get().getMe();
  },

  /**
   * 获取用户信息
   */
  getMe: async () => {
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
      updateTokenAndUserInfo(result);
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

  /**
   * 用户名密码登录
   */
  passwordLogin: async (params: PasswordLoginParams) => {
    if (!params.username) {
      toast("请输入用户名");
      return false;
    }
    if (!params.password) {
      toast("请输入密码");
      return false;
    }
    try {
      const { username, password } = params;
      const result = await passwordLoginApi({
        username,
        password: encrypt(password),
      });
      updateTokenAndUserInfo(result);
      set({ token: result?.token, userInfo: result?.user });
      return true;
    } catch {
      return false;
    }
  },

  /**
   * 设置密码
   */
  setPassword: async (params: SetPasswordParams) => {
    if (!params.username) {
      toast("请输入用户名");
      return false;
    }
    if (!checkNewPassword(params?.password, params?.confirmPassword)) {
      return false;
    }
    try {
      const { username, password, confirmPassword } = params;
      await setPasswordApi({
        username,
        password: encrypt(password),
        confirmPassword: encrypt(confirmPassword),
      });
      Taro.showToast({ title: "设置成功", icon: "success" });

      // 重新获取用户信息
      await get().getMe();
      return true;
    } catch {
      return false;
    }
  },

  /**
   * 修改密码
   */
  changePassword: async (params: ChangePasswordParams) => {
    if (!params.oldPassword) {
      toast("请输入原密码");
      return false;
    }
    if (!checkNewPassword(params?.newPassword, params?.confirmPassword)) {
      return false;
    }
    try {
      const { oldPassword, newPassword, confirmPassword } = params;
      const result = await changePasswordApi({
        oldPassword: encrypt(oldPassword),
        newPassword: encrypt(newPassword),
        confirmPassword: encrypt(confirmPassword),
      });
      // 关键：passwordVersion+1 让旧 token 立刻全端作废，
      // 必须用返回的新 token 覆盖手里的，否则下一个请求就 401 了
      updateTokenAndUserInfo(result);
      set({ token: result?.token, userInfo: result?.user });
      Taro.showToast({ title: "修改成功", icon: "success" });

      return true;
    } catch {
      return false;
    }
  },

  /**
   * 更新用户信息
   */
  updateProfile: async (params: UpdateProfileParams) => {
    // 昵称校验：trim 后必填、最长 20 字（与后端合同一致）
    const nickname = params.nickname.trim();
    if (!nickname) {
      toast("请输入昵称");
      return false;
    }
    if (nickname.length > 20) {
      toast("昵称最多20个字");
      return false;
    }
    try {
      const user = await updateProfileApi({
        ...params,
        nickname,
      });
      set({ userInfo: user });
      Taro.setStorageSync(USER_KEY, user);
      Taro.showToast({ title: "保存成功", icon: "success" });
      return true;
    } catch {
      return false;
    }
  },
}));
