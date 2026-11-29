import * as React from "react"

import { cn } from "../lib/cn"
import { CONTROL_HEIGHT_CLASSES, normalizeSize, TEXT_SIZE_CLASSES, type VekuiSize } from "../lib/size"
import { Box, Pressable, Text, type BoxProps } from "../primitives"
import { InputBase, type InputBaseProps } from "../primitives/input-base"

export type SearchBarProps = Omit<BoxProps, "children"> & {
  value?: string
  placeholder?: string
  prefix?: React.ReactNode
  clearText?: React.ReactNode
  inputProps?: Omit<InputBaseProps, "value" | "placeholder">
  onClear?: () => void
  size?: VekuiSize
}

export function SearchBar({
  className,
  value,
  placeholder = "Search",
  prefix,
  clearText = "Clear",
  inputProps,
  onClear,
  size = "default",
  ...props
}: SearchBarProps) {
  const empty = !value
  const normalizedSize = normalizeSize(size)
  const { className: inputClassName, ...restInputProps } = inputProps ?? {}

  return (
    <Box
      className={cn(
        "flex flex-row items-center gap-2 rounded-md border border-input bg-background",
        CONTROL_HEIGHT_CLASSES[normalizedSize],
        className
      )}
      data-empty={empty ? "" : undefined}
      data-size={normalizedSize}
      {...props}
    >
      {prefix ? (
        <Text className={cn("shrink-0 whitespace-nowrap text-muted-foreground", TEXT_SIZE_CLASSES[normalizedSize])}>
          {prefix}
        </Text>
      ) : null}
      <InputBase
        className={cn("min-w-0 flex-1 text-foreground", CONTROL_HEIGHT_CLASSES[normalizedSize], "px-0", inputClassName)}
        confirmType="search"
        placeholder={placeholder}
        value={value}
        {...restInputProps}
      />
      {empty || !onClear ? null : (
        <Pressable
          className="flex h-[56rpx] shrink-0 items-center justify-center whitespace-nowrap px-1.5"
          onClick={onClear}
        >
          <Text className="text-xs text-muted-foreground">{clearText}</Text>
        </Pressable>
      )}
    </Box>
  )
}
