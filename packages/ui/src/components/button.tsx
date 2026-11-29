import * as React from "react"
import { Button as TaroButton } from "../primitives/taro"
import type { VariantProps } from "class-variance-authority"

import { cn } from "../lib/cn"
import { buttonVariants } from "./button-variants"
import { Icon } from "./icon"

export type ButtonShape = "default" | "rounded" | "circle"

export type ButtonProps = Omit<React.ComponentProps<typeof TaroButton>, "size"> &
  VariantProps<typeof buttonVariants> & {
    full?: boolean
    loading?: boolean
    shape?: ButtonShape
  }

export function Button({
  className,
  variant,
  size,
  full,
  loading,
  disabled,
  formType,
  onClick,
  openType,
  shape = "default",
  children,
  ...props
}: ButtonProps) {
  const unavailable = Boolean(disabled || loading)
  const disabledOnPlainSurface = disabled && ["outline", "ghost", "link"].includes(String(variant ?? "default"))

  return (
    <TaroButton
      className={cn(
        buttonVariants({ variant, size }),
        full && "w-full",
        shape === "rounded" && "rounded-full",
        shape === "circle" && "rounded-full px-0",
        loading && "ui-button-loading opacity-85",
        disabled && "ui-button-disabled opacity-60",
        disabledOnPlainSurface && "text-muted-foreground",
        className
      )}
      aria-disabled={unavailable ? "true" : undefined}
      data-disabled={disabled ? "true" : undefined}
      data-loading={loading ? "true" : undefined}
      formType={unavailable ? undefined : formType}
      hoverClass={unavailable ? "none" : "vekui-pressable-hover"}
      hoverStayTime={70}
      onClick={(event) => {
        if (unavailable) return

        onClick?.(event)
      }}
      openType={unavailable ? undefined : openType}
      {...props}
    >
      {loading ? (
        <Icon
          className="vekui-spin animate-spin shrink-0"
          data-slot="button-spinner"
          name="loader-circle"
          size="xs"
          tone={
            variant === "outline" || variant === "ghost" || variant === "secondary"
              ? "foreground"
              : variant === "link"
                ? "primary"
                : "primary-foreground"
          }
        />
      ) : null}
      {children}
    </TaroButton>
  )
}

export { buttonVariants }
