import { cva } from "class-variance-authority"

export const controlBase =
  "min-h-[72rpx] rounded-md border border-input bg-background px-3 py-1.5 text-sm text-foreground"

export const focusRing =
  "data-[invalid=true]:border-destructive data-[invalid=true]:text-destructive"

export const controlButtonVariants = cva(
  "inline-flex min-h-[72rpx] items-center justify-center rounded-md px-3 py-1.5 text-sm font-medium transition-colors data-[disabled=true]:opacity-70 data-[loading=true]:opacity-90",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        secondary: "bg-secondary text-secondary-foreground",
        outline: "border border-border bg-background text-foreground",
        ghost: "bg-transparent text-foreground",
        destructive: "bg-destructive text-destructive-foreground"
      },
      size: {
        sm: "min-h-[60rpx] px-2.5 text-xs",
        md: "min-h-[72rpx] px-3 text-sm",
        lg: "min-h-[84rpx] px-4 text-sm"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "md"
    }
  }
)
