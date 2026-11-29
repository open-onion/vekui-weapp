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
  showBackdrop = true,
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
        className={cn("relative", className)}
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
      className={cn("flex min-h-[88rpx] flex-row items-center", className)}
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
          "relative z-[810] rounded-lg border border-border bg-popover p-3 text-popover-foreground shadow-md vekui-layer-center",
          context.placement === "top" ? "mb-2" : "mt-2",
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
