# QR Invoice App

A client-side QR code generator for structured invoice data. The application turns user-entered fields into a QR code and supports exporting it as a PNG image.

[Developer Portfolio](https://amr-benshi.vercel.app/) · [LinkedIn](https://www.linkedin.com/in/amrbenshi)

## Features

- Editable invoice data fields
- Generate structured QR payloads from form values
- Live QR code rendering with QRCodeCanvas
- Download the generated QR code as a PNG

## Tech Stack

React 19 · Vite · JavaScript · qrcode.react · ESLint

## Project Structure

- `src/App.jsx` — invoice fields, payload formatting, QR rendering, and download logic
- `src/main.jsx` — application entry point
- `src/App.css` and `src/index.css` — styling

## Getting Started

Install Node.js and npm using a version compatible with the project's dependencies.

```bash
git clone https://github.com/AmrBenshi/qr-invoice-app.git
cd qr-invoice-app
npm ci
npm run dev
```

Open http://localhost:5173 (or the URL printed by the development server).

### Linting

```bash
npm run lint
```

### Production build

```bash
npm run build
```

## Project Status and Limitations

This is a QR generation utility, not a validated tax-invoicing or payment system. Avoid encoding sensitive invoice or personal information in QR codes that will be shared publicly.

The setup commands describe the repository's configured scripts; compatibility with current runtime versions and successful execution should be verified locally.

## Author

Maintained in the portfolio of **Amr Benshi** — Software Engineer / Full Stack Developer.

[GitHub](https://github.com/AmrBenshi) · [Portfolio](https://amr-benshi.vercel.app/) · [LinkedIn](https://www.linkedin.com/in/amrbenshi)
