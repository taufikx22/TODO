# Design System

## Theme Rationale

The Reading Nook theme transforms a standard todo app into a **personal library experience**. Every task is a "book." Categories are genres. Priority is spine thickness. Completing a task shelves the book into a "Finished Reading" section.

The emotional tone is **warm, quiet, focused** — like sitting in an armchair by a lamp with a cup of tea. The design avoids clinical productivity aesthetics and gamification in favor of literary warmth.

## Color Palette

| Token             | Hex                          | Usage                                  |
|--------------------|-----------------------------|-----------------------------------------|
| `--cream`          | `#F5EFE0`                  | Page background — aged paper            |
| `--warm-white`     | `#FAF6EE`                  | Card/book page surfaces                 |
| `--ink`            | `#2C1F0E`                  | Primary text — dark walnut ink          |
| `--faded-ink`      | `#6B5744`                  | Secondary text — older ink              |
| `--mahogany`       | `#7B3F2D`                  | Accent — deep wood red, used sparingly  |
| `--shelf-wood`     | `#A0683A`                  | Shelf planks, dividers                  |
| `--gold-leaf`      | `#C9A84C`                  | Highlights, completed state             |
| `--shadow`         | `rgba(44, 31, 14, 0.12)`   | Book drop shadows                       |
| `--spine-shadow`   | `rgba(44, 31, 14, 0.25)`   | Left edge of book spines               |

### Genre Colors

| Genre          | Color     | Description     |
|----------------|-----------|-----------------|
| Fiction        | `#5C7A6B` | Muted sage green|
| Non-Fiction    | `#6B7FA3` | Dusty blue      |
| Mystery        | `#4A3F5C` | Deep plum       |
| Self-Help      | `#A0683A` | Warm wood       |
| Science        | `#3D6B74` | Teal            |
| History        | `#7A5C3A` | Tan leather     |
| Uncategorized  | `#8C8070` | Warm grey       |

## Typography

| Role            | Font Family                              | Usage                              |
|-----------------|------------------------------------------|------------------------------------|
| Display/titles  | `Playfair Display`, Georgia, serif       | App title, book titles, headings   |
| Body/notes      | `Lora`, Georgia, serif                   | Descriptions, notes, metadata      |
| UI labels/meta  | `DM Sans`, system-ui, sans-serif         | Tags, buttons, dates, badges       |

All fonts loaded from Google Fonts.

## Type Scale

| Token         | Size  | Usage                    |
|---------------|-------|--------------------------|
| `--text-xs`   | 11px  | Tags, dates, metadata    |
| `--text-sm`   | 13px  | Secondary labels         |
| `--text-base` | 16px  | Body text                |
| `--text-lg`   | 20px  | Section headings         |
| `--text-xl`   | 28px  | Page titles              |
| `--text-2xl`  | 40px  | App name display         |

## Spacing & Shape

- **Border radius:** `4px` for small elements, `8px` for cards/books. Nothing rounder.
- **Book spines:** No border radius on the left (spine) side.
- **Card padding:** `24px` generous internal padding.
- **Shelf planks:** `6px` thick horizontal rules in `--shelf-wood`.
