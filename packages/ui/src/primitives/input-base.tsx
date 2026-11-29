import * as React from "react"
import { Input as TaroInput, Textarea as TaroTextarea } from "./taro"

export type InputBaseProps = React.ComponentProps<typeof TaroInput>
export type TextareaBaseProps = React.ComponentProps<typeof TaroTextarea>

export function InputBase({ className, cursorColor, style, ...props }: InputBaseProps) {
  const resolvedCursorColor = cursorColor ?? "#2563eb"
  const mergedStyle =
    typeof style === "object" && style !== null
      ? { caretColor: resolvedCursorColor, ...style }
      : { caretColor: resolvedCursorColor }

  return (
    <TaroInput
      className={className}
      cursorColor={resolvedCursorColor}
      style={mergedStyle}
      {...props}
    />
  )
}

export function TextareaBase({ className, style, ...props }: TextareaBaseProps) {
  const mergedStyle =
    typeof style === "object" && style !== null
      ? { caretColor: "#2563eb", ...style }
      : { caretColor: "#2563eb" }

  return (
    <TaroTextarea
      className={className}
      style={mergedStyle}
      {...props}
    />
  )
}
