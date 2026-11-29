import * as React from "react"

import { cn } from "../lib/cn"
import { Box, Pressable, type BoxProps, type PressableProps } from "../primitives"

export type GridColumns = 2 | 3 | 4

const gridColumnClasses: Record<GridColumns, string> = {
  2: "vekui-grid-cols-2",
  3: "vekui-grid-cols-3",
  4: "vekui-grid-cols-4"
}

const gridItemWidthClasses: Record<GridColumns, string> = {
  2: "w-[calc(50%-6rpx)]",
  3: "w-[calc(33.333%-8rpx)]",
  4: "w-[calc(25%-10rpx)]"
}

const GridContext = React.createContext<GridColumns>(3)

export function getGridColumnClass(columns: GridColumns): string {
  return gridColumnClasses[columns]
}

export type GridProps = BoxProps & {
  columns?: GridColumns
}

export function Grid({ className, columns = 3, children, ...props }: GridProps) {
  return (
    <GridContext.Provider value={columns}>
      <Box className={cn("flex flex-row flex-wrap gap-1.5", getGridColumnClass(columns), className)} {...props}>
        {children}
      </Box>
    </GridContext.Provider>
  )
}

export type GridItemProps = PressableProps & {
  selected?: boolean
}

export function GridItem({ className, selected, disabled, ...props }: GridItemProps) {
  const columns = React.useContext(GridContext)

  return (
    <Pressable
      className={cn(
        "box-border flex min-h-[72rpx] flex-col items-center justify-center gap-1.5 rounded-md border border-border bg-card p-2.5 text-center text-foreground",
        gridItemWidthClasses[columns],
        selected && "border-primary bg-secondary",
        className
      )}
      data-disabled={disabled ? "true" : undefined}
      data-state={selected ? "selected" : "default"}
      disabled={disabled}
      {...props}
    />
  )
}
