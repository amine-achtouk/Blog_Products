# DEV.STACK — Neubrutalist Blog & Product Manager

A modern, high-contrast React web application styled in a **Neubrutalism / Brutalism** aesthetic—featuring thick black borders, crisp hard offset shadows, warm cream backgrounds, bold display typography, and punchy accent colors. Built with **React**, **React Router DOM**, and **Redux** for full CRUD management of blog/product posts.

---

## Features

- **Home Hero Page (`/`):** Bold Neubrutalist hero section with oversized typography, yellow highlight blocks, and quick navigation CTAs.
- **Blogs / Products Listing (`/products`):**
  - Displays total post count badge.
  - Real-time search filter by title.
  - Responsive card grid with empty-state handling.
- **Create Post (`/add`):** Form to add new posts with validation for title, price, and description.
- **Edit Post (`/edit/:id`):** Pre-filled form to update existing posts by ID, with a styled `404` fallback if the item isn't found.
- **Post Details (`/products/:id`):** Dedicated view showing full title, description, highlighted price row, and quick actions to go back or edit.
- **Delete Post:** Instant deletion directly from each card via Redux dispatch.
- **Consistent Layout:** Sticky Neubrutalist `Header` with active route highlighting and a matching `Footer`.

---

## Tech Stack

- **React** (Functional Components & Hooks)
- **React Router DOM** (`Link`, `useLocation`, `useNavigate`, `useParams`)
- **Redux** (`useSelector`, `useDispatch`)
- **Custom CSS** (CSS Variables, Flexbox, CSS Grid, Neubrutalist design tokens)

---

## Project Structure

```text
src/
├── components/
│   ├── Header.jsx
│   ├── Header.css
│   ├── Footer.jsx
│   ├── Footer.css
│   ├── ProductCard.jsx
│   └── ProductCard.css
├── pages/
│   ├── Home.jsx
│   ├── Home.css
│   ├── Product.jsx
│   ├── Product.css
│   ├── AddProduct.jsx
│   ├── AddProduct.css
│   ├── EditProduct.jsx
│   ├── ProductDetails.jsx
│   └── ProductDetails.css
├── redux/
│   ├── action.js
│   ├── reducer.js
│   └── store.js
├── App.jsx
└── main.jsx
```

---

## Routes

| Path | Component | Description |
| :--- | :--- | :--- |
| `/` | `Home` | Landing page with hero section and CTAs |
| `/products` | `Product` | Searchable grid of all posts |
| `/add` | `AddProduct` | Form to create a new post |
| `/edit/:id` | `EditProduct` | Form to update an existing post |
| `/products/:id` | `ProductDetails` | Detailed view of a single post |

---

## Design System (Neubrutalism Tokens)

Defined in `Header.css` and reused across all components:

- **Background:** `#faf6e8` (Warm Cream)
- **Surface:** `#ffffff` (Pure White)
- **Ink / Borders / Shadows:** `#0a0a0a` (Pitch Black)
- **Accents:**
  - Yellow: `#ffd000`
  - Pink: `#ff4fd8`
  - Cyan: `#00e5ff`
- **Typography:** `Space Grotesk` (Display/Body) & `Space Mono` (Labels, Badges, Buttons)

> **Optional Font Import:** Add the following inside your `index.html` `<head>` for the exact typographic feel:
> ```html
> <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@600;700;800&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet">
> ```

---

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

---

## License

2026 Your Brand. All rights reserved.