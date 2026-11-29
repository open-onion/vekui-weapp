import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "../lib/cn"
import { normalizeSize, type NormalizedSize, type VekuiSize } from "../lib/size"
import { Pressable, type PressableProps } from "../primitives"

const tagSizeClasses: Record<NormalizedSize, string> = {
  sm: "min-h-[44rpx] px-2 text-[20rpx]",
  md: "min-h-[52rpx] px-2.5 text-xs",
  lg: "min-h-[60rpx] px-3 text-sm"
}

const tagVariants = cva(
  "inline-flex items-center justify-center rounded-full border",
  {
    variants: {
      variant: {
        default: "border-border bg-background text-foreground",
        secondary: "border-transparent bg-secondary text-secondary-foreground",
        outline: "border-border bg-background text-foreground"
      },
      selected: {
        true: "border-primary bg-primary text-primary-foreground",
        false: ""
      }
    },
    defaultVariants: {
      variant: "default",
      selected: false
    }
  }
)

export type TagProps = PressableProps &
  VariantProps<typeof tagVariants> & {
    selected?: boolean
    size?: VekuiSize
  }

export function Tag({ className, variant, selected, size = "default", disabled, ...props }: TagProps) {
  const normalizedSize = normalizeSize(size)
  return (
    <Pressable
      className={cn(tagVariants({ variant, selected }), tagSizeClasses[normalizedSize], className)}
      data-disabled={disabled ? "true" : undefined}
      data-size={normalizedSize}
      data-state={selected ? "selected" : "unselected"}
      disabled={disabled}
      {...props}
    />
  )
}
