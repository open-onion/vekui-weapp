import { cn } from "../lib/cn"
import { CONTROL_HEIGHT_CLASSES, normalizeSize, type VekuiSize } from "../lib/size"
import { InputBase, type InputBaseProps } from "../primitives"

export type InputProps = InputBaseProps & {
  invalid?: boolean
  size?: VekuiSize
}

export function Input({ className, disabled, invalid, size = "default", ...props }: InputProps) {
  const normalizedSize = normalizeSize(size)
  return (
    <InputBase
      className={cn(
        "box-border w-full rounded-md border border-input bg-background text-foreground",
        CONTROL_HEIGHT_CLASSES[normalizedSize],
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
