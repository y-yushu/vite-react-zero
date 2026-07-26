import type { ComponentType, CSSProperties, SVGProps } from 'react'

export type IconProps = Omit<SVGProps<SVGSVGElement>, 'width' | 'height' | 'color'> & {
  icon: ComponentType<SVGProps<SVGSVGElement>>
  /** 同时作用于 width / height，默认 1em */
  size?: number | string
  /** 配合 SVG 内 fill="currentColor"，默认 currentColor */
  color?: string
}

export default function Icon({
  icon: Svg,
  size = '1em',
  color = 'currentColor',
  className,
  style,
  'aria-hidden': ariaHidden = true,
  ...rest
}: IconProps) {
  const mergedStyle: CSSProperties = {
    color,
    ...style
  }

  return (
    <Svg
      width={size}
      height={size}
      className={className}
      style={mergedStyle}
      aria-hidden={ariaHidden}
      {...rest}
    />
  )
}
