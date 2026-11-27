# vekui/weapp 95-Component Refactor Inventory

Generated from `packages/ui/src/components/*.tsx` (excluding test files).

## Summary

- Total public component files: **95**
- Components directly importing `@tarojs/*`: **15** (avatar.tsx, button.tsx, carousel.tsx, date-picker.tsx, form.tsx, icon.tsx, image-picker.tsx, image.tsx, native-select.tsx, picker-view.tsx, picker.tsx, range.tsx, scroll-area.tsx, select.tsx, slider.tsx)
- Components using `Layer`: **8** (action-sheet.tsx, alert-dialog.tsx, curtain.tsx, dialog.tsx, float-layout.tsx, modal.tsx, sheet.tsx, sidebar.tsx)
- Components with hardcoded `rpx` values: **82**

### Classification Tier Counts

| Tier | Count |
| --- | ---: |
| P0-Blocked | 14 |
| P1-Fake-or-Thin | 24 |
| P2-Alias-or-Duplicate | 7 |
| Solid-Needs-Polish | 50 |

## Primitives

| File | Bytes | Direct `@tarojs/*` | Hardcoded `rpx` |
| --- | ---: | :---: | ---: |
| `box.tsx` | 242 | Yes | 0 |
| `index.ts` | 102 | No | 0 |
| `input-base.tsx` | 521 | Yes | 0 |
| `layer.test.ts` | 1363 | No | 0 |
| `layer.tsx` | 2308 | No | 0 |
| `pressable.tsx` | 553 | Yes | 0 |
| `text.tsx` | 265 | Yes | 0 |

## All 95 Components

