# LMS Frontend

A simple **Library Management System Frontend** built with **React**, **Vite**, **TypeScript**, and **Tailwind CSS**.

---

## Features

- Add, update, delete, and fetch books
- Borrow books
- View summary of borrowed books

---

## Tech Stack

- **React**
- **Vite**
- **TypeScript**
- **Tailwind CSS**
- **Redux Toolkit**
- **RTK Query**

---

## Project Structure

```
lms-frontend/
├── src/
│ ├── app/ # Redux store and hooks
│ ├── assets/ # Images, icons, etc.
│ ├── components/ # Reusable components
│ ├── pages/ # Application pages
│ ├── services/ # API communication
│ ├── types/ # TypeScript types
│ ├── App.tsx # Main app component
│ ├── main.tsx # Entry point
│ └── index.css # Global styles
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

---

## Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/lms-frontend.git
cd lms-frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Create a `.env` file in the root directory and add:

```bash
VITE_API_BASE_URL=http://localhost:5000
```

Replace `http://localhost:5000` with your actual backend API URL.

### 4. Start the development server

```bash
npm run dev
```

The server will start on: `http://localhost:5173` (or another port if 5173 is busy)

---

## Scripts

- `npm run dev` – Start the development server
- `npm run build` – Build for production
- `npm run lint` – Lint the code
- `npm run preview` – Preview the production build
