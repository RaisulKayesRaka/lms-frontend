import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { useBorrowBookMutation } from "../services/borrowApi";
import toast from "react-hot-toast";
import { useGetBookByIdQuery } from "../services/booksApi";

export default function BorrowForm() {
  const { bookId } = useParams<{ bookId: string }>();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [dueDate, setDueDate] = useState("");
  const [borrowBook] = useBorrowBookMutation();
  const { data: bookData } = useGetBookByIdQuery(bookId as string);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookId) return;
    await toast.promise(
      borrowBook({ book: bookId, quantity, dueDate }).unwrap(),
      {
        loading: "Borrowing book...",
        success: "Book borrowed successfully!",
        error: "Failed to borrow book",
      }
    );
    navigate("/borrow-summary");
  };

  return (
    <div className="mx-auto w-11/12 max-w-screen-xl py-8">
      <h1 className="text-xl font-bold  text-gray-900 mb-6">Borrow Book</h1>
      <div>
        <h2 className="font-semibold text-gray-800 mb-2">
          Borrowing: {bookData?.data?.title}
        </h2>
        <p className="text-sm text-gray-600 mb-4">
          Available Copies:{" "}
          {bookData?.data?.copies}
        </p>
      </div>
      <form
        onSubmit={handleSubmit}
        className="space-y-6 bg-white border border-gray-200 rounded-lg p-6 "
      >
        <div>
          <label
            htmlFor="quantity"
            className="block text-sm font-semibold text-gray-700"
          >
            Quantity
          </label>
          <input
            id="quantity"
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            placeholder="Quantity"
            className="mt-1 block w-full px-3 py-2 text-sm rounded-md border border-gray-300 focus:outline-none focus:ring-slate-500 focus:border-sky-500"
            required
            min={1}
            max={bookData?.data?.copies}
          />
        </div>
        <div>
          <label
            htmlFor="dueDate"
            className="block text-sm font-semibold text-gray-700"
          >
            Due Date
          </label>
          <input
            id="dueDate"
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="mt-1 block w-full px-3 py-2 text-sm rounded-md border border-gray-300 focus:outline-none focus:ring-slate-500 focus:border-sky-500"
            required
          />
        </div>
        <button
          type="submit"
          className="w-full justify-center rounded-md bg-sky-600 px-4 py-2 text-sm font-semibold text-white  hover:bg-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
        >
          Borrow
        </button>
      </form>
    </div>
  );
}
