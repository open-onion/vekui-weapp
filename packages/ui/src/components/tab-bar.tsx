import { cn } from "../lib/cn"
import { createStrictContext } from "../lib/create-strict-context"
import { useControllableState } from "../lib/use-controllable-state"
import { Box, Pressable, Text, type BoxProps, type PressableProps } from "../primitives"
import { Icon, type LucideIconName } from "./icon"

export type TabBarItemState = "active" | "inactive"

export function getTabBarItemState(value: string, selectedValue: string | undefined): TabBarItemState {
  return value === selectedValue ? "active" : "inactive"
}

export type TabBarProps = BoxProps & {
  defaultValue?: string
  onValueChange?: (value: string) => void
  safeArea?: boolean
  value?: string
}

type TabBarContextValue = {
  setValue: (value: string) => void
  value?: string
}

const [TabBarProvider, useTabBarContext] = createStrictContext<TabBarContextValue>("TabBar")

export function TabBar({
  children,
  className,
  defaultValue,
  onValueChange,
  safeArea = true,
  value,
  ...props
}: TabBarProps) {
  const [currentValue, setValue] = useControllableState({
    value,
    defaultValue: defaultValue ?? "",
    onChange: onValueChange
  })

  return (
    <TabBarProvider value={{ value: currentValue, setValue }}>
      <Box
        className={cn(
          "border-t border-border bg-card",
          safeArea && "pb-[env(safe-area-inset-bottom)]",
          className
        )}
        data-value={currentValue}
        {...props}
      >
        <Box className="flex h-[84rpx] w-full flex-row items-center">{children}</Box>
      </Box>
    </TabBarProvider>
  )
}

export type TabBarItemProps = PressableProps & {
  icon?: LucideIconName
  label?: string
  value: string
}

export function TabBarItem({
  className,
  icon,
  label,
  onClick,
  value,
  ...props
}: TabBarItemProps) {
  const context = useTabBarContext()
  const state = getTabBarItemState(value, context.value)
  const active = state === "active"

  return (
    <Pressable
      className={cn(
        "flex h-full flex-1 flex-col items-center justify-center gap-0.5 text-muted-foreground",
        active && "text-primary",
        className
      )}
      data-state={state}
      onClick={(event) => {
        onClick?.(event)
        context.setValue(value)
      }}
      {...props}
    >
      {icon ? <Icon name={icon} size="xs" tone={active ? "primary" : "muted"} /> : null}
      <Text className={cn("text-[20rpx] leading-none", active ? "font-medium text-primary" : "text-muted-foreground")}>
        {label ?? value}
      </Text>
    </Pressable>
  )
}
