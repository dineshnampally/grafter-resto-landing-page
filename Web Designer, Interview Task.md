# **Front-End Technical Assessment: Grafterr Landing Page**

**Time Limit:** 2 hours  
**Submission:** GitHub repository link \+ live URL (Vercel / Netlify / GitHub Pages)  
**Design Reference:**  
[https://www.figma.com/design/qLha458FsFTWUVi2bH7YgU/Dikshant-Grafterr-2?node-id=0-1\&t=QqyHYrrQ0C0oIcUW-0](https://www.figma.com/design/qLha458FsFTWUVi2bH7YgU/Dikshant-Grafterr-2?node-id=0-1&t=QqyHYrrQ0C0oIcUW-0)

---

# **Choose Your Stack**

Pick **ONE** option below and complete all requirements for that stack.

**Option A: Plain JavaScript (Vanilla)**  
Best for demonstrating HTML, CSS, JavaScript fundamentals and DOM manipulation.

**Option B: React**  
Best for demonstrating component architecture and modern front-end frameworks.

---

# **Design Overview**

Build a **pixel-perfect, fully responsive landing page for Grafterr** (restaurant technology platform).

All content must be **dynamic** and loaded from a **local JSON file using a simulated API**.

---

# **Sections to Implement**

### **1\. Hero Section**

• Headline with gradient text (“technology provider”)  
• Subheadline and CTA button with gradient background  
• Floating decorative shapes (teal circle and coral rectangle)

### **2\. Features Section**

• Section title with accent text (“grow your business”)  
• Subtitle with horizontal divider  
• 3-product carousel  
• Products:

* Point of Sale  
* Self-service  
* Kitchen Management

• Left and right navigation arrows

---

# **Option A: Plain JavaScript (Vanilla)**

## **Tech Stack**

• HTML5 (semantic markup)  
• CSS3 (variables, flexbox/grid, animations)  
• Vanilla JavaScript (ES6+, no frameworks)  
• Optional: Module bundler (Vite/Webpack) or plain files

---

## **Suggested File Structure**

grafterr-landing  
index.html

css

* variables.css (design tokens)  
* base.css (reset and typography)  
* components.css (buttons, cards, carousel)  
* sections.css (Hero and Features)

js

* api.js (mock API service)  
* components.js (reusable component functions)  
* carousel.js (carousel logic)  
* main.js (app initialization)

data

* content.json (all content)

assets

* images (product images and logo)

---

## **Requirements**

### **HTML / CSS (40%)**

• Use semantic HTML5 structure  
• Use CSS custom properties for design tokens  
• Match the Figma design as closely as possible  
• Fully responsive from **mobile (375px)** to **desktop (1440px)**  
• Smooth animations for floating shapes and hover states  
• Loading skeletons using **CSS only**

---

### **JavaScript (40%)**

• Fetch content from **content.json** using `fetch()`  
• Simulate network delay (1000–1500ms) using `setTimeout`  
• Dynamically render content in the DOM (no hardcoded content)

Carousel functionality:

• Track current index  
• Previous / Next navigation  
• Touch swipe support on mobile

Error handling:

• Show error state  
• Include a **Retry button** if fetch fails

Code organization:

• Use module pattern OR ES6 classes

---

### **Data / API Layer (20%)**

Create **js/api.js** with these functions:

api.getHeroContent() → returns Promise  
api.getFeaturesContent() → returns Promise  
api.getNavigation() → returns Promise

---

# **Option B: React**

## **Tech Stack**

• React 18 (functional components \+ hooks)  
• CSS Modules OR Styled-components OR plain CSS  
• Create React App, Vite, or Next.js

CSS frameworks such as **Tailwind or Bootstrap are not allowed.**

---

## **Suggested File Structure**

grafterr-landing

public  
images

src

components  
ui

* GradientText.jsx  
* GradientButton.jsx  
* ProductCard.jsx  
* Carousel.jsx  
* FloatingShape.jsx  
* Skeleton.jsx

sections

* HeroSection.jsx  
* FeaturesSection.jsx

hooks

* useContent.js  
* useCarousel.js

services

* api.js

data

* content.json

styles

* variables.css  
* global.css

App.jsx  
main.jsx

---

## **Requirements**

### **React Fundamentals (35%)**

• Functional components only  
• Use hooks:

* useState  
* useEffect  
* useCallback

• Create custom hooks for:

* data fetching  
* carousel logic

• Use component composition (small reusable components)

Bonus (optional):

• PropTypes or TypeScript

---

### **HTML / CSS via React (30%)**

• Pixel-perfect match to Figma  
• Use CSS Modules or CSS-in-JS  
• No inline styles  
• Fully responsive design  
• Loading states implemented with skeleton components

---

### **JavaScript / React Logic (25%)**

• Async data fetching with loading and error states  
• Carousel state management  
• Event handling (buttons and touch events)  
• Clean dependency arrays in `useEffect`

---

### **Data / API Layer (10%)**

Create **src/services/api.js**:

fetchHeroContent() → returns Promise with delay  
fetchFeaturesContent() → returns Promise with delay

---

# **Shared Requirements (Both Options)**

## **Content JSON Structure**

Create **data/content.json** with the following structure:

navigation

* logo (src and alt)  
* links (Products, Solutions)  
* CTA button

hero

* headlinePrefix  
* headlineGradient  
* subheadline  
* CTA  
* decorative shapes

featuresSection

* title  
* titleAccent  
* subtitle  
* products array  
  * Point of sale  
  * Self-service  
  * Kitchen management

carousel

* items per view for mobile, tablet, desktop  
* show arrows

---

# **Visual Specifications**

Extract values directly from Figma.

Font Family: Check Figma (likely Inter)  
Hero headline: Check Figma for size and weight

Example gradient (verify in Figma):  
linear-gradient(90deg, \#3B82F6, \#F97316)

Other design values to match:

• Section padding  
• Container max-width  
• Card border radius  
• CTA button gradient

---

# **Carousel Behavior**

Desktop  
• Show 3 items  
• Arrows navigate 1 item at a time

Tablet  
• Show 2 items

Mobile  
• Show 1 item  
• Enable touch swipe

Additional requirements:

• Smooth 300ms slide transition  
• Optional: disable arrows at boundaries

---

# **Loading States**

While JSON loads (simulate 1000–1500ms delay):

• Show skeleton placeholders  
• Fade content in when loaded

Error state:

• Display message  
• Include **Retry button**

---

# **Evaluation Rubric**

Vanilla JS Evaluation

Visual Accuracy — 35%  
Dynamic Data Implementation — 25%  
Code Organization — 20%  
Carousel Functionality — 15%  
Loading / Error States — 5%

React Evaluation

Visual Accuracy — 30%  
Dynamic Data Implementation — 20%  
Code Organization — 25%  
Carousel Functionality — 15%  
Loading / Error States — 10%

---

# **Visual Accuracy Checklist**

Typography matches Figma exactly  
Colors match exact hex values  
Spacing within approximately 2px of design  
Gradient angle and colors correct  
Images maintain correct aspect ratio  
Responsive breakpoints implemented

---

# **Submission Requirements**

• GitHub repository with clean commit history

README must include:

• Chosen stack (Vanilla JS or React)  
• Setup instructions  
• Explanation of approach  
• Screenshots of completed sections

Also submit:

• Live deployed URL  
• Screenshot comparison: implementation vs Figma

---

# **Prohibited**

• Hardcoded text in HTML or JSX  
• CSS frameworks (Tailwind, Bootstrap, Bulma)  
• jQuery (for Vanilla JS option)  
• Class components (for React option)  
• Missing loading or error states

---

# **Notes**

If assumptions are made, document them in the README.

Priority order:

1. Desktop pixel perfection  
2. Dynamic data implementation  
3. Responsive behavior  
4. Polish and animations

