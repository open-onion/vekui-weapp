import { cn } from "../lib/cn"
import { TextareaBase, type TextareaBaseProps } from "../primitives"

export type TextareaProps = TextareaBaseProps & {
  invalid?: boolean
}

export function Textarea({ className, disabled, invalid, ...props }: TextareaProps) {
  return (
    <TextareaBase
      className={cn(
        "box-border min-h-[140rpx] w-full rounded-md border border-input bg-background px-2.5 py-2 text-sm leading-[36rpx] text-foreground",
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
