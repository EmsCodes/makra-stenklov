import { describe, expect, it } from "vitest"

import { cn } from "./utils"

describe("cn", () => {
  it("slår sammen klasser", () => {
    expect(cn("px-2", "py-1")).toBe("px-2 py-1")
  })

  it("lar senere Tailwind-klasser vinne", () => {
    expect(cn("px-2", "px-4")).toBe("px-4")
  })

  it("ignorerer falske verdier", () => {
    const isActive = false as boolean
    expect(cn("a", isActive && "b", undefined, null, "c")).toBe("a c")
  })
})
