import { cn } from "../lib/cn"
import { createStrictContext } from "../lib/create-strict-context"
import { useControllableState } from "../lib/use-controllable-state"
import { Box, Pressable, type BoxProps, type PressableProps } from "../primitives"

export type PopoverState = "open" | "closed"
export type PopoverPlacement = "top" | "bottom" | "left" | "right"

export function getPopoverState(open: boolean): PopoverState {
  return open ? "open" : "closed"
}

type PopoverContextValue = {
  closeOnOutsideClick: boolean
  open: boolean
  placement: PopoverPlacement
  setOpen: (open: boolean) => void
  showBackdrop: boolean
}

const [PopoverProvider, usePopoverContext] = createStrictContext<PopoverContextValue>("Popover")

export type PopoverRootProps = BoxProps & {
  closeOnOutsideClick?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  open?: boolean
  placement?: PopoverPlacement
  showBackdrop?: boolean
}

function PopoverRoot({
  className,
  closeOnOutsideClick = true,
  defaultOpen = false,
  onOpenChange,
  open,
  placement = "bottom",
  showBackdrop = false,
  ...props
}: PopoverRootProps) {
  const [currentOpen, setOpen] = useControllableState({
    value: open,
    defaultValue: defaultOpen,
    onChange: onOpenChange
  })

  return (
    <PopoverProvider value={{ closeOnOutsideClick, open: currentOpen, placement, setOpen, showBackdrop }}>
      <Box
        className={cn("relative", currentOpen && "z-[805]", className)}
        data-placement={placement}
        data-state={getPopoverState(currentOpen)}
        {...props}
      />
    </PopoverProvider>
  )
}

export type PopoverTriggerProps = PressableProps

function PopoverTrigger({ className, onClick, ...props }: PopoverTriggerProps) {
  const context = usePopoverContext()
  return (
    <Pressable
      className={cn("flex min-h-[64rpx] flex-row items-center", className)}
      data-state={getPopoverState(context.open)}
      onClick={(event) => {
        onClick?.(event)
        context.setOpen(!context.open)
      }}
      {...props}
    />
  )
}

export type PopoverContentProps = BoxProps

const popoverPlacementClasses: Record<PopoverPlacement, string> = {
  bottom: "left-0 top-full mt-1.5",
  top: "left-0 bottom-full mb-1.5",
  right: "left-full top-0 ml-1.5",
  left: "right-full top-0 mr-1.5"
}

function PopoverContent({ className, ...props }: PopoverContentProps) {
  const context = usePopoverContext()
  if (!context.open) return null

  return (
    <>
      {context.closeOnOutsideClick ? (
        <Pressable
          className={cn("fixed inset-0 z-[800]", context.showBackdrop && "vekui-backdrop")}
          data-role="popover-backdrop"
          onClick={() => context.setOpen(false)}
        />
      ) : null}
      <Box
        className={cn(
          "absolute z-[810] min-w-[240rpx] rounded-lg border border-border bg-popover p-2.5 text-popover-foreground vekui-shadow vekui-layer-center",
          popoverPlacementClasses[context.placement],
          className
        )}
        data-placement={context.placement}
        data-state={getPopoverState(context.open)}
        {...props}
      />
    </>
  )
}

export const Popover = {
  Root: PopoverRoot,
  Trigger: PopoverTrigger,
  Content: PopoverContent
}
