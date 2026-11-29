export type VekuiSize = "sm" | "default" | "md" | "lg"
export type NormalizedSize = "sm" | "md" | "lg"

export function normalizeSize(size?: VekuiSize): NormalizedSize {
  if (size === "sm" || size === "lg") return size
  return "md"
}

export const CONTROL_HEIGHT_CLASSES: Record<NormalizedSize, string> = {
  sm: "h-[56rpx] px-2.5 text-[22rpx]",
  md: "h-[64rpx] px-3 text-xs",
  lg: "h-[76rpx] px-3.5 text-sm"
}

export const CONTROL_MIN_HEIGHT_CLASSES: Record<NormalizedSize, string> = {
  sm: "min-h-[56rpx] px-2.5 py-1 text-[22rpx]",
  md: "min-h-[64rpx] px-3 py-1.5 text-xs",
  lg: "min-h-[76rpx] px-3.5 py-2 text-sm"
}

export const SURFACE_SIZE_CLASSES: Record<NormalizedSize, string> = {
  sm: "px-2.5 py-1.5 gap-1.5",
  md: "px-3 py-2 gap-2",
  lg: "px-3.5 py-2.5 gap-2.5"
}

export const TEXT_SIZE_CLASSES: Record<NormalizedSize, string> = {
  sm: "text-[22rpx]",
  md: "text-xs",
  lg: "text-sm"
}

export const BADGE_SIZE_CLASSES: Record<NormalizedSize, string> = {
  sm: "px-1.5 py-0.5 text-[20rpx]",
  md: "px-2 py-0.5 text-[22rpx]",
  lg: "px-2.5 py-1 text-xs"
}

export const AVATAR_SIZE_CLASSES: Record<NormalizedSize, string> = {
  sm: "size-[56rpx]",
  md: "size-[72rpx]",
  lg: "size-[96rpx]"
}

export const CHECK_CONTROL_SIZE_CLASSES: Record<NormalizedSize, string> = {
  sm: "size-[32rpx]",
  md: "size-[36rpx]",
  lg: "size-[42rpx]"
}

export const COMPONENT_ICON_SIZE: Record<NormalizedSize, "xs" | "sm" | "default"> = {
  sm: "xs",
  md: "sm",
  lg: "default"
}
