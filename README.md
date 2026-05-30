# Yendou Counter

A TypeScript + React + Vite application with Chakra UI v2 demonstrating a global counter with a pixel-perfect custom toast notification.

## Features

- ⚡ Vite + React + TypeScript
- 🎨 Chakra UI v2 component library
- 🌍 Global state via React Context API
- 🔔 Custom-rendered Chakra toast with gradient border (border-radius safe workaround)
- 🖋 Inter font, dark-mode UI

## Setup

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

The app will be available at `http://localhost:5173`.

## Project Structure

```
src/
  context/
    CounterContext.tsx   ← Global state: CounterProvider + useCounter()
  components/
    Counter.tsx          ← Counter display + +1 button
    CustomToast.tsx      ← Pixel-perfect custom toast component
  App.tsx                ← ChakraProvider + layout
  main.tsx               ← ReactDOM root + CounterProvider
  index.css              ← Inter font + global resets
```

## Toast Design Notes

The toast uses a **gradient border workaround** to achieve rounded corners alongside a gradient border — `border-image-source` is incompatible with `border-radius` in CSS. The solution wraps the content `div` inside an outer `div` that carries the gradient as its `background` with `1px padding`, visually simulating a 1px gradient border while preserving `border-radius`.
