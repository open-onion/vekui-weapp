import { cn } from "../lib/cn"
import { createStrictContext } from "../lib/create-strict-context"
import { useControllableState } from "../lib/use-controllable-state"
import { Box, Pressable, Text, type BoxProps, type PressableProps } from "../primitives"

export type DropdownMenuState = "open" | "closed"
export type DropdownMenuPlacement = "top" | "bottom" | "left" | "right"

export function getDropdownMenuState(open: boolean): DropdownMenuState {
  return open ? "open" : "closed"
}

type DropdownMenuContextValue = {
  closeOnOutsideClick: boolean
  floating: boolean
  open: boolean
  placement: DropdownMenuPlacement
  setOpen: (open: boolean) => void
}

const [DropdownMenuProvider, useDropdownMenuContext] =
  createStrictContext<DropdownMenuContextValue>("DropdownMenu")

export type DropdownMenuRootProps = BoxProps & {
  closeOnOutsideClick?: boolean
  defaultOpen?: boolean
  floating?: boolean
  onOpenChange?: (open: boolean) => void
  open?: boolean
  placement?: DropdownMenuPlacement
}

function DropdownMenuRoot({
  className,
  closeOnOutsideClick = true,
  defaultOpen = false,
  floating = true,
  onOpenChange,
  open,
  placement = "bottom",
  ...props
}: DropdownMenuRootProps) {
  const [currentOpen, setOpen] = useControllableState({
    value: open,
    defaultValue: defaultOpen,
    onChange: onOpenChange
  })

  return (
    <DropdownMenuProvider value={{ closeOnOutsideClick, floating, open: currentOpen, placement, setOpen }}>
      <Box
        className={cn("relative", className)}
        data-placement={placement}
        data-state={getDropdownMenuState(currentOpen)}
        {...props}
      />
    </DropdownMenuProvider>
  )
}

export type DropdownMenuTriggerProps = PressableProps

function DropdownMenuTrigger({ className, onClick, ...props }: DropdownMenuTriggerProps) {
  const context = useDropdownMenuContext()

  return (
    <Pressable
      className={cn("flex min-h-[68rpx] flex-row items-center", className)}
      data-state={getDropdownMenuState(context.open)}
      onClick={(event) => {
        onClick?.(event)
        context.setOpen(!context.open)
      }}
      {...props}
    />
  )
}

export type DropdownMenuContentProps = BoxProps

function DropdownMenuContent({ className, ...props }: DropdownMenuContentProps) {
  const context = useDropdownMenuContext()
  if (!context.open) return null

  return (
    <>
      {context.closeOnOutsideClick ? (
        <Pressable
          className="fixed inset-0 z-[800]"
          data-role="dropdown-menu-backdrop"
          onClick={() => context.setOpen(false)}
        />
      ) : null}
      <Box
        className={cn(
          "z-[810] overflow-hidden rounded-lg border border-border bg-background text-foreground shadow-md vekui-layer-center",
          context.floating
            ? cn("absolute left-0 min-w-[260rpx]", context.placement === "top" ? "bottom-full mb-1.5" : "top-full mt-1.5")
            : cn("relative", context.placement === "top" ? "mb-1.5" : "mt-1.5"),
          className
        )}
        data-placement={context.placement}
        data-state={getDropdownMenuState(context.open)}
        {...props}
      />
    </>
  )
}

export type DropdownMenuItemProps = PressableProps & {
  destructive?: boolean
  onSelect?: (value: string) => void
  value: string
}

function DropdownMenuItem({
  children,
  className,
  destructive,
  disabled,
  onClick,
  onSelect,
  value,
  ...props
}: DropdownMenuItemProps) {
  const context = useDropdownMenuContext()

  return (
    <Pressable
      className={cn(
        "flex min-h-[88rpx] flex-row items-center px-3 active:bg-muted",
        destructive ? "text-destructive" : "text-foreground",
        disabled && "text-muted-foreground opacity-70",
        className
      )}
      data-destructive={destructive ? "" : undefined}
      data-disabled={disabled ? "true" : undefined}
      data-value={value}
      disabled={disabled}
      onClick={(event) => {
        onClick?.(event)
        if (disabled) return
        onSelect?.(value)
        context.setOpen(false)
      }}
      {...props}
    >
      {typeof children === "string" ? (
        <Text
          className={cn(
            "text-sm",
            disabled ? "text-muted-foreground" : destructive ? "text-destructive" : "text-foreground"
          )}
        >
          {children}
        </Text>
      ) : (
        children
      )}
    </Pressable>
  )
}

export const DropdownMenu = {
  Root: DropdownMenuRoot,
  Trigger: DropdownMenuTrigger,
  Content: DropdownMenuContent,
  Item: DropdownMenuItem
}
