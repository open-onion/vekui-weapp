import { cn } from "../lib/cn"
import { normalizeSize, TEXT_SIZE_CLASSES, type VekuiSize } from "../lib/size"
import { TextareaBase, type TextareaBaseProps } from "../primitives"

export type TextareaProps = TextareaBaseProps & {
  invalid?: boolean
  size?: VekuiSize
}

export function Textarea({ className, disabled, invalid, size = "default", ...props }: TextareaProps) {
  const normalizedSize = normalizeSize(size)
  return (
    <TextareaBase
      className={cn(
        "box-border min-h-[140rpx] w-full rounded-md border border-input bg-background px-2.5 py-2",
        TEXT_SIZE_CLASSES[normalizedSize],
        "leading-[36rpx] text-foreground",
        disabled && "bg-muted text-muted-foreground opacity-70",
        invalid && "border-destructive",
        className
      )}
      aria-disabled={disabled ? "true" : undefined}
      data-disabled={disabled ? "true" : undefined}
      data-invalid={invalid ? "true" : undefined}
      data-size={normalizedSize}
      disabled={disabled}
      {...props}
    />
  )
}
