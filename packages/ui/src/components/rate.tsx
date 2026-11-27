import { cn } from "../lib/cn"
import { useControllableState } from "../lib/use-controllable-state"
import { Box, Pressable, type BoxProps } from "../primitives"
import { Icon, type IconSize } from "./icon"

export type RateItemState = "selected" | "half" | "unselected"

export function getRateItemState(index: number, value: number, allowHalf = false): RateItemState {
  if (index <= value) return "selected"
  if (allowHalf && index - 0.5 <= value) return "half"
  return "unselected"
}

export type RateProps = BoxProps & {
  allowClear?: boolean
  allowHalf?: boolean
  color?: string
  count?: number
  defaultValue?: number
  disabled?: boolean
  onValueChange?: (value: number) => void
  readonly?: boolean
  size?: IconSize
  value?: number
  voidColor?: string
}

export function Rate({
  allowClear = false,
  allowHalf = false,
  className,
  color,
  count = 5,
  defaultValue = 0,
  disabled = false,
  onValueChange,
  readonly = false,
  size = "sm",
  value,
  voidColor,
  ...props
}: RateProps) {
  const [currentValue, setValue] = useControllableState({
    value,
    defaultValue,
    onChange: onValueChange
  })
  const interactive = !disabled && !readonly

  const selectValue = (next: number) => {
    if (!interactive) return
    if (allowClear && next === currentValue) {
      setValue(0)
      return
    }
    setValue(next)
  }

  return (
    <Box
      className={cn("flex flex-row items-center gap-1", disabled && "opacity-70", className)}
      data-disabled={disabled ? "true" : undefined}
      data-readonly={readonly ? "true" : undefined}
      data-value={currentValue}
      {...props}
    >
      {Array.from({ length: count }).map((_, index) => {
        const itemValue = index + 1
        const state = getRateItemState(itemValue, currentValue, allowHalf)

        if (!allowHalf) {
          return (
            <Pressable
              className="flex min-h-[72rpx] min-w-[72rpx] items-center justify-center"
              data-state={state}
              disabled={!interactive}
              key={itemValue}
              onClick={() => selectValue(itemValue)}
            >
              <Icon
                color={state === "selected" ? color : voidColor}
                filled={state === "selected"}
                name="star"
                size={size}
                tone={state === "selected" ? "primary" : "muted"}
              />
            </Pressable>
          )
        }

        return (
          <Box
            className="relative flex min-h-[72rpx] min-w-[72rpx] items-center justify-center"
            data-state={state}
            key={itemValue}
          >
            <Icon
              color={state === "selected" ? color : voidColor}
              filled={state === "selected"}
              name="star"
              size={size}
              tone={state === "selected" ? "primary" : "muted"}
            />
            {state === "half" ? (
              <Box className="pointer-events-none absolute inset-y-0 left-0 flex w-1/2 items-center justify-end overflow-hidden">
                <Icon color={color} filled={true} name="star" size={size} tone="primary" />
              </Box>
            ) : null}
            {interactive ? (
              <>
                <Pressable
                  className="absolute bottom-0 left-0 top-0 w-1/2"
                  data-half-value={itemValue - 0.5}
                  onClick={() => selectValue(itemValue - 0.5)}
                />
                <Pressable
                  className="absolute bottom-0 right-0 top-0 w-1/2"
                  data-half-value={itemValue}
                  onClick={() => selectValue(itemValue)}
                />
              </>
            ) : null}
          </Box>
        )
      })}
    </Box>
  )
}
