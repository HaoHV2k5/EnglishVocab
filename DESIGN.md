---
name: Cụm từ
description: A focused Vietnamese vocabulary study space
colors:
  primary: "#235c45"
  primary-dark: "#174631"
  mint: "#e9f2ec"
  ink: "#243a30"
  muted: "#64736c"
  line: "#e2e8e3"
  background: "#f6f8f5"
  surface: "#ffffff"
typography:
  body:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif'
    fontSize: "16px"
    lineHeight: 1.55
rounded:
  control: "8px"
  panel: "12px"
  flashcard: "16px"
spacing:
  compact: "8px"
  control: "12px"
  section: "24px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.control}"
    padding: "12px 20px"
---

# Design System: Cụm từ

## Overview

A practical daily study desk: the English phrase remains the visual focus, with quiet navigation and a smaller daily-plan region. Vietnamese instructional copy stays direct and encouraging. This documents the implemented interface, not an additional approved brand direction.

## Colors

Forest green identifies primary actions and learned states. Mint provides selected navigation, the daily plan and positive feedback. White study surfaces sit on a pale green-gray workspace; ink carries primary text and muted green-gray carries supporting text. Incorrect quiz answers use pale red with a red border and explicit text feedback.

## Typography

The native system sans stack supports Vietnamese accents. Body text is 16px; desktop page titles are 34px and mobile titles 27px. The flashcard phrase is 34px by default, 29px on mobile, and 40px on wide screens. Supporting metadata ranges from 11–14px in the existing implementation; keep task text at least 14px when extending it.

## Layout

Desktop uses a fixed 250px navigation rail, a top bar, and a study grid with a flexible flashcard column and a 250px plan column. At narrower widths the rail contracts. Below 900px the plan stacks beneath the study area. Below 650px navigation becomes a sticky horizontal strip; library rows place meanings beneath phrases, and quiz choices become one column. Preserve readable long phrases and avoid horizontal overflow.

## Elevation & Depth

Flat tonal layers and fine borders establish hierarchy. Panels have no decorative shadows, gradients or simulated physical textures. Feedback appears inline; transient save/import messages use a bottom status toast.

## Shapes

Controls use 8px corners, plan panels 12px, and flashcards 16px. Small metadata tags have tighter corners. Icons are consistently stroked SVG symbols; marked stars additionally use a warm gold fill.

## Components

Primary buttons are forest green with white text and a darker hover state. Secondary controls are white with fine green-gray borders. Focus is a visible 3px amber outline. Flashcards reveal meaning before displaying four recall ratings and their next-review intervals. Quiz answers show textual feedback and semantic color, then require a separate next-question action. Search supports accent-free Vietnamese. Library controls expose accessible names; marking controls expose pressed state. Reduced-motion preferences disable animation and transitions.

## Do's and Don'ts

- Keep the current phrase and the learning action visually dominant.
- Preserve all source positions; display duplicate English/meaning pairs as one card.
- Keep progress claims tied to saved browser data and distinguish quizzes from scheduling changes.
- Provide explicit text for errors, empty results and answer feedback.
- Do not imply cross-device synchronization; backup and restore transfer local progress.
- Do not add decorative imagery or competing action hierarchies to the study card.

## Typed recall and matching

Two additional navigation destinations inherit the same study desk. Mobile navigation uses two rows of three actions. Typed recall uses a labeled input, explicit check action, optional hint, inline reference answer, and a list of missed words at completion. Correct answers are mint; unmatched answers use a pale red field and explanatory text. The learner can accept equivalent wording manually. Hint-assisted answers are included in retry practice.

Matching uses two columns with independent shuffled orders and five or eight distinct phrase/meaning pairs. Green selection and drop-target borders show the current interaction. Matched cards remain visible and disabled with a check mark. Incorrect pairs receive explicit text and a retry state. Native desktop dragging, touch-pointer dragging, and sequential button selection share the same matching rules. Buttons provide keyboard access without requiring drag gestures. Mobile keeps both columns side by side with wrapping text. There is no countdown.

Verification: browser exercised both typing directions, accent-free Vietnamese, Enter submission, incorrect-answer feedback and retry. A native desktop drag matched a pair; sequential selection completed the board after an incorrect attempt. Mobile width had no horizontal overflow. Logic checks cover answer normalization, score guards, hints, distinct pairs, repeated drops and completion. No material issues remained in this bounded review.

## Collection selector and phone layout
A shared collection selector below the top bar switches between 700 new vocabulary entries, the original phrase deck and all combined cards. It resets current practice rounds while keeping stored progress. Desktop aligns its descriptive count to the right; mobile puts the count below a full-width control row. Post-merge counts are 698 new-deck cards, 348 original-deck cards and 1,043 combined cards. Source image/row and part of speech appear in library rows. Correction notes wrap across the meaning area.

At phone widths, meanings span the remaining row width, actions stay next to the English headword, and long text wraps. At 360px and below, navigation keeps six text labels in two rows and omits their icons. Inputs and collection controls are at least 44px tall. The two-column match board remains usable at 320px. Browser validation at 320px and 390px found no horizontal document or control overflow; desktop was inspected at 1365px. The original learned item remained after switching back to the 360 deck. No material layout issues remain in the checked views.

## Duplicate cards
A merged card lists all matching source positions in the library and carries an explicit “Đã gộp” label. Selecting a collection sorts by its original source order, even for cards shared with the other collection. The selector distinguishes source line counts from study-card counts. Existing progress is migrated by stable source IDs without mutating the source catalog. Phone source references and long notes wrap without horizontal overflow; verified again at 320px after merging.
