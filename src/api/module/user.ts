import { http } from "@/api/http";
// 导入类型
import type {
  LoginResult,
  UserInfo,
  PasswordLoginParams,
  SetPasswordParams,
  ChangePasswordParams,
  UpdateProfileParams,
} from "@/types/user";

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

/** 账号密码登录：白名单接口，无需携带token */
export function passwordLoginApi(
  params: PasswordLoginParams,
): Promise<LoginResult> {
  return http.post("/api/v1/user/login", params);
}

/** 首次设置用户名和密码：密码需要经过CryptoJS.AES加密 */
export function setPasswordApi(params: SetPasswordParams): Promise<void> {
  return http.post<void>("/api/v1/user/set-password", params);
}

/** 修改密码:成功返回新 token + 用户信息，调用方必须拿它换掉旧 token */
export function changePasswordApi(
  params: ChangePasswordParams,
): Promise<LoginResult> {
  return http.post<LoginResult>("/api/v1/user/change-password", params);
}

/** 更新用户信息 */
export function updateProfileApi(
  params: UpdateProfileParams,
): Promise<UserInfo> {
  return http.put<UserInfo>("/api/v1/user/profile", params);
}
