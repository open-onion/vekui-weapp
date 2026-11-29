import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "../lib/cn"
import { BADGE_SIZE_CLASSES, normalizeSize, type VekuiSize } from "../lib/size"
import { Text, type TextProps } from "../primitives"

const badgeVariants = cva(
  "inline-flex items-center rounded-full font-medium",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        secondary: "bg-secondary text-secondary-foreground",
        outline: "border border-border bg-background text-foreground",
        destructive: "bg-destructive text-destructive-foreground"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
)

export type BadgeProps = TextProps &
  VariantProps<typeof badgeVariants> & {
    size?: VekuiSize
  }

export function Badge({ className, size = "default", variant, ...props }: BadgeProps) {
  const normalizedSize = normalizeSize(size)
  return (
    <Text
      className={cn(badgeVariants({ variant }), BADGE_SIZE_CLASSES[normalizedSize], className)}
      data-size={normalizedSize}
      {...props}
    />
  )
}
