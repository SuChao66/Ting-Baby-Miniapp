/** token 在本地缓存里的键名 */
export const TOKEN_KEY = "tb_token";

/** 用户信息在本地缓存里的键名 */
export const USER_KEY = "tb_user";

/** 服务器状态码 */
export const STATUS_CODE = {
  SUCCESS: 200, // 成功
  BAD_REQUEST: 400, // 请求错误
  UNAUTHORIZED: 401, // 未授权
  FORBIDDEN: 403, // 禁止访问
  NOT_FOUND: 404, // 找不到资源
  SERVER_ERROR: 500, // 服务端错误
};

/**
 * 密码强度：至少6位，需包含大小写字母、数字和特殊字符。
 * 与后端 PASSWORD_PATTERN、H5 PASSWORD_REGEX 一字不差
 */
export const PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?`~]).{6,}$/;
