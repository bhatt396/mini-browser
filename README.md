# My Browser

A lightweight Electron-based web browser application with basic navigation controls.

## Features

- Browse the web with a clean, minimal interface
- Navigation buttons: Back, Forward, Reload
- Address bar for entering URLs
- Webview-based rendering for fast performance

## Requirements

- Node.js (v14 or higher)
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd my-browser
```

2. Install dependencies:
```bash
npm install
```

## Usage

Start the application:
```bash
npm start
```

The app will launch an Electron window with the browser interface. Enter a URL in the address bar and press Enter or click "Go" to navigate.

### Controls

- **Back Button (◀)**: Go to previous page
- **Forward Button (▶)**: Go to next page
- **Reload Button (⟳)**: Reload current page
- **URL Input**: Enter or paste a URL
- **Go Button**: Navigate to the entered URL
- **Enter Key**: Navigate to the entered URL (alternative to Go button)

## Development

Start the development server with automatic reload:
```bash
npm run dev
```

## Project Structure

```
my-browser/
├── index.html       # Main UI template
├── index.js         # Entry point (unused - see main.js)
├── main.js          # Electron main process
├── preload.js       # Preload script for context isolation
├── renderer.js      # UI event handlers and logic
├── package.json     # Project metadata and dependencies
└── README.md        # This file
```

## Architecture

- **main.js**: Initializes the Electron app and creates the browser window
- **preload.js**: Bridges between main and renderer processes securely
- **renderer.js**: Handles UI interactions and webview navigation
- **index.html**: Application interface with navigation controls

## Technologies

- [Electron](https://www.electronjs.org/) - Cross-platform desktop application framework
- HTML5 - Markup and styling
- Vanilla JavaScript - Application logic

## Troubleshooting

### GPU/VAAPI Warnings

If you see warnings about VAAPI or GTK schemas on Linux, these are harmless. The app runs with GPU acceleration disabled for compatibility:
```
--disable-gpu --enable-unsafe-swiftshader
```

### Linux-specific Issues

The app is configured to work on Linux systems with older VAAPI versions. If you encounter graphics issues, the GPU-disabled mode is automatically enabled.

## License

ISC

## Author

Bhaskar
