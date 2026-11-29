import { cn } from "../lib/cn"
import { Box, type BoxProps } from "../primitives"
import { Icon } from "./icon"

export type SpinnerProps = BoxProps

export function Spinner({ className, ...props }: SpinnerProps) {
  return (
    <Box
      className={cn("inline-flex size-[32rpx] items-center justify-center", className)}
      data-loading=""
      {...props}
    >
      <Icon className="vekui-spin animate-spin" name="loader-circle" size="sm" tone="primary" />
    </Box>
  )
}
