# Changelog

All notable changes to FMUI are documented here. The site also has a changelog page at [fmui.dev/changelog](https://fmui.dev/changelog), generated from `src/data/changelog.ts`.

## [Unreleased]

### Fixed

- Accessibility on the components gallery and the Ctrl+K search: the category filter is now a labelled group of toggle buttons (`aria-pressed`) instead of tabs without panels, the gallery search field has a visible focus ring, and decorative icons and the Esc hint are hidden from screen readers.

## 0.2.0 - 2026-11-12

Widget wall and the full catalog. Forty-six new components: twenty-four inspired by a wall of animated product widgets, and the twenty-two that were coming soon. Every planned component now ships with source and a live demo.

### Added

- Twenty new components: Music Player, Route Map, Activity Rings, Portfolio Chart, Pomodoro Timer, Clock Widget, Week Picker, Vertical Slider, Theme Switch, Billing Toggle, Upload Progress, Progress Button, Presence Avatars, Streak Tracker, Battery Levels, Task Checklist, Chat Thread, Quick Search, Like Button, and Rolling Number.
- Shipped four planned components: OTP Input, Color Picker, Toast Notification, and Kanban Board.
- Shipped the rest of the plan: Comparison Table, Profile Card, File Card, Tag Input, Date Range Picker, File Dropzone, Password Strength, Range Slider, Rating Input, Press and Hold Button, Skeleton Loader, Text Reveal, Magnetic Button, Status Indicator, Token Counter, Citation Card, Suggestion Chips, Breadcrumb Trail, Sidebar Nav, Bento Grid, Section Nav, and Mega Menu.

### Changed

- The planned Kanban Card became a full Kanban Board with drag, keyboard moves, and progress.

## 0.1.0 - 2026-10-23

Initial public preview. The first FMUI release ships the website, a 50-component catalog, and the first 20 working components with source code.

### Added

- Website with homepage, gallery, documentation, blocks plan, roadmap, changelog, and about pages.
- Catalog metadata for all 50 planned components across six categories.
- Twenty available components: Expandable Tabs, Animated Segmented Control, Command Menu, Multi-Select, Smart Dropdown, Floating Toolbar, Context Menu, Resizable Panels, Spotlight Search, Stepper, Metric Card, Sparkline Card, Activity Feed, Timeline, Pricing Card, AI Chat Bubble, Prompt Input, Streaming Text, Model Selector, and AI Thinking Indicator.
- Four preview components: Floating Dock, Animated Counter, Progress Ring, and Morphing Dialog.
- Light and dark themes with persisted preference.
