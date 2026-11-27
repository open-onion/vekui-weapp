import * as React from "react"
import { Picker as TaroPicker } from "../primitives/taro"

import { cn } from "../lib/cn"
import { useControllableState } from "../lib/use-controllable-state"
import { Box, Text, type BoxProps } from "../primitives"

export type PickerOption = {
  label: string
  value: string
}

export type PickerProps = Omit<React.ComponentProps<typeof TaroPicker>, "mode" | "onChange" | "range" | "value"> & {
  defaultValue?: string
  disabled?: boolean
  invalid?: boolean
  onChange?: (event: { detail: { value: number | string } }) => void
  onValueChange?: (value: string) => void
  options?: PickerOption[]
  placeholder?: string
  value?: string
}

export function getPickerLabel(options: PickerOption[], value?: string, placeholder = "Select") {
  return options.find((option) => option.value === value)?.label ?? placeholder
}

export function Picker({
  children,
  className,
  defaultValue = "",
  disabled,
  invalid,
  onChange,
  onValueChange,
  options = [],
  placeholder,
  value,
  ...props
}: PickerProps) {
  const [currentValue, setValue] = useControllableState({
    value,
    defaultValue,
    onChange: onValueChange
  })
  const selectedIndex = Math.max(0, options.findIndex((option) => option.value === currentValue))
  return (
    <TaroPicker
      className={cn(disabled && "opacity-70", className)}
      data-disabled={disabled ? "true" : undefined}
      data-invalid={invalid ? "true" : undefined}
      data-state={currentValue ? "selected" : "placeholder"}
      disabled={disabled}
      mode="selector"
      onChange={(event) => {
        const nextIndex = Number(event.detail.value)
        const nextValue = options[nextIndex]?.value ?? ""
        onChange?.({ detail: { value: event.detail.value } })
        setValue(nextValue)
      }}
      range={options.map((option) => option.label)}
      value={selectedIndex}
      {...props}
    >
      {children ?? (
        <PickerTrigger>
          <Text className={cn("text-sm", currentValue ? "text-foreground" : "text-muted-foreground")}>
            {getPickerLabel(options, currentValue, placeholder)}
          </Text>
        </PickerTrigger>
      )}
    </TaroPicker>
  )
}

export type PickerTriggerProps = BoxProps

export function PickerTrigger({ className, ...props }: PickerTriggerProps) {
  return (
    <Box
      className={cn("flex min-h-[88rpx] flex-row items-center justify-between rounded-md border border-input bg-background px-3", className)}
      {...props}
    />
  )
}
