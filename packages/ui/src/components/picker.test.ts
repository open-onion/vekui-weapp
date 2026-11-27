import * as React from "react"
import { create } from "react-test-renderer"
import { describe, expect, it } from "vitest"

import source from "./picker.tsx?raw"
import { Picker, PickerTrigger, getPickerLabel } from "./picker"
import { expectMiniProgramSafeSource, findByHostType, getClassName } from "../test/component-test-utils"

describe("Picker", () => {
  it("maps selected value to native selector state and range", () => {
    const options = [
      { label: "Alpha", value: "a" },
      { label: "Beta", value: "b" }
    ]
    const tree = create(React.createElement(Picker, { options, value: "b" }))
    const picker = findByHostType(tree.root, "Picker")

    expect(getPickerLabel(options, "b")).toBe("Beta")
    expect(getPickerLabel(options, undefined, "Choose")).toBe("Choose")
    expect(picker.props["data-state"]).toBe("selected")
    expect(picker.props.mode).toBe("selector")
    expect(picker.props.range).toEqual(["Alpha", "Beta"])
    expect(picker.props.value).toBe(1)
  })

  it("uses tokenized trigger and Taro Picker safely", () => {
    expect(getClassName(PickerTrigger({}))).toContain("border-input")
    expect(getClassName(PickerTrigger({}))).toContain("bg-background")
    expect(source).toContain("../primitives/taro")
    expectMiniProgramSafeSource(source)
  })
})
