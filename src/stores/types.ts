// 导入类型
import type {
  ChangePasswordParams,
  PasswordLoginParams,
  SetPasswordParams,
  UpdateProfileParams,
  UserInfo,
} from "@/types/user";

/** 用户模块的状态 */
export interface UserState {
  /** token */
  token: string | null;
  /** 用户信息 */
  userInfo: UserInfo | null;
  /** 冷启动入口：没卡静默办卡，有卡验卡 */
  bootstrap: () => Promise<void>;
  /** 微信静默登录，成功 true / 失败 false（给登录页按钮用） */
  wxLogin: () => Promise<boolean>;
  /** 退出登录：后端作废 token，本地无论如何清干净 */
  logout: () => Promise<void>;
  /** 获取用户信息 */
  getMe: () => Promise<void>;
  /** 账号密码登录 */
  passwordLogin: (params: PasswordLoginParams) => Promise<boolean>;
  /** 设置密码 */
  setPassword: (params: SetPasswordParams) => Promise<boolean>;
  /** 修改密码 */
  changePassword: (params: ChangePasswordParams) => Promise<boolean>;
  /** 更新个人资料（昵称/性别/生日 */
  updateProfile: (params: UpdateProfileParams) => Promise<boolean>;
}
