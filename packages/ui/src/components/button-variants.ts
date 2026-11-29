import { cva } from "class-variance-authority"

export const buttonVariants = cva(
  "ui-button inline-flex flex-row items-center justify-center gap-2 font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        secondary: "bg-secondary text-secondary-foreground",
        outline: "border border-border bg-background text-foreground",
        ghost: "bg-transparent text-foreground",
        destructive: "bg-destructive text-destructive-foreground",
        link: "bg-transparent text-primary"
      },
      size: {
        xs: "h-[48rpx] rounded-sm px-2 text-xs",
        sm: "h-[60rpx] rounded-md px-2.5 text-xs",
        default: "h-[72rpx] rounded-md px-3 text-xs",
        md: "h-[72rpx] rounded-md px-3 text-xs",
        lg: "h-[84rpx] rounded-md px-4 text-sm",
        "icon-xs": "size-[48rpx] rounded-sm p-0 text-xs",
        "icon-sm": "size-[60rpx] rounded-md p-0 text-xs",
        icon: "size-[72rpx] rounded-md p-0 text-xs",
        "icon-lg": "size-[84rpx] rounded-md p-0 text-sm"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
)
