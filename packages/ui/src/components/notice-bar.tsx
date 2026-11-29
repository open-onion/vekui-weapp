import { cn } from "../lib/cn"
import { COMPONENT_ICON_SIZE, CONTROL_MIN_HEIGHT_CLASSES, normalizeSize, TEXT_SIZE_CLASSES, type VekuiSize } from "../lib/size"
import { Box, Pressable, Text, type BoxProps } from "../primitives"
import { Icon, type BuiltinIconName } from "./icon"

export type NoticeBarVariant = "info" | "success" | "warning" | "destructive"

const noticeBarClasses: Record<NoticeBarVariant, string> = {
  info: "vekui-surface-info",
  success: "vekui-surface-success",
  warning: "vekui-surface-warning",
  destructive: "vekui-surface-destructive"
}

const noticeBarIcons: Record<NoticeBarVariant, BuiltinIconName> = {
  info: "info",
  success: "check-circle",
  warning: "alert-triangle",
  destructive: "x-circle"
}

const noticeBarIconColors: Record<NoticeBarVariant, string> = {
  info: "#2563eb",
  success: "#059669",
  warning: "#d97706",
  destructive: "#ef4444"
}

export type NoticeBarProps = BoxProps & {
  closable?: boolean
  onClose?: () => void
  showIcon?: boolean
  size?: VekuiSize
  text?: string
  variant?: NoticeBarVariant
}

export function NoticeBar({
  children,
  className,
  closable = false,
  onClose,
  showIcon = true,
  size = "default",
  text,
  variant = "info",
  ...props
}: NoticeBarProps) {
  const normalizedSize = normalizeSize(size)

  return (
    <Box
      className={cn(
        "flex flex-row items-center gap-2 rounded-lg border",
        CONTROL_MIN_HEIGHT_CLASSES[normalizedSize],
        noticeBarClasses[variant],
        className
      )}
      data-size={normalizedSize}
      data-state={variant}
      {...props}
    >
      {showIcon ? (
        <Icon
          className="shrink-0"
          color={noticeBarIconColors[variant]}
          name={noticeBarIcons[variant]}
          size={COMPONENT_ICON_SIZE[normalizedSize]}
        />
      ) : null}
      <Text className={cn("min-w-0 flex-1 font-medium", TEXT_SIZE_CLASSES[normalizedSize])}>
        {children ?? text}
      </Text>
      {closable ? (
        <Pressable className="shrink-0 p-0.5" data-role="notice-bar-close" onClick={onClose}>
          <Icon color={noticeBarIconColors[variant]} name="x" size="xs" />
        </Pressable>
      ) : null}
    </Box>
  )
}
