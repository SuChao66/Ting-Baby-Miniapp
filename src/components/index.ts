// 组件聚合出口：页面统一从 "@/components" 导入，一个 import 拿到组件和图标
// 用法：import { SvgIcon, footprintSvg } from "@/components";
export { default as SvgIcon } from "./SvgIcon";
export * from "@/assets/svgs"; // 图标常量（footprintSvg...）从这里透出
