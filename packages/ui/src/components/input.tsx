import { cn } from "../lib/cn"
import { InputBase, type InputBaseProps } from "../primitives"

export type InputProps = InputBaseProps & {
  invalid?: boolean
}

export function Input({ className, disabled, invalid, ...props }: InputProps) {
  return (
    <InputBase
      className={cn(
        "box-border h-[68rpx] w-full rounded-md border border-input bg-background px-2.5 text-sm text-foreground",
        disabled && "bg-muted text-muted-foreground opacity-70",
        invalid && "border-destructive",
        className
      )}
      aria-disabled={disabled ? "true" : undefined}
      data-disabled={disabled ? "true" : undefined}
      data-invalid={invalid ? "true" : undefined}
      disabled={disabled}
      {...props}
    />
  )
}
