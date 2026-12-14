/** 用户信息（对齐后端的 UserInfoResponse） */
export interface UserInfo {
  /** 用户 id —— 19 位雪花号，后端已转字符串防 JS 精度丢失 */
  id: string;
  /** 用户昵称 */
  nickname: string;
  /** 用户头像地址 */
  avatarUrl: string;
  /** 用户性别: 0 女 1 男 */
  gender: number | null;
  /** 手机号 */
  phone: string | null;
  /** 生日 */
  birthday: string | null;
  /** 是否设置过密码（决定"我的"页显示"改密码"还是"设置密码"） */
  hasPassword: boolean;
  /** 注册时间：yyyy-MM-dd HH:mm:ss */
  createdAt: string;
}

/** 登录返回（对齐后端 LoginResponse）*/
export interface LoginResult {
  /** 登录凭证，后续请求放 Authorization: Bearer 后面 */
  token: string;
  /** 是否是新用户 */
  isNewUser: boolean;
  /** 用户信息 */
  user: UserInfo;
}

/** 账号密码登录入参（对齐后端 PasswordLoginParam）：password 传 AES 密文 */
export interface PasswordLoginParams {
  username: string;
  password: string;
}

/** 首次设置用户名和密码入参（对齐后端 SetPasswordParam）：两个密码字段都是 AES 密文 */
export interface SetPasswordParams {
  username: string;
  password: string;
  confirmPassword: string;
}

/** 修改密码入参（对齐后端 ChangePasswordParam）：三个字段都是 AES 密文 */
export interface ChangePasswordParams {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
}

/** 更新个人资料入参 */
export interface UpdateProfileParams {
  /** 昵称：必填，trim 后 1-20 字，前后端都校验 */
  nickname: string;
  /** 性别：0 女 1 男，没选传 null */
  gender: number | null;
  /** 生日：yyyy-MM-dd，没选传 null */
  birthday: string | null;
  /** 头像 URL */
  avatarUrl?: string;
}
