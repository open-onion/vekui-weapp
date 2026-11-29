import { cn } from "../lib/cn"
import { CONTROL_HEIGHT_CLASSES, normalizeSize, TEXT_SIZE_CLASSES, type VekuiSize } from "../lib/size"
import { Box, Text, type BoxProps, type TextProps } from "../primitives"
import { InputBase, type InputBaseProps } from "../primitives/input-base"

export type InputGroupRootProps = BoxProps & {
  size?: VekuiSize
}
export type InputGroupAddonProps = TextProps
export type InputGroupControlProps = BoxProps
export type InputGroupInputProps = InputBaseProps & {
  size?: VekuiSize
}

function InputGroupRoot({ className, size = "default", ...props }: InputGroupRootProps) {
  const normalizedSize = normalizeSize(size)
  return (
    <Box
      className={cn(
        "flex flex-row items-center gap-2 rounded-md border border-input bg-background",
        CONTROL_HEIGHT_CLASSES[normalizedSize],
        className
      )}
      data-size={normalizedSize}
      {...props}
    />
  )
}

function InputGroupAddon({ className, ...props }: InputGroupAddonProps) {
  return <Text className={cn("shrink-0 whitespace-nowrap text-xs text-muted-foreground", className)} {...props} />
}

function InputGroupControl({ className, ...props }: InputGroupControlProps) {
  return <Box className={cn("min-w-0 flex-1", className)} {...props} />
}

function InputGroupInput({ className, size = "default", ...props }: InputGroupInputProps) {
  const normalizedSize = normalizeSize(size)
  return (
    <InputBase
      className={cn(
        "min-w-0 w-full border-0 bg-transparent px-0 text-foreground",
        CONTROL_HEIGHT_CLASSES[normalizedSize],
        TEXT_SIZE_CLASSES[normalizedSize],
        className
      )}
      {...props}
    />
  )
}

export const InputGroup = {
  Root: InputGroupRoot,
  Addon: InputGroupAddon,
  Control: InputGroupControl,
  Input: InputGroupInput
}
