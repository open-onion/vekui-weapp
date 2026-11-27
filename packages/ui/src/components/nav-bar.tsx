import type * as React from "react"

import { cn } from "../lib/cn"
import { Box, Text, type BoxProps, type TextProps } from "../primitives"

export type NavBarProps = BoxProps & {
  capsuleInset?: number
  contentHeight?: number
  fixed?: boolean
  left?: React.ReactNode
  right?: React.ReactNode
  safeAreaTop?: number
  title?: string
}

export function NavBar({
  capsuleInset,
  children,
  className,
  contentHeight,
  fixed = false,
  left,
  right,
  safeAreaTop,
  style,
  title,
  ...props
}: NavBarProps) {
  const outerStyle = {
    ...(safeAreaTop !== undefined ? { paddingTop: `${safeAreaTop}px` } : {}),
    ...(typeof style === "object" && style !== null ? style : {})
  }

  const innerStyle = {
    ...(contentHeight !== undefined ? { height: `${contentHeight}px` } : {}),
    ...(capsuleInset !== undefined && capsuleInset > 0 ? { paddingRight: `${capsuleInset}px` } : {})
  }

  const bar = (
    <Box
      className={cn(
        "border-b border-border bg-card text-card-foreground",
        !fixed && "flex min-h-[88rpx] flex-row items-center justify-between px-4",
        fixed && "fixed left-0 right-0 top-0 z-40",
        className
      )}
      style={Object.keys(outerStyle).length > 0 ? outerStyle : undefined}
      {...props}
    >
      {fixed ? (
        <Box
          className="flex min-h-[88rpx] flex-row items-center justify-between px-4"
          style={Object.keys(innerStyle).length > 0 ? innerStyle : undefined}
        >
          {children ?? (
            <>
              <Box className="flex min-w-[88rpx] flex-row items-center">{left}</Box>
              <Text className="min-w-0 flex-1 truncate text-center text-base font-semibold text-foreground">
                {title}
              </Text>
              <Box className="flex min-w-[88rpx] flex-row items-center justify-end">{right}</Box>
            </>
          )}
        </Box>
      ) : (
        children ?? (
          <>
            <Box className="flex min-w-[88rpx] flex-row items-center">{left}</Box>
            <Text className="min-w-0 flex-1 truncate text-center text-base font-semibold text-foreground">
              {title}
            </Text>
            <Box className="flex min-w-[88rpx] flex-row items-center justify-end">{right}</Box>
          </>
        )
      )}
    </Box>
  )

  if (!fixed) {
    return bar
  }

  const spacerHeight = (safeAreaTop ?? 0) + (contentHeight ?? 44)

  return (
    <>
      {bar}
      <Box
        aria-hidden="true"
        className="invisible w-full"
        data-role="navbar-spacer"
        style={{ height: `${spacerHeight}px` }}
      />
    </>
  )
}

export type NavBarTitleProps = TextProps

export function NavBarTitle({ className, ...props }: NavBarTitleProps) {
  return <Text className={cn("text-base font-semibold text-foreground", className)} {...props} />
}
