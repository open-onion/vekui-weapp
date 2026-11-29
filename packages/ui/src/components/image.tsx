import * as React from "react"
import { Image as TaroImage } from "../primitives/taro"

import { cn } from "../lib/cn"
import { Box, Text } from "../primitives"
import { Icon } from "./icon"

export type ImageProps = React.ComponentProps<typeof TaroImage> & {
  errorText?: string
  fallbackClassName?: string
  fallbackText?: string
  rounded?: boolean
}

export function Image({
  className,
  errorText = "加载失败",
  fallbackClassName,
  fallbackText = "暂无图片",
  mode = "aspectFill",
  onError,
  onLoad,
  rounded = true,
  ...props
}: ImageProps) {
  const [failed, setFailed] = React.useState(false)

  React.useEffect(() => {
    setFailed(false)
  }, [props.src])

  if (!props.src || failed) {
    const state = failed ? "error" : "empty"
    return (
      <Box
        className={cn(
          "flex min-h-[160rpx] w-full flex-col items-center justify-center gap-1.5 border border-dashed border-border bg-muted/60 px-3 py-4 text-muted-foreground",
          rounded && "rounded-md",
          fallbackClassName,
          className
        )}
        data-state={state}
      >
        <Icon name={failed ? "alert-circle" : "image"} size="lg" tone="muted" />
        <Text className="text-xs text-muted-foreground">{failed ? errorText : fallbackText}</Text>
      </Box>
    )
  }

  return (
    <TaroImage
      className={cn(
        "block w-full bg-muted text-muted-foreground",
        rounded && "rounded-md",
        className
      )}
      data-state="loaded"
      mode={mode}
      onError={(event) => {
        setFailed(true)
        onError?.(event)
      }}
      onLoad={(event) => {
        setFailed(false)
        onLoad?.(event)
      }}
      {...props}
    />
  )
}
