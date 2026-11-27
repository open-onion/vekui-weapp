import { cn } from "../lib/cn"
import { useControllableState } from "../lib/use-controllable-state"
import { Box, InputBase, Text, type BoxProps } from "../primitives"

export type OtpSlotState = "filled" | "empty"

export function getOtpSlotState(value: string | undefined, index: number): OtpSlotState {
  return value && value[index] ? "filled" : "empty"
}

export type InputOTPProps = BoxProps & {
  defaultValue?: string
  disabled?: boolean
  invalid?: boolean
  length?: number
  mask?: boolean
  onComplete?: (code: string) => void
  onValueChange?: (value: string) => void
  value?: string
}

export function InputOTP({
  className,
  defaultValue = "",
  disabled = false,
  invalid = false,
  length = 6,
  mask = false,
  onComplete,
  onValueChange,
  value,
  ...props
}: InputOTPProps) {
  const [currentValue, setCurrentValue] = useControllableState({
    value,
    defaultValue,
    onChange: onValueChange
  })

  const activeIndex = Math.min(currentValue.length, length - 1)

  return (
    <Box
      className={cn(
        "relative inline-flex flex-row items-center gap-1.5",
        disabled && "opacity-60",
        className
      )}
      data-disabled={disabled ? "true" : undefined}
      data-invalid={invalid ? "true" : undefined}
      data-length={length}
      data-value={currentValue}
      {...props}
    >
      <InputBase
        className="absolute inset-0 z-10 h-full w-full opacity-0"
        data-role="otp-input"
        disabled={disabled}
        maxlength={length}
        onInput={(event) => {
          if (disabled) return
          const next = String(event.detail.value ?? "").slice(0, length)
          setCurrentValue(next)
          if (next.length === length) {
            onComplete?.(next)
          }
        }}
        type="number"
        value={currentValue}
      />
      {Array.from({ length }).map((_, index) => {
        const state = getOtpSlotState(currentValue, index)
        const char = currentValue[index] ?? ""
        const displayChar = char && mask ? "•" : char
        const isActive = !disabled && index === activeIndex

        return (
          <Box
            className={cn(
              "flex h-10 w-9 items-center justify-center rounded-lg border border-input bg-background",
              state === "filled" && "border-primary",
              isActive && "ring-2 ring-ring/30",
              invalid && "border-destructive"
            )}
            data-active={isActive ? "true" : undefined}
            data-state={state}
            key={index}
          >
            <Text className="text-base font-semibold text-foreground">{displayChar}</Text>
          </Box>
        )
      })}
    </Box>
  )
}
