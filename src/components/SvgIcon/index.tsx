import { Image } from "@tarojs/components";
import "./index.scss";

interface SvgIconProps {
  /** SVG 源码字符串（来自 @/assets/svgs 注册表，不是文件路径） */
  svg: string;
  /** 图标颜色（单色管线约定：源 SVG 不带 fill，由这里注入根元素继承全图） */
  color?: string;
  /** 尺寸/间距交给外部样式类控制，与项目 scss 体系一致 */
  className?: string;
}

/**
 * SVG 图标渲染组件（小程序专用管线）
 * 小程序 Image 不支持 svg 文件路径，只认 data URI——
 * 且 data URI 是独立文档、外部 CSS 穿不进去，颜色必须在编码前注入源码
 */
export default function SvgIcon({
  svg,
  color = "#000000",
  className = "",
}: SvgIconProps) {
  const dataUri = `data:image/svg+xml,${encodeURIComponent(
    svg.trim().replace(/<svg /, `<svg fill="${color}" `),
  )}`;

  return <Image className={`svg-icon ${className}`} src={dataUri} />;
}
