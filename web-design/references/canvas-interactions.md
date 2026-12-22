# Infinite canvas navigation, smart guides and marquee selection

For a web whiteboard, diagram editor or file grid. Start by deciding what owns a drag. A handle resizes, an object moves, empty space selects in selection mode, and the hand tool pans. Keep a selected group intact on press until release distinguishes a click from a move. Exclude controls and scrollbars. In a file grid leave one-finger scrolling available. Preserve normal page scrolling outside an active board and native editing inside a text block. For drawing a generative scene see `creative-coding`.

## Keep the point under the cursor

Use one camera for drawing and hit testing. For a flat board with uniform positive zoom, work per axis in the viewport's **local CSS pixels**. Account for the viewport's offset and any outer scale first. For rotated or nested transforms use the inverse of the full transform.

1. Draw with `screen = pan + zoom × world`. At the start of a zoom, recover `anchor = (pointer − pan) / zoom`.
2. Clamp the new zoom to the supported range. Set `newPan = newPointer − newZoom × anchor`. For wheel zoom keep the same pointer. For a moving pinch use the old and new midpoints. For a zoom button use the centre of the usable view.
3. Check a point away from the origin. At pan 40 and zoom 2, a pointer at 140 is over world 50. At zoom 3, pan must become −10. Repeat near the zoom limits. If the object slips, check whether the pan calculation used the requested zoom before clamping.
4. For fit-to-selection, subtract open panels and padding from the view. Choose the smaller available-to-selection dimension ratio, clamp it and map the selection centre to the remaining rectangle's centre. Handle an empty selection explicitly and ignore a zero extent when fitting a line. Offer fit-all to recover from a lost view.

A custom pen or crop cursor must hit at its visible tip. Keep the hotspot at the input position even if the surrounding shape eases. Size handles and guide labels in screen space. Exclude the drawn cursor, guides and their labels from hit testing. Resize handles must still accept pointer input. At minimum and maximum zoom, place a dot and drag a handle where a guide crosses it. Restore the system pointer for text, forced colors, non-mouse input on hybrid devices and failed initialization.

## Snapping that lets go

Use guides for freely positioned items. In a stack, show a reorder insertion line instead.

- **Keep two positions.** Compute the unsnapped box from the original box plus current world pointer minus starting world pointer. Render a corrected box, but keep the raw position for the next move. Feeding the correction back into the next delta can trap the box on a guide.
- **Measure in screen space.** For example, Karasakal tries 6 CSS px to engage and 8 to release a mouse snap. At 25% zoom those are 24 and 32 world units. At 400% they are 1.5 and 2. Extend the threshold for the held candidate alone. A slow pull should escape without a flick.
- **Explain the correction.** Compare visible siblings and parent bounds, excluding the moving group. Cache edges and centres for the gesture, refreshing when geometry, parent or visible area changes. Pick a candidate per free axis. Within an overlapping row or column, consider both centring in a gap and extending an existing run. Draw the winning guide through the aligned items. For an ordinary resize move the grabbed edge and hold the opposite edge fixed.
- **Give precise control.** Offer a snap toggle, exact nudges and editable coordinates. Recompute on modifier changes even under a stationary pointer. Escape or cancellation restores the starting geometry. Commit the drop as one undoable edit.

## Drag to select in a grid or on a board

Save the selected IDs at press time as **base**. Anchor the rectangle in content coordinates. Normalize the two corners so dragging up and left works. Compare items and rectangle in the same space, using model geometry for virtualized items. Skip locked and hidden objects. Decide whether touching counts or the whole item must fit. A rotated outline can leave empty corners inside its bounding box.

| Mode | Result from the current hits |
| --- | --- |
| Replace | Hits |
| Add | Union of base and hits |
| Toggle | Symmetric difference of base and hits |
| Cancel | Base |

For example, start with A and B selected. Sweeping over B and C in toggle mode gives A and C. Retract to C alone and B returns. Reapplying toggle to the last frame would flip stationary hits repeatedly.

Capture the pointer so a release outside ends the drag. Arm an edge after movement toward it. Near that edge, advance the owning scroller or pan the camera on a frame loop **while the pointer is still**. Keep the original content anchor fixed, convert the current pointer again and refresh hits after scrolling. Clamp the rectangle to finite content bounds so it cannot extend the scroll area. Stop scrolling at the limit, on release or on cancellation. Try reversing across the start, changing mode mid-drag and cancelling after autoscroll. Keep the count out of the layout until release so rows stay under the pointer.

## Equivalent controls

Provide keyboard access and a single-pointer route without dragging. Examples include checkboxes and a bulk action, move-to controls, alignment commands and zoom buttons. Give objects a navigable list or inspector and announce the settled result. See [web-accessibility.md](web-accessibility.md) for drag exceptions and focus, `design-craft` (component-details) for keyboard selection models and [gestures](web-animation-design/gestures.md) for pan momentum. A precise placement ends at the drop point.

Adapted from Karasakal's canvas-navigation, cursor-craft, smart-guides and marquee-select. See [sources.md](sources.md) for the pin. Compare Konva's [pointer zoom](https://konvajs.org/docs/sandbox/Zooming_Relative_To_Pointer.html), [alignment guides](https://konvajs.org/docs/sandbox/Objects_Snapping.html) and [selection rectangle](https://konvajs.org/docs/select_and_transform/Basic_demo.html). The thresholds and selection modes are adjustable design choices.
