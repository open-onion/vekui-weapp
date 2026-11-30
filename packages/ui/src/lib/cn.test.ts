import { describe, expect, it } from "vitest"

import { cn } from "./cn"

describe("cn", () => {
  it("preserves rpx arbitrary font sizes alongside text color utilities", () => {
    const merged = cn("text-[22rpx]", "bg-primary text-primary-foreground")
    expect(merged).toContain("text-[22rpx]")
    expect(merged).toContain("text-primary-foreground")
  })

  it("merges rpx font sizes against standard Tailwind font-size utilities", () => {
    expect(cn("text-sm", "text-[22rpx]")).toBe("text-[22rpx]")
    expect(cn("text-[22rpx]", "text-xs")).toBe("text-xs")
  })
})