| # | File | Bytes | Lines | `@tarojs/*` | `Layer` | `rpx` | Tier |
| ---: | --- | ---: | ---: | :---: | :---: | ---: | --- |
| 1 | `accordion.tsx` | 3565 | 136 | No | No | 2 | Solid-Needs-Polish |
| 2 | `action-sheet.tsx` | 2897 | 94 | No | Yes | 2 | P0-Blocked |
| 3 | `activity-indicator.tsx` | 621 | 21 | No | No | 2 | P2-Alias-or-Duplicate |
| 4 | `alert-dialog.tsx` | 4836 | 168 | No | Yes | 2 | P0-Blocked |
| 5 | `alert.tsx` | 1216 | 41 | No | No | 1 | Solid-Needs-Polish |
| 6 | `article.tsx` | 1380 | 47 | No | No | 1 | Solid-Needs-Polish |
| 7 | `aspect-ratio.tsx` | 1021 | 40 | No | No | 0 | Solid-Needs-Polish |
| 8 | `avatar.tsx` | 1334 | 47 | Yes | No | 2 | P0-Blocked |
| 9 | `badge.tsx` | 855 | 28 | No | No | 1 | Solid-Needs-Polish |
| 10 | `breadcrumb.tsx` | 964 | 38 | No | No | 1 | Solid-Needs-Polish |
| 11 | `button-group.tsx` | 1048 | 39 | No | No | 2 | Solid-Needs-Polish |
| 12 | `button.tsx` | 1916 | 71 | Yes | No | 2 | P0-Blocked |
| 13 | `calendar.tsx` | 3072 | 105 | No | No | 1 | P1-Fake-or-Thin |
| 14 | `card.tsx` | 1115 | 34 | No | No | 0 | Solid-Needs-Polish |
| 15 | `carousel.tsx` | 826 | 35 | Yes | No | 1 | P0-Blocked |
| 16 | `chart.tsx` | 1480 | 51 | No | No | 1 | P1-Fake-or-Thin |
| 17 | `checkbox.tsx` | 2162 | 69 | No | No | 3 | Solid-Needs-Polish |
| 18 | `collapsible.tsx` | 2366 | 91 | No | No | 2 | Solid-Needs-Polish |
| 19 | `combobox.tsx` | 3412 | 114 | No | No | 2 | P1-Fake-or-Thin |
| 20 | `command.tsx` | 2518 | 100 | No | No | 2 | Solid-Needs-Polish |
| 21 | `context-menu.tsx` | 3577 | 148 | No | No | 2 | P1-Fake-or-Thin |
| 22 | `countdown.tsx` | 865 | 31 | No | No | 0 | Solid-Needs-Polish |
| 23 | `curtain.tsx` | 1688 | 65 | No | Yes | 1 | P0-Blocked |
| 24 | `data-list.tsx` | 1638 | 60 | No | No | 1 | Solid-Needs-Polish |
| 25 | `data-table.tsx` | 2023 | 80 | No | No | 0 | Solid-Needs-Polish |
| 26 | `date-picker.tsx` | 2751 | 106 | Yes | No | 1 | P1-Fake-or-Thin |
| 27 | `dialog.tsx` | 3703 | 141 | No | Yes | 1 | P0-Blocked |
| 28 | `direction.tsx` | 637 | 28 | No | No | 0 | Solid-Needs-Polish |
| 29 | `divider.tsx` | 837 | 30 | No | No | 1 | P2-Alias-or-Duplicate |
| 30 | `drawer.tsx` | 581 | 23 | No | No | 0 | P2-Alias-or-Duplicate |
| 31 | `dropdown-menu.tsx` | 3610 | 148 | No | No | 2 | P1-Fake-or-Thin |
| 32 | `empty.tsx` | 573 | 17 | No | No | 0 | Solid-Needs-Polish |
| 33 | `fab.tsx` | 788 | 24 | No | No | 3 | Solid-Needs-Polish |
| 34 | `field.tsx` | 1287 | 46 | No | No | 2 | Solid-Needs-Polish |
| 35 | `flex.tsx` | 1280 | 58 | No | No | 1 | Solid-Needs-Polish |
| 36 | `float-layout.tsx` | 1490 | 54 | No | Yes | 1 | P0-Blocked |
| 37 | `form.tsx` | 1144 | 47 | Yes | No | 0 | P0-Blocked |
| 38 | `grid.tsx` | 1202 | 43 | No | No | 1 | Solid-Needs-Polish |
| 39 | `hover-card.tsx` | 2741 | 100 | No | No | 1 | P1-Fake-or-Thin |
| 40 | `icon.tsx` | 5015 | 133 | Yes | No | 6 | P1-Fake-or-Thin |
| 41 | `image-picker.tsx` | 1470 | 58 | Yes | No | 2 | P1-Fake-or-Thin |
| 42 | `image.tsx` | 1053 | 48 | Yes | No | 1 | P0-Blocked |
| 43 | `indexes.tsx` | 1735 | 57 | No | No | 3 | Solid-Needs-Polish |
| 44 | `input-group.tsx` | 1362 | 48 | No | No | 2 | Solid-Needs-Polish |
| 45 | `input-number.tsx` | 2161 | 71 | No | No | 7 | P1-Fake-or-Thin |
| 46 | `input-otp.tsx` | 1127 | 36 | No | No | 2 | P1-Fake-or-Thin |
| 47 | `input.tsx` | 733 | 25 | No | No | 1 | Solid-Needs-Polish |
| 48 | `item.tsx` | 2358 | 85 | No | No | 4 | Solid-Needs-Polish |
| 49 | `kbd.tsx` | 616 | 22 | No | No | 2 | Solid-Needs-Polish |
| 50 | `label.tsx` | 557 | 23 | No | No | 1 | Solid-Needs-Polish |
| 51 | `list.tsx` | 1285 | 53 | No | No | 1 | Solid-Needs-Polish |
| 52 | `load-more.tsx` | 1035 | 36 | No | No | 2 | Solid-Needs-Polish |
| 53 | `loading.tsx` | 575 | 20 | No | No | 1 | P2-Alias-or-Duplicate |
| 54 | `menubar.tsx` | 3856 | 149 | No | No | 2 | Solid-Needs-Polish |
| 55 | `message.tsx` | 1128 | 31 | No | No | 0 | P1-Fake-or-Thin |
| 56 | `modal.tsx` | 2763 | 101 | No | Yes | 2 | P2-Alias-or-Duplicate |
| 57 | `native-select.tsx` | 3098 | 101 | Yes | No | 1 | P0-Blocked |
| 58 | `nav-bar.tsx` | 1100 | 34 | No | No | 3 | Solid-Needs-Polish |
| 59 | `navigation-menu.tsx` | 3679 | 129 | No | No | 1 | Solid-Needs-Polish |
| 60 | `notice-bar.tsx` | 723 | 23 | No | No | 1 | Solid-Needs-Polish |
| 61 | `pagination.tsx` | 1434 | 51 | No | No | 3 | Solid-Needs-Polish |
| 62 | `picker-view.tsx` | 1228 | 40 | Yes | No | 2 | P1-Fake-or-Thin |
| 63 | `picker.tsx` | 1645 | 60 | Yes | No | 1 | P1-Fake-or-Thin |
| 64 | `popover.tsx` | 2139 | 85 | No | No | 1 | P1-Fake-or-Thin |
| 65 | `progress.tsx` | 623 | 25 | No | No | 1 | Solid-Needs-Polish |
| 66 | `radio-group.tsx` | 3080 | 119 | No | No | 1 | Solid-Needs-Polish |
| 67 | `range.tsx` | 1724 | 58 | Yes | No | 1 | P1-Fake-or-Thin |
| 68 | `rate.tsx` | 1536 | 57 | No | No | 2 | P1-Fake-or-Thin |
| 69 | `resizable.tsx` | 1716 | 71 | No | No | 2 | P1-Fake-or-Thin |
| 70 | `safe-area.tsx` | 644 | 19 | No | No | 0 | Solid-Needs-Polish |
| 71 | `scroll-area.tsx` | 443 | 17 | Yes | No | 0 | P0-Blocked |
| 72 | `search-bar.tsx` | 1579 | 57 | No | No | 4 | Solid-Needs-Polish |
| 73 | `segmented-control.tsx` | 2338 | 86 | No | No | 5 | Solid-Needs-Polish |
| 74 | `select.tsx` | 3020 | 101 | Yes | No | 1 | P1-Fake-or-Thin |
| 75 | `separator.tsx` | 462 | 24 | No | No | 0 | P2-Alias-or-Duplicate |
| 76 | `sheet.tsx` | 2652 | 98 | No | Yes | 1 | P0-Blocked |
| 77 | `sidebar.tsx` | 4472 | 159 | No | Yes | 2 | P0-Blocked |
| 78 | `skeleton.tsx` | 235 | 7 | No | No | 0 | Solid-Needs-Polish |
| 79 | `slider.tsx` | 844 | 37 | Yes | No | 1 | P1-Fake-or-Thin |
| 80 | `sonner.tsx` | 2256 | 91 | No | No | 2 | P1-Fake-or-Thin |
| 81 | `spinner.tsx` | 399 | 18 | No | No | 2 | P2-Alias-or-Duplicate |
| 82 | `steps.tsx` | 2649 | 93 | No | No | 6 | Solid-Needs-Polish |
| 83 | `swipe-action.tsx` | 1651 | 62 | No | No | 1 | P1-Fake-or-Thin |
| 84 | `switch.tsx` | 1227 | 46 | No | No | 5 | Solid-Needs-Polish |
| 85 | `tab-bar.tsx` | 2361 | 86 | No | No | 2 | Solid-Needs-Polish |
| 86 | `table.tsx` | 1217 | 47 | No | No | 1 | Solid-Needs-Polish |
| 87 | `tabs.tsx` | 3542 | 145 | No | No | 6 | Solid-Needs-Polish |
| 88 | `tag.tsx` | 1185 | 43 | No | No | 1 | Solid-Needs-Polish |
| 89 | `textarea.tsx` | 794 | 25 | No | No | 2 | Solid-Needs-Polish |
| 90 | `timeline.tsx` | 1993 | 71 | No | No | 5 | Solid-Needs-Polish |
| 91 | `toast.tsx` | 2439 | 80 | No | No | 2 | P1-Fake-or-Thin |
| 92 | `toggle-group.tsx` | 2105 | 84 | No | No | 3 | Solid-Needs-Polish |
| 93 | `toggle.tsx` | 1256 | 50 | No | No | 2 | Solid-Needs-Polish |
| 94 | `tooltip.tsx` | 2154 | 86 | No | No | 1 | P1-Fake-or-Thin |
| 95 | `typography.tsx` | 952 | 31 | No | No | 5 | Solid-Needs-Polish |
