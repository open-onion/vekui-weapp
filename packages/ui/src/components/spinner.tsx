import { cn } from "../lib/cn"
import { COMPONENT_ICON_SIZE, normalizeSize, type VekuiSize } from "../lib/size"
import { Box, type BoxProps } from "../primitives"
import { Icon } from "./icon"

export type SpinnerProps = BoxProps & {
  size?: VekuiSize
}

export function Spinner({ className, size = "default", ...props }: SpinnerProps) {
  const normalizedSize = normalizeSize(size)
  return (
    <Box
      className={cn("inline-flex size-[32rpx] items-center justify-center", className)}
      data-loading=""
      data-size={normalizedSize}
      {...props}
    >
      <Icon
        className="vekui-spin animate-spin"
        name="loader-circle"
        size={COMPONENT_ICON_SIZE[normalizedSize]}
        tone="primary"
      />
    </Box>
  )
}
