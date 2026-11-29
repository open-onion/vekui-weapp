import * as React from "react"
import { View } from "./taro"

import { cn } from "../lib/cn"

export type PressableProps = React.ComponentProps<typeof View> & {
  disabled?: boolean
}

export function Pressable({
  className,
  disabled,
  hoverClass,
  hoverStayTime = 70,
  onClick,
  ...props
}: PressableProps) {
  return (
    <View
      {...props}
      className={cn("vekui-transition", disabled && "opacity-70", className)}
      aria-disabled={disabled ? "true" : undefined}
      data-disabled={disabled ? "true" : undefined}
      hoverClass={disabled ? "none" : (hoverClass ?? "vekui-pressable-hover")}
      hoverStayTime={hoverStayTime}
      onClick={disabled ? undefined : onClick}
    />
  )
}
