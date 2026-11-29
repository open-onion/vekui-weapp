import { cn } from "../lib/cn"
import { composeEventHandlers } from "../lib/compose-event-handlers"
import { normalizeSize, type NormalizedSize, type VekuiSize } from "../lib/size"
import { useControllableState } from "../lib/use-controllable-state"
import { Pressable, Box, type PressableProps } from "../primitives"

const switchTrackClasses: Record<NormalizedSize, string> = {
  sm: "h-[36rpx] w-[64rpx]",
  md: "h-[44rpx] w-[78rpx]",
  lg: "h-[52rpx] w-[92rpx]"
}

const switchThumbClasses: Record<NormalizedSize, string> = {
  sm: "size-[28rpx]",
  md: "size-[36rpx]",
  lg: "size-[44rpx]"
}

const switchOffsetClasses: Record<NormalizedSize, string> = {
  sm: "ml-[28rpx]",
  md: "ml-[34rpx]",
  lg: "ml-[40rpx]"
}

export type SwitchProps = PressableProps & {
  checked?: boolean
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean) => void
  size?: VekuiSize
}

export function Switch({
  className,
  checked,
  defaultChecked = false,
  onCheckedChange,
  onClick,
  size = "default",
  ...props
}: SwitchProps) {
  const [currentChecked, setChecked] = useControllableState({
    value: checked,
    defaultValue: defaultChecked,
    onChange: onCheckedChange
  })
  const normalizedSize = normalizeSize(size)

  return (
    <Pressable
      className={cn(
        "flex flex-row items-center rounded-full p-[4rpx]",
        switchTrackClasses[normalizedSize],
        currentChecked ? "bg-primary" : "bg-muted",
        className
      )}
      data-size={normalizedSize}
      data-state={currentChecked ? "checked" : "unchecked"}
      onClick={composeEventHandlers(onClick, () => setChecked(!currentChecked))}
      {...props}
    >
      <Box
        className={cn(
          "vekui-transition rounded-full bg-background transition-[margin]",
          switchThumbClasses[normalizedSize],
          currentChecked && switchOffsetClasses[normalizedSize]
        )}
      />
    </Pressable>
  )
}
