import { cn } from "../lib/cn"
import { createStrictContext } from "../lib/create-strict-context"
import { normalizeSize, TEXT_SIZE_CLASSES, type VekuiSize } from "../lib/size"
import { useControllableState } from "../lib/use-controllable-state"
import { Box, Pressable, Text, type BoxProps, type PressableProps } from "../primitives"

export type RadioState = "checked" | "unchecked"

export function getRadioState(value: string, currentValue: string | undefined): RadioState {
  return value === currentValue ? "checked" : "unchecked"
}

type RadioGroupContextValue = {
  size: VekuiSize
  value?: string
  setValue: (value: string) => void
}

const [RadioGroupProvider, useRadioGroupContext] =
  createStrictContext<RadioGroupContextValue>("RadioGroup")

export type RadioGroupRootProps = BoxProps & {
  value?: string
  defaultValue?: string
  disabled?: boolean
  invalid?: boolean
  onValueChange?: (value: string) => void
  size?: VekuiSize
}

function RadioGroupRoot({
  value,
  defaultValue,
  disabled,
  invalid,
  onValueChange,
  size = "default",
  className,
  ...props
}: RadioGroupRootProps) {
  const [currentValue, setValue] = useControllableState({
    value,
    defaultValue: defaultValue ?? "",
    onChange: onValueChange
  })

  return (
    <RadioGroupProvider value={{ size, value: currentValue, setValue }}>
      <Box
        className={cn("flex flex-col gap-2", className)}
        data-disabled={disabled ? "true" : undefined}
        data-invalid={invalid ? "true" : undefined}
        data-size={normalizeSize(size)}
        {...props}
      />
    </RadioGroupProvider>
  )
}

export type RadioGroupItemProps = PressableProps & {
  disabled?: boolean
  value: string
}

function RadioGroupItem({ children, className, disabled, value, onClick, ...props }: RadioGroupItemProps) {
  const context = useRadioGroupContext()
  const state = getRadioState(value, context.value)
  const normalizedSize = normalizeSize(context.size)
  const itemHeight =
    normalizedSize === "sm" ? "min-h-[52rpx] px-2 py-1" : normalizedSize === "lg" ? "min-h-[68rpx] px-3 py-2" : "min-h-[60rpx] px-2.5 py-1.5"

  return (
    <Pressable
      className={cn(
        "flex flex-row items-center gap-2 rounded-md border border-border",
        itemHeight,
        TEXT_SIZE_CLASSES[normalizedSize],
        state === "checked" && "border-primary bg-secondary",
        className
      )}
      data-disabled={disabled ? "true" : undefined}
      data-state={state}
      disabled={disabled}
      onClick={(event) => {
        onClick?.(event)
        context.setValue(value)
      }}
      {...props}
    >
      <Box
        className={cn(
          "flex size-[30rpx] shrink-0 items-center justify-center rounded-full border",
          state === "checked" ? "border-primary" : "border-input"
        )}
      >
        {state === "checked" ? <Box className="size-[16rpx] rounded-full bg-primary" /> : null}
      </Box>
      <Box className={cn("min-w-0 flex-1", TEXT_SIZE_CLASSES[normalizedSize])}>
        {typeof children === "string" ? (
          <Text className={cn(TEXT_SIZE_CLASSES[normalizedSize], "text-foreground")}>{children}</Text>
        ) : (
          children
        )}
      </Box>
    </Pressable>
  )
}

export type RadioGroupOption = {
  disabled?: boolean
  label: string
  value: string
}

export type RadioGroupProps = RadioGroupRootProps & {
  options?: RadioGroupOption[]
}

function RadioGroupCompat({ options, ...props }: RadioGroupProps) {
  if (!options) {
    return <RadioGroupRoot {...props} />
  }

  return (
    <RadioGroupRoot {...props}>
      {options.map((option) => {
        const optionDisabled = option.disabled || props.disabled

        return (
          <RadioGroupItem disabled={optionDisabled} key={option.value} value={option.value}>
            <Text className={cn("text-base", optionDisabled ? "text-muted-foreground" : "text-foreground")}>
              {option.label}
            </Text>
          </RadioGroupItem>
        )
      })}
    </RadioGroupRoot>
  )
}

export const RadioGroup = Object.assign(RadioGroupCompat, {
  Root: RadioGroupRoot,
  Item: RadioGroupItem
})
