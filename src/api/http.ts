import Taro from "@tarojs/taro";
// 导入常量
import { TOKEN_KEY, USER_KEY, STATUS_CODE } from "@/enums";
// 导入类型
import type { ApiResponse } from "@/types/api";

/**
 * 封装层：全项目唯一出现 Taro.request 的文件。
 * 三件事：自动带门禁卡（token）、裁决后端信封、网络错误转人话。
 * 页面/store/api 里不许再出现请求细节、token 注入和 code 判断。
 */

// 后端地址，来自 .env.* 的 TARO_APP_BASE_URL
const BASE_URL = process.env.TARO_APP_BASE_URL;

/** 统一轻提示 */
const toast = (title: string) => {
  Taro.showToast({
    title,
    icon: "none",
  });
};

/** 清空登录态并回登录页（401 专用，全项目只此一处） */
// 401 处理锁：一屏 3 个请求同时 401，只处理一次，不重复跳转/清态
let handling401 = false;
const redirectToLogin = () => {
  if (handling401) return;
  handling401 = true;

  Taro.removeStorageSync(TOKEN_KEY);
  Taro.removeStorageSync(USER_KEY);

  // 已经在登录页，不重复跳转
  const path = Taro.getCurrentInstance().router?.path;
  if (path && path.includes("pages/login/index")) {
    handling401 = false;
    return;
  }

  // 关闭所有页面，打开到应用内的Login页面
  Taro.reLaunch({
    url: "/pages/login/index",
  });
  // 跳装落定后松锁，下次401还能触发
  setTimeout(() => {
    handling401 = false;
  }, 1000);
};

// 请求选项
interface RequestOptions {
  url: string;
  method: "GET" | "POST" | "PUT" | "DELETE";
  data?: unknown;
}

/** 单一请求入口 */
async function request<T>(options: RequestOptions): Promise<T> {
  // 获取token
  const token = Taro.getStorageSync(TOKEN_KEY) as string;

  // 响应
  let res: Taro.request.SuccessCallbackResult<ApiResponse<T>>;
  try {
    res = await Taro.request<ApiResponse<T>>({
      url: `${BASE_URL}${options.url}`,
      method: options.method,
      data: options.data,
      header: {
        "Content-Type": "application/json",
        // Bearer 头：后端 Authorization 只认这个
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });
  } catch (error) {
    // 走到这里 = 网络层就挂了：断网、超时、域名不通（401/500 有响应，不算）
    toast("网络异常，请稍后再试");
    throw error;
  }

  // 解析statusCode和data
  const { statusCode, data: body } = res;
  // 401：token 缺失/过期/无效 → 清态回登录页，业务侧不用管
  if (statusCode === STATUS_CODE.UNAUTHORIZED) {
    redirectToLogin();
    throw new Error(body.message || "登录已失效");
  }

  // 其他 HTTP 层错误（400/403/500）：后端 message 都是给人看的中文，直接转述
  if (statusCode >= STATUS_CODE.BAD_REQUEST) {
    toast(body?.message || "服务器开小差了，请稍后再试");
    throw new Error(body?.message || `HTTP ${statusCode}`);
  }

  // 响应不是信封（比如网关返回了 HTML）：按服务器错误处理
  if (!body || typeof body.code !== "number") {
    toast("服务器开小差了，请稍后再试");
    throw new Error("响应格式异常");
  }

  // 业务裁决：code 0 成功，其他都失败，message 直接给人看
  if (body.code !== 0) {
    toast(body.message);
    throw new Error(body.message);
  }

  // 返回 body.data
  return body.data;
}

/** 对外只暴露两个语义方法，Taro.request 不外泄 */
export const http = {
  get<T>(url: string, data?: unknown): Promise<T> {
    return request<T>({ url, method: "GET", data });
  },
  post<T>(url: string, data?: unknown): Promise<T> {
    return request<T>({ url, method: "POST", data });
  },
  put<T>(url: string, data?: unknown): Promise<T> {
    return request<T>({ url, method: "PUT", data });
  },
  delete<T>(url: string, data?: unknown): Promise<T> {
    return request<T>({ url, method: "DELETE", data });
  },
};
