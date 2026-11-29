import * as React from "react"
import { cn } from "../lib/cn"
import { Box, type BoxProps } from "./box"
import { Pressable, type PressableProps } from "./pressable"

export type LayerState = "open" | "closed"
export type LayerSide = "center" | "bottom" | "top" | "left" | "right"

const BASE_LAYER_Z_INDEX = 900
const LAYER_Z_STEP = 20
let activeLayerStack: number[] = []

type LayerPortalEntry = { id: string; node: React.ReactNode }
type LayerPortalListener = (entries: LayerPortalEntry[]) => void

let layerHostCount = 0
let layerPortalEntries: LayerPortalEntry[] = []
const layerPortalListeners = new Set<LayerPortalListener>()

function emitLayerPortals() {
  for (const listener of layerPortalListeners) {
    listener([...layerPortalEntries])
  }
}

function upsertLayerPortal(id: string, node: React.ReactNode) {
  const idx = layerPortalEntries.findIndex((entry) => entry.id === id)
  if (idx >= 0) {
    layerPortalEntries[idx] = { id, node }
  } else {
    layerPortalEntries.push({ id, node })
  }
  emitLayerPortals()
}

function removeLayerPortal(id: string) {
  if (!layerPortalEntries.some((entry) => entry.id === id)) return
  layerPortalEntries = layerPortalEntries.filter((entry) => entry.id !== id)
  emitLayerPortals()
}

function LayerPortalBridge({ node }: { node: React.ReactNode }) {
  const id = React.useId()

  React.useEffect(() => {
    upsertLayerPortal(id, node)
  })

  React.useEffect(() => {
    return () => removeLayerPortal(id)
  }, [id])

  return null
}

export function LayerHost() {
  const [entries, setEntries] = React.useState<LayerPortalEntry[]>(() => [...layerPortalEntries])

  React.useEffect(() => {
    layerHostCount += 1
    layerPortalListeners.add(setEntries)
    setEntries([...layerPortalEntries])
    return () => {
      layerHostCount = Math.max(0, layerHostCount - 1)
      layerPortalListeners.delete(setEntries)
    }
  }, [])

  if (entries.length === 0) return null

  return (
    <>
      {entries.map((entry) => (
        <React.Fragment key={entry.id}>{entry.node}</React.Fragment>
      ))}
    </>
  )
}

export function acquireLayerZIndex(base = BASE_LAYER_Z_INDEX): number {
  const top =
    activeLayerStack.length > 0
      ? Math.max(...activeLayerStack) + LAYER_Z_STEP
      : base
  activeLayerStack.push(top)
  return top
}

export function releaseLayerZIndex(zIndex: number): void {
  activeLayerStack = activeLayerStack.filter((item) => item !== zIndex)
}

export function resetLayerStack(): void {
  activeLayerStack = []
}

export function useLayerZIndex(open: boolean, base = BASE_LAYER_Z_INDEX): number {
  const [zIndex, setZIndex] = React.useState(base)

  React.useEffect(() => {
    if (!open) return
    const next = acquireLayerZIndex(base)
    setZIndex(next)
    return () => {
      releaseLayerZIndex(next)
    }
  }, [open, base])

  return zIndex
}

export function getLayerState(open: boolean): LayerState {
  return open ? "open" : "closed"
}

export function getLayerSideClass(side: LayerSide) {
  const classes: Record<LayerSide, string> = {
    center: "items-center justify-center p-4",
    bottom: "bottom-0 items-end justify-center",
    top: "top-0 items-start justify-center",
    left: "left-0 items-center justify-start",
    right: "right-0 items-center justify-end"
  }
  return classes[side]
}

export function getLayerAnimationClass(side: LayerSide, animated = true) {
  if (!animated) return undefined
  const classes: Record<LayerSide, string> = {
    center: "vekui-layer-center",
    bottom: "vekui-layer-bottom",
    top: "vekui-layer-top",
    left: "vekui-layer-left",
    right: "vekui-layer-right"
  }
  return classes[side]
}

export type LayerRootProps = BoxProps & {
  animated?: boolean
  open?: boolean
  side?: LayerSide
  zIndex?: number
}

function LayerRoot({
  animated = true,
  className,
  open = true,
  side = "center",
  style,
  zIndex,
  ...props
}: LayerRootProps) {
  if (!open) return null
  const mergedStyle =
    zIndex !== undefined ? { zIndex, ...(typeof style === "object" ? style : {}) } : style

  const element = (
    <Box
      className={cn("fixed inset-0 z-[900] flex h-screen w-screen", getLayerSideClass(side), className)}
      catchMove={true}
      data-animated={animated ? "true" : "false"}
      data-side={side}
      data-state={getLayerState(open)}
      style={mergedStyle}
      {...props}
    />
  )

  if (layerHostCount > 0) {
    return <LayerPortalBridge node={element} />
  }

  return element
}

export type LayerBackdropProps = PressableProps & {
  animated?: boolean
  dismissible?: boolean
  onDismiss?: () => void
}

function LayerBackdrop({
  animated = true,
  className,
  dismissible = true,
  onClick,
  onDismiss,
  ...props
}: LayerBackdropProps) {
  return (
    <Pressable
      className={cn(
        "absolute inset-0 vekui-backdrop",
        animated && "vekui-layer-backdrop",
        className
      )}
      catchMove={true}
      data-dismissible={dismissible ? "true" : "false"}
      data-slot="layer-backdrop"
      onClick={(event) => {
        onClick?.(event)
        if (dismissible) {
          onDismiss?.()
        }
      }}
      {...props}
    />
  )
}

export type LayerContentProps = BoxProps & {
  animated?: boolean
  safeArea?: boolean
  side?: LayerSide
  zIndex?: number
}

function LayerContent({
  animated = true,
  className,
  safeArea = true,
  side = "center",
  style,
  zIndex,
  ...props
}: LayerContentProps) {
  const mergedStyle =
    zIndex !== undefined ? { zIndex, ...(typeof style === "object" ? style : {}) } : style

  return (
    <Box
      className={cn(
        "relative z-[910] max-w-full bg-popover text-popover-foreground shadow-lg",
        getLayerAnimationClass(side, animated),
        side === "center" && "w-full rounded-xl border border-border",
        side === "bottom" &&
          cn(
            "w-full rounded-t-2xl border-t border-border",
            safeArea && "pb-[calc(env(safe-area-inset-bottom)+16rpx)]"
          ),
        side === "top" &&
          cn(
            "w-full rounded-b-2xl border-b border-border",
            safeArea && "pt-[calc(env(safe-area-inset-top)+96rpx)]"
          ),
        side === "left" &&
          cn(
            "h-full w-[80vw] border-r border-border",
            safeArea && "pt-[calc(env(safe-area-inset-top)+96rpx)] pb-[calc(env(safe-area-inset-bottom)+24rpx)]"
          ),
        side === "right" &&
          cn(
            "h-full w-[80vw] border-l border-border",
            safeArea && "pt-[calc(env(safe-area-inset-top)+96rpx)] pb-[calc(env(safe-area-inset-bottom)+24rpx)]"
          ),
        className
      )}
      catchMove={true}
      data-animated={animated ? "true" : "false"}
      data-safe-area={safeArea ? "true" : "false"}
      data-side={side}
      data-slot="layer-content"
      style={mergedStyle}
      {...props}
    />
  )
}

export const Layer = {
  Root: LayerRoot,
  Backdrop: LayerBackdrop,
  Content: LayerContent
}
