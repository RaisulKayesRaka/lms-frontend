import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { createBrowserRouter, RouterProvider } from "react-router";
import { Provider } from "react-redux";
import { store } from "./app/store";
import { Toaster } from "react-hot-toast";

import BooksList from "./pages/BooksList";
import CreateBook from "./pages/CreateBook";
import EditBook from "./pages/EditBook";
import BookDetails from "./pages/BookDetails";
import BorrowForm from "./pages/BorrowForm";
import BorrowSummary from "./pages/BorrowSummary";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <div>Not Found</div>,
    children: [
      { index: true, element: <BooksList /> },
      { path: "books", element: <BooksList /> },
      { path: "create-book", element: <CreateBook /> },
      { path: "edit-book/:id", element: <EditBook /> },
      { path: "books/:id", element: <BookDetails /> },
      { path: "borrow/:bookId", element: <BorrowForm /> },
      { path: "borrow-summary", element: <BorrowSummary /> },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <Toaster />
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>
);
