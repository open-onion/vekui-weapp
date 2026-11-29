import { cn } from "../lib/cn"
import { Text, type TextProps } from "../primitives"

function H1({ className, ...props }: TextProps) {
  return <Text className={cn("text-lg font-semibold leading-[48rpx] text-foreground", className)} {...props} />
}

function H2({ className, ...props }: TextProps) {
  return <Text className={cn("text-base font-semibold leading-[44rpx] text-foreground", className)} {...props} />
}

function H3({ className, ...props }: TextProps) {
  return <Text className={cn("text-sm font-medium leading-[40rpx] text-foreground", className)} {...props} />
}

function P({ className, ...props }: TextProps) {
  return <Text className={cn("text-xs leading-[36rpx] text-foreground", className)} {...props} />
}

function Muted({ className, ...props }: TextProps) {
  return <Text className={cn("text-xs leading-[34rpx] text-muted-foreground", className)} {...props} />
}

export const Typography = {
  H1,
  H2,
  H3,
  P,
  Muted
}
