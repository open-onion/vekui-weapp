import { cva } from "class-variance-authority"

export const buttonVariants = cva(
  "ui-button inline-flex flex-row items-center justify-center gap-1.5 rounded-full font-medium transition-colors",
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
        xs: "rounded-full px-2.5 py-1 text-xs",
        sm: "rounded-full px-3 py-1.5 text-xs",
        default: "rounded-full px-4 py-2 text-xs",
        md: "rounded-full px-4 py-2 text-xs",
        lg: "rounded-full px-5 py-2.5 text-sm",
        "icon-xs": "size-[48rpx] rounded-full p-0 text-xs",
        "icon-sm": "size-[56rpx] rounded-full p-0 text-xs",
        icon: "size-[64rpx] rounded-full p-0 text-xs",
        "icon-lg": "size-[72rpx] rounded-full p-0 text-sm"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
)
