# Tailwind CSS Configuration (`tailwind.config.js`)

This document provides an overview of the `tailwind.config.js` file, which is the heart of our project's design system. It defines the color palette and other design tokens that are used throughout the application to ensure a consistent and cohesive user interface.

## Theme Extension

All of our custom design tokens are defined within the `theme.extend` object. This allows us to add our own values while still preserving Tailwind's sensible defaults.

## Color Palette

Our color system is organized semantically, meaning that colors are named based on their purpose rather than their specific hue. This makes the system more intuitive and maintainable.

### Primary Colors

These are the main brand and interactive colors for the application. They are used for primary buttons, active links, and other key interactive elements.

| Name          | Hex       | Usage                               |
| :------------ | :-------- | :---------------------------------- |
| `primary-50`  | `#eff6ff` | Lightest background tint for primary. |
| `primary-100` | `#dbeafe` | Light background tint.              |
| `primary-500` | `#3b82f6` | The main, default primary color.    |
| `primary-600` | `#2563eb` | Hover state for primary elements.   |
| `primary-700` | `#1d4ed8` | Darker shade for pressed states.    |

### Neutral Colors

Neutral colors form the backbone of the UI. They are used for text, backgrounds, borders, and UI shells.

| Name          | Hex       | Usage                               |
| :------------ | :-------- | :---------------------------------- |
| `neutral-50`  | `#f8fafc` | Main application background color.  |
| `neutral-100` | `#f1f5f9` | Secondary backgrounds, hover states.|
| `neutral-200` | `#e2e8f0` | Borders and dividers.               |
| `neutral-400` | `#94a3b8` | Placeholder text, disabled text.    |
| `neutral-600` | `#475569` | Standard body text.                 |
| `neutral-700` | `#334155` | Secondary headings, bold text.      |
| `neutral-800` | `#1e293b` | Dark UI elements (e.g., sidebar).   |
| `neutral-900` | `#0f172a` | Main headings and titles.           |

### Semantic State Colors

These colors are used to convey specific meanings to the user, such as success, danger, or warning.

| Type      | Name          | Hex       | Usage                                     |
| :-------- | :------------ | :-------- | :---------------------------------------- |
| **Success** | `success-500` | `#22c55e` | Success messages, validation, confirmation. |
|           | `success-600` | `#16a34a` | Hover state for success elements.         |
| **Danger** | `danger-50`   | `#fee2e2` | Light background for error messages.      |
|           | `danger-500`  | `#ef4444` | Error text, delete buttons, destructive actions. |
|           | `danger-600`  | `#dc2626` | Hover state for danger elements.          |
| **Warning** | `warning-500` | `#f59e0b` | Warning messages, alerts.                 |
|           | `warning-600` | `#d97706` | Hover state for warning elements.         |

## How to Use

To use these colors in your components, simply apply the corresponding Tailwind utility class.

**Example:**
```html
<!-- A primary button -->
<button class="bg-primary-500 text-white">Save</button>

<!-- An error message -->
<p class="text-danger-500">This field is required.</p>

<!-- A card with a neutral border and background -->
<div class="bg-neutral-50 border border-neutral-200">...</div>