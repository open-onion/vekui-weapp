import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "../lib/cn"
import { COMPONENT_ICON_SIZE, normalizeSize, SURFACE_SIZE_CLASSES, TEXT_SIZE_CLASSES, type VekuiSize } from "../lib/size"
import { Box, Text, type BoxProps } from "../primitives"
import { Icon, type BuiltinIconName } from "./icon"

export type AlertVariant = "default" | "info" | "success" | "warning" | "destructive"

const alertVariants = cva("flex flex-row items-start rounded-lg border", {
  variants: {
    variant: {
      default: "border-border bg-card text-card-foreground",
      info: "vekui-surface-info",
      success: "vekui-surface-success",
      warning: "vekui-surface-warning",
      destructive: "vekui-surface-destructive border-destructive"
    }
  },
  defaultVariants: {
    variant: "default"
  }
})

const alertIcons: Record<AlertVariant, BuiltinIconName> = {
  default: "info",
  info: "info",
  success: "check-circle",
  warning: "alert-triangle",
  destructive: "x-circle"
}

const alertIconColors: Record<AlertVariant, string | undefined> = {
  default: undefined,
  info: "#2563eb",
  success: "#059669",
  warning: "#d97706",
  destructive: "#ef4444"
}

export type AlertRootProps = BoxProps &
  VariantProps<typeof alertVariants> & {
    showIcon?: boolean
    size?: VekuiSize
  }
export type AlertTitleProps = BoxProps & {
  size?: VekuiSize
}
export type AlertDescriptionProps = BoxProps & {
  size?: VekuiSize
}

function AlertRoot({
  children,
  className,
  showIcon = true,
  size = "default",
  variant = "default",
  ...props
}: AlertRootProps) {
  const resolvedVariant: AlertVariant = variant ?? "default"
  const normalizedSize = normalizeSize(size)

  return (
    <Box
      className={cn(alertVariants({ variant: resolvedVariant }), SURFACE_SIZE_CLASSES[normalizedSize], className)}
      data-size={normalizedSize}
      data-variant={resolvedVariant}
      {...props}
    >
      {showIcon ? (
        <Icon
          className="mt-[4rpx] shrink-0"
          color={alertIconColors[resolvedVariant]}
          name={alertIcons[resolvedVariant]}
          size={COMPONENT_ICON_SIZE[normalizedSize]}
          tone={resolvedVariant === "default" ? "foreground" : undefined}
        />
      ) : null}
      <Box className="flex min-w-0 flex-1 flex-col gap-0.5">{children}</Box>
    </Box>
  )
}

function AlertTitle({ children, className, size = "default", ...props }: AlertTitleProps) {
  const normalizedSize = normalizeSize(size)
  const titleSize = TEXT_SIZE_CLASSES[normalizedSize]

  return (
    <Box className={cn(titleSize, "font-semibold text-foreground", className)} {...props}>
      {typeof children === "string" ? (
        <Text className={cn(titleSize, "font-semibold leading-snug text-foreground")}>
          {children}
        </Text>
      ) : (
        children
      )}
    </Box>
  )
}

function AlertDescription({ children, className, size = "default", ...props }: AlertDescriptionProps) {
  const normalizedSize = normalizeSize(size)
  const descSize = normalizedSize === "lg" ? "text-xs" : normalizedSize === "sm" ? "text-[20rpx]" : "text-[22rpx]"

  return (
    <Box className={cn(descSize, "leading-snug text-muted-foreground opacity-90", className)} {...props}>
      {typeof children === "string" ? (
        <Text className={cn(descSize, "leading-snug text-muted-foreground opacity-90")}>{children}</Text>
      ) : (
        children
      )}
    </Box>
  )
}

export const Alert = {
  Root: AlertRoot,
  Title: AlertTitle,
  Description: AlertDescription
}
