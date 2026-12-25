# Interactive data tables

Use a native table for reading and comparing records, including sortable reports with links, checkboxes or occasional row actions. Choose an interactive grid when people need cell navigation or spreadsheet editing and the product can supply the keyboard model. Compare the APG [sortable table](https://www.w3.org/WAI/ARIA/apg/patterns/table/examples/sortable-table/) and [grid pattern](https://www.w3.org/WAI/ARIA/apg/patterns/grid/).

## Keep the action attached to the record

- **Sort.** Put a button in the sortable header. For single-column sorting, put `aria-sort` on the active header cell and move it with the sort. If clearing sort is offered, specify the restored order. Sort the underlying values before pagination. With server data, send the sort with the query and accept the response for the current query. Sorting the loaded page alone can hide the largest value on the next page.
- **Open.** Give the row a real destination link. A larger row click area is optional. Exclude nested controls, labels, modified clicks, drags and presses that select text or clear an existing selection. Try dragging across an invoice number to copy it and activating the checkbox label. Neither should open the invoice. Expose actions on keyboard focus and without hover on touch.
- **Edit.** Keep the active record ID and column key across sorting and refresh. In a grid, distinguish moving between cells from operating the control inside one. Let editing own the caret keys. Give an open nested menu first use of Escape. Provide a way to cancel and return to cell navigation. Test an edit that changes the sort key. Follow that record or announce where it went if it leaves the filter.
- **Refresh.** Keep applicable rows visible and indicate updating. When changing queries, identify any retained results as previous and prevent acting on them as the new set. Distinguish failure with stale data, initial failure, no records and no matches. See `design-craft` (component-details) for empty states and [web-performance.md](web-performance.md) for loading.

## Make the selection scope explicit

1. Track stable IDs, including the range anchor. Resolve a range in the current displayed order. If its anchor disappeared, establish a new one. For keyboard models see `design-craft` (component-details → Selecting many rows).
2. Label a page checkbox by scope. Its unchecked, mixed and checked states reflect the eligible rows on that page. Show the total selected separately, including any off-page selection.
3. Offer expansion explicitly. After “25 on this page selected”, offer “Select all 840 matches” if the backend supports it. For live membership retain the filter and exclusions. To freeze membership, capture IDs or use a server snapshot token. Deselect one row and the action should cover 839. State whether membership is frozen or evaluated at execution if records can change.
4. On filter change, clear the old scope or expose it for review. An action should describe the same set it submits. Before removing focused rows choose a surviving destination per [web-accessibility.md](web-accessibility.md). Test a partial failure and retain the failed IDs for retry.

Write the result for the actual selection with `ux-writing` (ui-voice-and-tone, error-messages). For a partial archive of 25 orders, replace “Done” with “23 orders archived. 2 couldn’t be archived.” Offer “Retry 2 orders” only if it targets just those failures and retry can help.

## Keep comparisons possible

Let column headings carry repeated labels. Try plain status text and aligned rows before adding a badge to every cell or a border around every value. Keep exceptions easy to spot without relying on color. Hover, focus and select a row in turn. Check that revealing actions leaves values aligned and targets in place.

Align numeric cells to the end with tabular figures and consistent precision for comparable values. See [web-layout-design.md](web-layout-design.md) for locale, reflow and overflow. When comparison across rows matters, try a scrolling table before breaking rows into cards.

With pinned headers and columns, give each an opaque backing and put their intersection above both. Show edge shading where content actually passes underneath. After column resize, recompute offsets for later pinned columns. Keep the resize target separate from sort and offer a size control that works without dragging. Check both scroll axes together, long translations, zoom and keyboard focus behind the pinned strips.

Adapted from Karasakal's table-behaviors ([sources.md](sources.md)). These are interaction choices. Check the project's grid library, selection API and assistive technology support before relying on its defaults.
