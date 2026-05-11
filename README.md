# Modern Notes App 👋

A premium, feature-rich notes application built with React Native and Expo. This app focuses on a clean, modern user experience with support for both Dark and Light modes.

## ✨ Features

- **Note Management**: Easily create and delete notes.
- **Modern Theme Toggle**: Seamlessly switch between a sleek Dark mode and a clean Light mode.
- **Smart Search**: Real-time searching and filtering of notes by title or content.
- **Split-View Architecture**: Optimized views for note creation and list management.
- **Responsive Design**: Polished UI with rounded corners, elevated cards, and smooth transitions.

## 🛠️ Tech Stack

- **Framework**: [Expo](https://expo.dev/) / React Native
- **Language**: TypeScript
- **Styling**: Native StyleSheet (Modern Design System)
- **Routing**: Expo Router (File-based)

## 📁 Project Structure

```text
src/app/
├── index.tsx          # Entry point & Global Theme Provider
├── _layout.tsx       # Root layout & Stack Navigation
└── components/
    ├── noteAdd.tsx    # Note creation form & View toggle logic
    ├── view2.tsx      # Search & Notes list view
    ├── notes.tsx      # Individual note card component
    ├── seacrh.tsx     # Custom search input component
```

## 🚀 Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the app**

   ```bash
   npx expo start
   ```

In the output, you can choose to open the app in:
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go) (Mobile device)

## 🎨 Design Philosophy

The app follows a **premium aesthetics** approach:
- **Dark Mode**: Uses a `#121212` background with `#1E1E1E` elevated cards for depth.
- **Light Mode**: Uses a soft `#F5F5F5` background with pure white cards.
- **Accents**: Uses vibrant Purple (`#BB86FC`) for primary actions and soft Red (`#CF6679`) for destructive actions.
- **Typography**: Employs bold headings and high-contrast text for excellent readability.

---
Created for the RN Cohort Project - Assignment 2.
