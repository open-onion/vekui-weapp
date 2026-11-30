import { cn } from "../lib/cn"
import { Box, Text, type BoxProps } from "../primitives"

export type EmptyProps = BoxProps & {
  title?: string
  description?: string
}

export function Empty({ className, title = "暂无内容", description, ...props }: EmptyProps) {
  return (
    <Box className={cn("flex flex-col items-center justify-center gap-1.5 p-6", className)} {...props}>
      <Text className="text-xs font-semibold text-foreground">{title}</Text>
      {description ? <Text className="text-[22rpx] text-muted-foreground">{description}</Text> : null}
    </Box>
  )
}
