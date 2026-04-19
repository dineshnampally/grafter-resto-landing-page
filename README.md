# Grafterr Landing Page - Front-End Technical Assessment

This documentation provides an overview of the front-end technical assessment for the Grafterr Landing Page, outlining the technology stack, setup procedures, and technical architecture.

## Technology Stack

The project was developed using **Option B: React**, utilizing the following technologies:

*   **React 18**: Initialized via Vite for an optimized development experience.
*   **Architecture**: Functional Components combined with Custom Hooks.
*   **Styling**: Pure CSS Variables and Modules, adhering to the requirement of zero UI frameworks.
*   **Data Management**: Custom, simulated Promise-based API layer.

## Setup Instructions

Please follow the steps below to run the project locally:

1.  **Install dependencies**
    ```bash
    npm install
    ```

2.  **Start the development server**
    ```bash
    npm run dev
    ```

3.  **Access the application**
    Open a web browser and navigate to the local port specified in your terminal (typically `http://localhost:5173/`).

## Architecture and Approach

### 1. State and Data Mocking

Custom hooks (`useContent.js` and `useCarousel.js`) were engineered to compartmentalize complex rendering operations. The `services/api.js` module resolves responses formatted from `data/content.json` behind an artificial 1500ms Promise delay, enabling robust visual loading state validation.

### 2. Components and Layout

The user interface was constructed from the ground up, strictly adhering to Figma design tokens centralized within CSS custom properties. Functional atomic components (e.g., `GradientText`, `GradientButton`, `ProductCard`) ensure that the logical layers remain reusable and maintainable.

### 3. Motion and Feedback

To mitigate layout shifts during network requests, CSS-only animated skeleton views function as smooth placeholders. Furthermore, the hero section utilizes continuous CSS looping keyframes to animate SVGs and abstract decorative geometries.

### 4. Responsive Native Carousel

To ensure framework independence, the carousel relies on viewport-dimensional hooks to mathematically calculate window boundaries. Native swiping logic employs `onTouchStart`, `onTouchMove`, and `onTouchEnd` sequences, delivering a seamless touch experience on mobile devices with proper bounds protection.

## Visual Fidelity

Below are captures demonstrating responsive behavior across designated viewports:

### Laptop Resolution
![Laptop Form Factor](./src/assets/laptopscreenshot.png)

### Tablet Resolution
![Tablet Form Factor](./src/assets/tabletscreenshot.png.png)

### Mobile Resolution
![Mobile Form Factor](./src/assets/mobilescreenshot.png)

## Live Environment

https://grafter-resto-landing-page.vercel.app/