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
