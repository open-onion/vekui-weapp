import { cn } from "../lib/cn"
import { createStrictContext } from "../lib/create-strict-context"
import { normalizeSize, TEXT_SIZE_CLASSES, type VekuiSize } from "../lib/size"
import { useControllableState } from "../lib/use-controllable-state"
import { Box, Pressable, Text, type BoxProps, type PressableProps } from "../primitives"

export type SegmentedControlState = "active" | "inactive"

export function getSegmentedControlState(value: string, currentValue: string | undefined): SegmentedControlState {
  return value === currentValue ? "active" : "inactive"
}

export type SegmentedControlRootProps = BoxProps & {
  defaultValue?: string
  onValueChange?: (value: string) => void
  size?: VekuiSize
  value?: string
}

type SegmentedControlContextValue = {
  setValue: (value: string) => void
  size: VekuiSize
  value?: string
}

const [SegmentedControlProvider, useSegmentedControlContext] =
  createStrictContext<SegmentedControlContextValue>("SegmentedControl")

function SegmentedControlRoot({
  className,
  defaultValue,
  onValueChange,
  size = "default",
  value,
  ...props
}: SegmentedControlRootProps) {
  const [currentValue, setValue] = useControllableState({
    value,
    defaultValue: defaultValue ?? "",
    onChange: onValueChange
  })
  const normalizedSize = normalizeSize(size)
  const rootHeight = normalizedSize === "sm" ? "min-h-[56rpx]" : normalizedSize === "lg" ? "min-h-[72rpx]" : "min-h-[64rpx]"

  return (
    <SegmentedControlProvider value={{ setValue, size, value: currentValue }}>
      <Box
        className={cn(
          "flex self-start flex-row overflow-hidden rounded-[var(--radius)] border border-border bg-muted p-[4rpx]",
          rootHeight,
          className
        )}
        data-size={normalizedSize}
        data-value={currentValue}
        {...props}
      />
    </SegmentedControlProvider>
  )
}

export type SegmentedControlItemProps = PressableProps & {
  value: string
}

function SegmentedControlItem({
  children,
  className,
  onClick,
  value,
  ...props
}: SegmentedControlItemProps) {
  const context = useSegmentedControlContext()
  const state = getSegmentedControlState(value, context.value)
  const normalizedSize = normalizeSize(context.size)
  const itemHeight = normalizedSize === "sm" ? "min-h-[48rpx]" : normalizedSize === "lg" ? "min-h-[64rpx]" : "min-h-[56rpx]"

  return (
    <Pressable
      className={cn(
        "flex min-w-[96rpx] items-center justify-center rounded-[calc(var(--radius)-4rpx)] px-2.5 text-center text-muted-foreground",
        itemHeight,
        TEXT_SIZE_CLASSES[normalizedSize],
        state === "active" && "bg-background text-foreground",
        className
      )}
      data-state={state}
      onClick={(event) => {
        onClick?.(event)
        context.setValue(value)
      }}
      {...props}
    >
      {typeof children === "string" ? (
        <Text
          className={cn(
            TEXT_SIZE_CLASSES[normalizedSize],
            state === "active" ? "font-medium text-foreground" : "text-muted-foreground"
          )}
        >
          {children}
        </Text>
      ) : (
        children
      )}
    </Pressable>
  )
}

export const SegmentedControl = {
  Root: SegmentedControlRoot,
  Item: SegmentedControlItem
}
