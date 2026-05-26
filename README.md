# 📚 BookShelf — Book Management System

A modern, full-featured **Book Management System** built with **React 19**, **TanStack Query**, and **Tailwind CSS v4**. The application enables users to perform complete CRUD operations on a book collection with real-time search, genre filtering, and a polished dark-mode UI.

> **Live Demo:** [https://bookshelf-nexgensis.vercel.app/](https://bookshelf-nexgensis.vercel.app/)

---

## ✨ Features

| Feature | Description |
|---|---|
| **View Books** | Responsive grid layout displaying title, author, genre, and publication year |
| **Add Book** | Modal form with validation to add new entries |
| **Edit Book** | Pre-populated form to update existing book details |
| **Delete Book** | Confirmation dialog with safe-delete UX |
| **Search** | Real-time search by title or author with **debounced input** (300ms) |
| **Genre Filter** | Dynamic dropdown populated from existing book genres |
| **Loading States** | Custom animated spinner during API calls |
| **Error Handling** | Graceful error states with user-friendly messages |
| **Toast Notifications** | Success/error feedback for all CRUD operations |
| **404 Page** | Catch-all route for unmatched paths |
| **Responsive Design** | Fully responsive — mobile, tablet, and desktop |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **UI Library** | React 19 |
| **Build Tool** | Vite 8 |
| **Styling** | Tailwind CSS v4 (design token system via `@theme`) |
| **Server State** | TanStack Query (React Query v5) |
| **HTTP Client** | Axios |
| **Routing** | React Router v7 |
| **Icons** | Lucide React |
| **Notifications** | React Hot Toast |
| **API** | MockAPI (RESTful CRUD) |
| **Deployment** | Vercel |

---

## 📁 Project Structure

```
src/
├── app/
│   └── providers/
│       └── QueryProvider.jsx          # TanStack Query provider + devtools
│
├── features/
│   └── books/
│       ├── api/
│       │   └── booksApi.js            # Axios CRUD functions
│       ├── components/
│       │   ├── BookCard.jsx           # Individual book card
│       │   ├── BookForm.jsx           # Add/Edit modal form
│       │   ├── BookList.jsx           # Grid layout + state delegation
│       │   ├── SearchBar.jsx          # Debounced search input
│       │   ├── GenreFilter.jsx        # Genre dropdown filter
│       │   └── DeleteModal.jsx        # Delete confirmation dialog
│       ├── hooks/
│       │   ├── useBooks.js            # useQuery hook for fetching books
│       │   └── useBookMutations.js    # useMutation hooks (add/update/delete)
│       ├── pages/
│       │   └── BooksPage.jsx          # Main page — orchestrates all components
│       └── utils/
│           └── filterBooks.js         # Client-side search + genre filter logic
│
├── shared/
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.jsx             # Variant-based button (primary/secondary/danger/ghost)
│   │   │   ├── Input.jsx              # Themed input with label support
│   │   │   ├── Loader.jsx             # Animated loading spinner
│   │   │   ├── EmptyState.jsx         # Empty collection placeholder
│   │   │   ├── ErrorState.jsx         # Error display component
│   │   │   └── NotFound.jsx           # 404 page
│   │   └── layout/
│   │       ├── Navbar.jsx             # Sticky navbar with glassmorphism
│   │       └── Container.jsx          # Responsive max-width wrapper
│   └── hooks/
│       └── useDebounce.js             # Generic debounce hook
│
├── lib/
│   ├── axios.js                       # Axios instance with base URL + timeout
│   └── queryClient.js                 # QueryClient with caching defaults
│
├── routes/
│   └── AppRoutes.jsx                  # Route definitions
│
├── App.jsx                            # Root component + Toaster
├── main.jsx                           # Entry point
└── index.css                          # Design token system (all theme colors)
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/RikSin7/nexgensis-assessment.git
cd nexgensis-assessment

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`

> The `.env` file is included in the repository with the API base URL pre-configured — no additional setup needed.

### Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |

---

## 🌐 API Integration

The application integrates with **MockAPI** for persistent CRUD operations:

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/books` | Fetch all books |
| `GET` | `/books/:id` | Fetch a single book |
| `POST` | `/books` | Create a new book |
| `PUT` | `/books/:id` | Update an existing book |
| `DELETE` | `/books/:id` | Delete a book |

**Request/Response schema:**
```json
{
  "id": "1",
  "title": "The Great Gatsby",
  "author": "F. Scott Fitzgerald",
  "genre": "Fiction",
  "publicationYear": 1925
}
```

---

## 🎨 Design System

All colors are defined as **CSS custom properties** in `index.css` using Tailwind CSS v4's `@theme` directive. This enables a fully centralized, token-based design system — changing a single variable updates the entire UI:

```css
@theme inline {
  --color-background: #09090b;
  --color-surface: #18181b;
  --color-primary: #6366f1;
  --color-text: #fafafa;
  --color-danger: #ef4444;
  /* ... */
}
```

**Key design decisions:**
- **Dark-first theme** with zinc/indigo palette for a modern, premium aesthetic
- **Glassmorphism** navbar with `backdrop-blur`
- **Hover micro-interactions** — cards lift, glow effects, icon color transitions
- **Variant-based Button** component (`primary`, `secondary`, `danger`, `ghost`)
- **Consistent focus rings** using `primary-muted` across all form controls

---

## 🏗️ Architecture Decisions

| Decision | Rationale |
|---|---|
| **Feature-based structure** | Co-locates API, hooks, components, and utils per domain for scalability |
| **TanStack Query** | Handles caching, background refetching, loading/error states — avoids manual `useEffect` data-fetching |
| **Custom hooks** (`useBooks`, `useBookMutations`) | Encapsulates data logic away from UI components |
| **Debounced search** | Prevents excessive filtering on every keystroke (300ms delay) |
| **Memoized genre list** | `useMemo` avoids recalculating available genres on every render |
| **Centralized Axios instance** | Single source for base URL, headers, and timeout configuration |
| **Query invalidation** | Mutations automatically refresh the book list via `invalidateQueries` |

---

## 📦 Deployment

The app is deployed on **Vercel** with continuous deployment from the `main` branch.

**To deploy your own instance:**

1. Push the repository to GitHub
2. Import the project on [vercel.com](https://vercel.com)
3. Add the environment variable `VITE_API_BASE_URL` in **Settings → Environment Variables**
4. Deploy — Vercel auto-detects the Vite framework

---

## 📄 License

This project was built as part of the **Nexgensis** assessment.
