import { http } from "@/api/http";
// 导入类型
import type { LoginResult, UserInfo } from "@/types/user";

/** 微信登录：wx.login 的 code 换 token + 用户信息（新用户后端自动建号） */
export function wxLoginApi(code: string): Promise<LoginResult> {
  return http.post<LoginResult>("/api/v1/auth/login", { code });
}

/** 退出登录 */
export function logoutApi(): Promise<void> {
  return http.post<void>("/api/v1/auth/logout");
}

/** 获取用户信息 */
export function getMeApi(): Promise<UserInfo> {
  return http.get<UserInfo>("/api/v1/user");
}
