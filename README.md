# MockupPro - App Store Studio

**MockupPro** is a powerful, browser-based tool designed to create professional, high-quality device mockups for the App Store and Google Play. It transforms raw screenshots into polished marketing assets with premium device frames, custom backgrounds, and typography.

![MockupPro Preview](https://via.placeholder.com/800x400?text=MockupPro+Preview)

## 🚀 Key Features

*   **Premium Device Frames**: Choose from iPhone 15 Pro Max, Samsung S24 Ultra, Minimal Glass, iPad Pro, and more.
*   **Batch Production Mode**: Upload multiple screenshots at once and process them in a single workflow.
*   **Per-Screen Configuration**: Customize every single screen individually (background, text, layout) or apply a style to all.
*   **Smart Export**:
    *   **Single Export**: Download a high-res PNG.
    *   **Batch Export**: Download all screens as a ZIP file.
    *   **App Store Sizes**: Automatically resize exports to required dimensions (6.9", 6.5", 5.5", 12.9").
*   **Customization**:
    *   Dynamic backgrounds (Gradients, Solid Colors, Custom Images).
    *   Rich typography controls (Fonts, Scale, Colors).
    *   Layout options (Caption Top, Caption Bottom, Phone Only).
    *   Glass reflection and tilt effects.

## 🛠️ Getting Started

### Prerequisites
*   Node.js (v18+ recommended)
*   npm or pnpm

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/yourusername/mockup-generator.git
    cd mockup-generator
    ```

2.  Install dependencies:
    ```bash
    npm install
    # or
    pnpm install
    ```

3.  Start the development server:
    ```bash
    npm run dev
    # or
    pnpm dev
    ```

4.  Open your browser at `http://localhost:5173`.

## 📖 Usage Guide

### 1. Uploading Content
*   **Drag & Drop**: Simply drag multiple screenshots onto the upload area in the sidebar.
*   **Filmstrip**: Your uploaded images will appear as a filmstrip. Click any thumbnail to edit that specific screen.

### 2. Designing Your Mockup
*   **Device**: Select your target device from the top header (e.g., iPhone 15 Pro Max).
*   **Layout**: Choose between "Caption Top", "Caption Bottom", or "Phone Only".
*   **Style**:
    *   **Background**: Pick a preset gradient, a solid color, or upload your own background image.
    *   **Text**: Edit the Title, Subtitle, and Promo Tag. Adjust font, color, and scale.
    *   **Effects**: Toggle "Glass Glare" or adjust the "Tilt" for a 3D effect.

### 3. Batch Editing & Per-Screen Config
*   **Independent Editing**: By default, changes apply ONLY to the currently selected screenshot. This allows you to have different text or backgrounds for each screen in your set.
*   **Apply to All**: If you want a uniform look, design one screen and click the **"Apply to All"** button in the Design section. This copies the current style (Layout, Background, Text settings) to every other screen.

### 4. Exporting
*   **Resolution**: Use the "Export Size" dropdown in the header to select a specific App Store requirement (e.g., 6.5" Display). The app will automatically scale the output to match exactly.
*   **Download**:
    *   If you have 1 image, clicking **Export** downloads a PNG.
    *   If you have multiple images, clicking **Export All** generates a **ZIP file** containing all your mockups, named and ready for upload.

## 📱 Supported Devices

*   **Phones**:
    *   iPhone 15 Pro Max (Titanium)
    *   iPhone 14 Pro
    *   iPhone 11 Pro Max
    *   iPhone 8 Plus (Classic)
    *   Samsung S24 Ultra
    *   Minimal Glass
*   **Tablets**:
    *   iPad Pro 13"

## 💻 Tech Stack

*   **Framework**: React + Vite
*   **Styling**: Tailwind CSS v4
*   **Icons**: Lucide React
*   **Export**: html2canvas-pro, jszip, file-saver

---

Built with ❤️ for developers and designers.
