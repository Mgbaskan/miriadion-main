<h1 align="center">Miriadion — Browser Video Converter</h1>

<p align="center">A browser-based video converter with format-specific FFmpeg.wasm encoding and modular JavaScript.</p>

<p align="center">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-B59B00?style=flat-square" />
  <img alt="FFmpeg.wasm" src="https://img.shields.io/badge/FFmpeg.wasm-007808?style=flat-square" />
  <img alt="Jest" src="https://img.shields.io/badge/Jest-C21325?style=flat-square" />
  <a href="LICENSE"><img alt="License: Apache 2.0" src="https://img.shields.io/badge/License-Apache%202.0-64748b?style=flat-square" /></a>
</p>

## Overview

Miriadion explores in-browser video conversion using FFmpeg.wasm. It separates the conversion logic from UI event handling and styling, and includes a Jest test configuration.

## Features

- Video file selection and drag-and-drop
- MP4, WebM, AVI and MOV format options in the interface
- Quality presets, file information and conversion progress
- FFmpeg.wasm integration loaded from a CDN
- Modular JavaScript and CSS
- Jest tests for selected application behavior

## Getting started

Requires Node.js and npm for the development commands, a modern browser, and network access for the FFmpeg CDN. The included `serve.json` enables cross-origin isolation (COOP/COEP) for the current FFmpeg core; use `npm start` rather than opening the HTML file directly.

```bash
git clone https://github.com/Mgbaskan/miriadion-main.git
cd miriadion-main
npm install
npm start
```

Open the local URL printed by the server.

### Tests

```bash
npm test
npm run test:coverage
npm run test:watch
```

## Architecture

```text
miriadion-main/
├── index.html          # Interface
├── css/
│   └── styles.css      # Visual styles
├── js/
│   ├── app.js          # UI events and validation
│   └── converter.js    # FFmpeg integration and real encoding
├── tests/
│   └── app.test.js     # Application tests
├── package.json        # Scripts and test configuration
├── serve.json          # Cross-origin isolation headers
└── LICENSE
```

## Current limitations

- This is a prototype: end-to-end conversion is not verified for every format.
- Format-specific encoding selects H.264/AAC for MP4 and MOV, VP9/Opus for WebM, and MPEG-4/MP3 for AVI; actual availability depends on the loaded FFmpeg build.
- Quality presets apply a resolution bounding box while preserving the aspect ratio.
- FFmpeg initialization or conversion errors stop the operation; no simulated or renamed input downloads are produced.
- The interface rejects files larger than 500 MiB; browser memory and runtime restrictions may impose lower practical limits.

## Roadmap

- Validate format-specific encoding and output files
- Improve large-file handling and verify browser compatibility
- Explore batch processing and offline support

## License

See [LICENSE](LICENSE) for the Apache 2.0 license.
