# Feature Specification: Drag-and-Drop Card Reordering

**Feature Branch**: `001-drag-drop-reorder`

**Created**: 2026-05-30

**Status**: Draft

**Input**: User description: "Drag-and-drop card reordering between columns with visual feedback, keyboard accessibility, and position persistence"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Drag Card Between Columns with Pointer (Priority: P1)

A user wants to reorganise their task board by dragging a card from one column to
another using their mouse or touch input. The card appears to lift as it is
dragged, and the target column shows it is ready to receive the card. When
dropped, the card stays in its new position even after reloading the page.

**Why this priority**: This is the core functionality. Without pointer-based
drag-and-drop, the feature delivers no value. Getting this right establishes the
interaction model and persistence layer that all other stories build on.

**Independent Test**: Open the board, pick up a card by pressing and holding it,
drag it to a different column, and release. Refresh the page and confirm the
card is still in the new column.

**Acceptance Scenarios**:

1. **Given** a card in the "To Do" column, **When** the user presses and holds
   the card, **Then** the card becomes movable and appears visually lifted
2. **Given** a card is being dragged, **When** it enters a different column,
   **Then** that column shows a visual drop indicator
3. **Given** a card is hovering over a valid column, **When** the user releases
   it, **Then** the card is placed in that column at the correct ordinal position
4. **Given** a card has been dropped in a new column, **When** the user refreshes
   the page, **Then** the card appears in the new column at the saved position

---

### User Story 2 - Keyboard-Only Card Reordering (Priority: P2)

A user who cannot use a mouse relies on keyboard navigation to move cards
between columns. They can focus a card, activate reorder mode, move it up or
down within a column or into an adjacent column, and confirm the new position.
Screen reader users receive spoken feedback about each action.

**Why this priority**: Keyboard accessibility is explicitly required by the
feature description. It ensures the feature is usable by people with motor
disabilities and supports power users who prefer keyboard navigation.

**Independent Test**: Tab to focus a card, press a key to enter reorder mode,
use arrow keys to move it to a different column, press Enter to confirm.
Refresh and verify the card stayed in the new column.

**Acceptance Scenarios**:

1. **Given** any card is focused, **When** the user activates reorder mode,
   **Then** the card indicates it is ready to be moved via keyboard
2. **Given** reorder mode is active, **When** the user presses up/down arrow
   keys, **Then** the card moves within the current column
3. **Given** reorder mode is active, **When** the user presses left/right arrow
   keys at a column boundary, **Then** the card moves to the adjacent column
4. **Given** a card has been moved, **When** the user presses Enter or Escape,
   **Then** the position is confirmed or cancelled and screen reader announces
   the result

---

### User Story 3 - Visual Feedback During Drag Operations (Priority: P3)

During any drag operation (pointer or keyboard), the user sees clear visual cues
that communicate what is happening: the dragged card appears elevated above
other content, valid drop targets are highlighted, invalid targets are visually
dimmed, and a smooth animation shows the card settling into its new position.

**Why this priority**: Rich visual feedback transforms a functional but jarring
interaction into a polished, confidence-inspiring experience. It reduces errors
and makes the board feel responsive.

**Independent Test**: Drag a card to a valid column and observe the lifted card
appearance, highlighted drop zone, and smooth settle animation. Then attempt to
drag a card outside any column and see the invalid state indicated visually.

**Acceptance Scenarios**:

1. **Given** a card is being dragged, **When** it is picked up, **Then** it
   appears elevated with a shadow or scale change, and the original position
   shows a placeholder outline
2. **Given** a card is being dragged, **When** it hovers over a valid column,
   **Then** the column emphasises its drop area
3. **Given** a card is being dragged, **When** it is over an invalid area,
   **Then** the card appears in a "returning" state
4. **Given** a card has been dropped, **When** it lands, **Then** a brief
   animation transitions it into its final position in the column

---

### Edge Cases

- What happens when the user starts dragging but drops the card in the same
  column at the same position?
- How does the system handle dragging a card to a column that has been
  simultaneously modified by another user (stale position data)?
- What happens when the user drags very quickly between multiple columns before
  dropping?
- How does the system behave during a network failure after a card has been
  visually dropped but before the position is persisted?
- What happens when the user tries to drag a card while another drag operation
  is already in progress?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Users MUST be able to pick up a card by pressing and holding the
  pointer (mouse or touch) on it
- **FR-002**: System MUST display a visual indicator in the target column showing
  where the card will be placed before it is dropped
- **FR-003**: System MUST save the card's column and ordinal position when it is
  dropped in a valid location
- **FR-004**: Users MUST be able to reorder cards using only a keyboard without
  requiring a mouse
- **FR-005**: System MUST visually distinguish a card being dragged from
  stationary cards (e.g., elevation, opacity change)
- **FR-006**: System MUST NOT allow cards to be dropped outside defined column
  boundaries
- **FR-007**: System MUST announce reorder actions to screen readers during
  keyboard reordering
- **FR-008**: System MUST revert the card to its original position if the drop
  target is invalid or the persist operation fails
- **FR-009**: Users MUST be able to cancel a drag operation (via Escape key or
  dropping outside valid targets) and have the card return to its original
  position

### Key Entities *(include if feature involves data)*

- **Card**: A task item on the board. Key attributes: title, description, column
  membership, ordinal position within the column
- **Column**: A named container for cards. Contains an ordered list of cards.
- **Position**: A value (or compound value of column + ordinal) that determines
  where a card appears relative to other cards on the board

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can move a card from one column to another in under 3
  seconds using pointer input
- **SC-002**: Users can move a card between columns using only keyboard input in
  under 5 seconds
- **SC-003**: 99% of successful drag operations persist the card in the correct
  position after a full page refresh
- **SC-004**: 95% of users successfully complete a card reorder on their first
  attempt without confusion or error states

## Assumptions

- The board already has columns defined (column management is separate from this
  feature)
- A single card is moved at a time (batch reorder is out of scope)
- Desktop-class devices with pointer input are the primary target; touch and
  mobile support are secondary but should not be broken
- Card position is stored as a combination of column identifier and ordinal
  index within that column
- The board and its cards already exist (this feature only covers reordering,
  not card creation or deletion)
- Standard undo/redo is not required for v1; accidental moves can be manually
  reversed by the user
- Target scale: up to 100 cards across up to 5 columns per board

## Clarifications

### Session 2026-05-30

- Q: What is the target scale (max cards and columns) the board should support? → A: 100 cards / 5 columns
