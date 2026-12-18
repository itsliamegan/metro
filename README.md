# Metro Design System

**Metro** is a visual language and accompanying design system for personal
software. It emphasizes *utility*, *physicality*, and *versatility*. It consists
of a set of guiding [principles](#principles), shared [tokens](#tokens),
reusable [components](#components) and flexible interface [patterns](#patterns).

## Inspiration

The twentieth century produced a unique visual language from its particular
conditions of material overproduction: **industrial design.** Universality and
systematicity in both visual and material contexts promised the legibility and
accessibility of an increasingly complex, interconnected world. Personal
software does not demand the same high-volume material output that gave rise to
the language of industrial design, nor does it expect the totality to serve a
messianic role as modernism once did. The existence of personal software,
however, is only made possible by these systems themselves. As such, by
playfully using the themes of midcentury modernism and industrial design, a
design language for personal software can appear universal and particular at the
same time.

The interfaces of Smalltalk-80, the original Macintosh, and Palm devices serve
as examples of coherent, cohesive, metaphorical systems; elementaryOS and XFCE
Greybird bring these sensibilities to contemporary environments. Wayfinding
signage in Paris Charles de Gaulle Airport, roadway signage in the United
Kingdom, and transit signage in New York City demonstrate the value of
legibility and obvious relationality. The products of Braun, Sony, and Panasonic
illustrate tactility and uniformity in industrial production.

Look at the [references](/references.md) for specific interfaces, objects, and
designs that have influenced Metro.

## Principles

These principles guide the design of interfaces, interactions, and workflows.

- **Give everything on screen a job.** Every aspect of the interface serves a
  functional purpose, keeping the user informed or offering them an action.
  Affordances do not attempt to accommodate every possible use case.
- **Make relationships tangible.** Each element's relationships are visible and
  graspable. These relationships form a network that changes with the task.
- **Expose objects, states, and actions.** Elements combine into objects. Each
  object has clear states, and its actions are accessible and have obvious
  effects.
- **Compose dynamically, share statically.** Elements appear as the task
  requires them. They form a coherent system that reads as a set of objects made
  up of shared parts.
- **Present intentionality as neutrality.** Every interface makes choices about
  its construction and equally about which of these choices to foreground. Build
  from familiar metaphors, combining them in novel ways.

## Tokens

Tokens define a shared visual language. Geometry is mostly rectangular with
slightly rounded frames and controls. Prose is humanist sans-serif, while
technical and numeric data is monospace. A neutral grayscale establishes
structural relationships and restrained colors are reserved for particular
meanings. Each token's specific value is in the stylesheet.

### Spacing

There are nine steps of spacing available as `--space-1` through `--space-9`.
Smaller sizes have more fine-grained options so as to more precisely
differentiate among controls. Spacing grows in proportion to font size.

### Geometry

| Token        | Role                                  |
| ------------ | ------------------------------------- |
| `--radius-1` | most elements                         |
| `--radius-2` | chips, checkboxes, and small controls |
| `--radius-3` | controls, fields, frames, and dialogs |
| `--rule-1`   | dividers and borders                  |
| `--rule-2`   | focus rings                           |
| `--rule-3`   | current items                         |

### Typography

| Token         | Role                                    |
| ------------- | --------------------------------------- |
| `--weight-1`  | body text                               |
| `--weight-2`  | labels, frame titles, and current items |
| `--weight-3`  | titles and headings                     |
| `--leading-1` | titles and headings                     |
| `--leading-2` | body text                               |
| `--type-1`    | counts and codes                        |
| `--type-2`    | details and labels                      |
| `--type-3`    | controls and secondary text             |
| `--type-4`    | body text, list titles, and fields      |
| `--type-5`    | subsection headings                     |
| `--type-6`    | section headings                        |
| `--type-7`    | page headings                           |
| `--font-sans` | interface text and prose                |
| `--font-mono` | numbers, codes, and machine output      |
| `--type-root` | root size, growing with the window      |
| `--type-body` | body text and fields                    |

### Color

There are nine steps of neutral grays, and five steps each of blue, green, red,
and amber. `--color-*-1` is nearest to the canvas color, while `--color-*-9` or
`--color-*-5` are nearest to the ink color for the grays and the accents
respectively.

| Token                   | Role                               |
| ----------------------- | ---------------------------------- |
| `--color-ink`           | text and icons                     |
| `--color-canvas`        | page background                    |
| `--color-raised`        | frames and bars                    |
| `--color-inset`         | fields                             |
| `--color-quiet`         | headers and tab bars               |
| `--color-rule`          | dividers and field borders         |
| `--color-rule-strong`   | frame and control borders          |
| `--color-muted`         | secondary text and labels          |
| `--color-faint`         | placeholders                       |
| `--color-hover`         | hovered items                      |
| `--color-selected`      | selected items and pressed buttons |
| `--color-selected-tint` | current items and selection        |
| `--color-focus`         | focus rings                        |
| `--color-link`          | links                              |
| `--color-info`          | informational states               |
| `--color-success`       | success states and additions       |
| `--color-warning`       | warning states                     |
| `--color-danger`        | error states and deletions         |

### Shadow

| Token              | Role              |
| ------------------ | ----------------- |
| `--shadow-control` | controls          |
| `--shadow-field`   | fields            |
| `--shadow-overlay` | menus and dialogs |
| `--shading`        | control fills     |

## Components

Components are reusable pieces of markup and styling. They are useful in a
variety of contexts and can each be reused as-is.

- [Icons](components/icon/icon.html) label controls and states.
- [Buttons](components/button/button.html) perform an action.
- [Fields](components/field/field.html) accept user input.
- [Checkboxes](components/checkbox/checkbox.html) toggle options on and off.
- [Chips](components/chip/chip.html) label items as members of a group or as
  having a particular state.
- [Alerts](components/alert/alert.html) report changes in state or issues that
  need attention.
- [Lists](components/list/list.html) display rows of items that have irregular
  data or are fairly self-contained.
- [Tables](components/table/table.html) display rows of items that have columnar
  data or are frequently compared.
- [Frames](components/frame/frame.html) contain the main and secondary content
  of a page.
- [Menus](components/menu/menu.html) present an overlay of options for one item.
- [Dialogs](components/dialog/dialog.html) present a popup with actions.

## Patterns

Patterns are flexible techniques for composing pages and interactions. They may
need some adjustment for each particular interface.

- [Windows and panels](patterns/windows/windows.html) divide a page into
  regions.
- [Navigation bars and headers](patterns/navigation/navigation.html) offer
  movement and predictably illustrate structure between groups and their items.
- [Actions](patterns/actions/actions.html) appear next to objects' whose state
  they transform.
- [Forms](patterns/forms/forms.html) are composed of fields and actions that
  change objects' state.
- [Status indicators](patterns/status/status.html) show the state of a page's
  objects.
- [Empty and failure states](patterns/empty/empty.html) are used when a page or
  list can't display its normal items.
