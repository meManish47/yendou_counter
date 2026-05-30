# 🚀 Yendou Counter

A **TypeScript + React + Vite** application with **Chakra UI v2**, featuring a global counter and a pixel-perfect custom toast notification.

---

## ✨ Features

- ⚡ **Vite** — blazing fast dev server & build tool
- ⚛️ **React 19 + TypeScript** — type-safe component model
- 🎨 **Chakra UI v2** — accessible, composable UI components
- 🌍 **Global state** via React Context API (`CounterProvider` + `useCounter()`)
- 🔔 **Custom toast** — pixel-perfect design with gradient border, outlined checkmark icon, and Inter typography
- 🖋 **Inter font** — modern, clean typography via Google Fonts

---

## 📦 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) **v18 or higher**
- npm **v9 or higher** (comes with Node.js)

### 1. Clone the repository

```bash
git clone https://github.com/meManish47/yendou_counter.git
cd yendou_counter
```

### 2. Install dependencies

```bash
npm install
```

This installs all packages listed in `package.json`, including:
- `@chakra-ui/react` + `@chakra-ui/icons`
- `@emotion/react` + `@emotion/styled`
- `framer-motion`
- React, ReactDOM, TypeScript, Vite

### 3. Start the development server

```bash
npm run dev
```

Open your browser at **[http://localhost:5173](http://localhost:5173)**

---

## 📜 Available Scripts

| Script | Command | Description |
|--------|---------|-------------|
| Dev server | `npm run dev` | Start local dev server with HMR |
| Build | `npm run build` | Type-check + build for production |
| Preview | `npm run preview` | Preview the production build locally |
| Lint | `npm run lint` | Run ESLint on the codebase |

---

## 🗂 Project Structure

```
yendou_counter/
├── index.html                  # HTML entry point (Inter font, meta tags)
├── package.json
├── vite.config.ts
├── tsconfig.json
└── src/
    ├── main.tsx                # ReactDOM root — wraps app in CounterProvider
    ├── App.tsx                 # ChakraProvider + dark ambient layout
    ├── index.css               # Global resets
    ├── context/
    │   └── CounterContext.tsx  # Global state: CounterProvider + useCounter()
    └── components/
        ├── Counter.tsx         # Counter display + +1 button
        └── CustomToast.tsx     # Pixel-perfect custom toast component
```

---

## 🎨 Toast Design Notes

The toast uses a **gradient border workaround** to achieve rounded corners with a gradient border:

> `border-image-source` is **incompatible with `border-radius`** in CSS — applying both causes the border-radius to be ignored.

**Solution — the 1px padding trick:**
- An outer `Box` carries the gradient as its `background` with `padding: 1px`
- An inner `Flex` has the solid dark background and `borderRadius` set 1px less
- This visually simulates a 1px gradient border while fully respecting `border-radius`

The checkmark icon is a **custom outlined circle** (not Chakra's filled `CheckCircleIcon`) — built with a `Box` that has a `2px solid #74C898` border and an inline SVG checkmark path inside.

---

## 🔗 Repository

**GitHub:** [https://github.com/meManish47/yendou_counter](https://github.com/meManish47/yendou_counter)
