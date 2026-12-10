/** 后端统一信封：所有接口永远返回这三个字段，data 没内容时为 null */
export interface ApiResponse<T = unknown> {
  code: number;
  message: string;
  data: T;
}
