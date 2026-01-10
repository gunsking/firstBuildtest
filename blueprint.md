
# Blueprint: Lotto Number Generator

## Overview

This is a simple web application that generates and displays 5 sets of lotto numbers. It also includes a theme-switcher to toggle between light and dark modes.

## Style, Design, and Features

*   **Lotto Number Generation**: Generates 5 sets of 6 unique numbers between 1 and 45.
*   **Number Display**: Displays the generated numbers in a clear and visually appealing way.
*   **Color-Coded Numbers**: Each number is color-coded based on its range:
    *   1-10: Yellow
    *   11-20: Blue
    *   21-30: Red
    *   31-40: Gray
    *   41-45: Green
*   **Responsive Design**: The layout is designed to be simple and centered, making it easy to view on different screen sizes.
*   **Interactive Button**: A button allows the user to generate new sets of numbers at any time.
*   **Theme Switcher**: A toggle switch allows users to switch between light and dark modes. The selected theme is saved in local storage.

## Current Request: Add a button to switch between light and dark mode.

*   **DONE**: Added a theme switch to `index.html`.
*   **DONE**: Added dark mode styles and switch styles to `style.css`.
*   **DONE**: Implemented the theme switching logic in `main.js`, including saving the user's preference.
*   **DONE**: Updated this `blueprint.md` file to reflect the new feature.
