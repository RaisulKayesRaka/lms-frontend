import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import type { Book } from "../types";
import {
  useCreateBookMutation,
  useUpdateBookMutation,
  useGetBookByIdQuery,
} from "../services/booksApi";

interface Props {
  bookId?: string;
  onSuccess: () => void;
}

export default function BookForm({ bookId, onSuccess }: Props) {
  const isEdit = Boolean(bookId);
  const { data } = useGetBookByIdQuery(bookId!, { skip: !isEdit });
  const [createBook] = useCreateBookMutation();
  const [updateBook] = useUpdateBookMutation();

  const [form, setForm] = useState<Book>({
    title: "",
    author: "",
    genre: "",
    isbn: "",
    description: "",
    copies: 1,
    available: true,
  });

  useEffect(() => {
    if (data?.data) setForm(data.data);
  }, [data]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value, type } = e.target;
    const checked =
      type === "checkbox" && "checked" in e.target
        ? (e.target as HTMLInputElement).checked
        : undefined;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (isEdit) {
        await updateBook({
          id: bookId!,
          data: { ...form, copies: Number(form.copies) },
        }).unwrap();
        toast.success("Book updated successfully!");
      } else {
        await createBook({ ...form, copies: Number(form.copies) }).unwrap();
        toast.success("Book created successfully!");
      }
      onSuccess();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "An error occurred");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 bg-white border border-gray-200 rounded-lg p-6 "
    >
      <div>
        <label
          htmlFor="title"
          className="block text-sm font-semibold text-gray-700"
        >
          Title
        </label>
        <input
          id="title"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="e.g., Harry Potter and the Philosopher's Stone"
          className="mt-1 block w-full px-3 py-2 text-sm rounded-md border border-gray-300 focus:outline-none focus:ring-slate-500 focus:border-sky-500"
          required
        />
      </div>
      <div>
        <label
          htmlFor="author"
          className="block text-sm font-semibold text-gray-700"
        >
          Author
        </label>
        <input
          id="author"
          name="author"
          value={form.author}
          onChange={handleChange}
          placeholder="e.g., J.K. Rowling"
          className="mt-1 block w-full px-3 py-2 text-sm rounded-md border border-gray-300 focus:outline-none focus:ring-slate-500 focus:border-sky-500"
          required
        />
      </div>
      <div>
        <label
          htmlFor="genre"
          className="block text-sm font-semibold text-gray-700"
        >
          Genre
        </label>
        <select
          id="genre"
          name="genre"
          value={form.genre}
          onChange={handleChange}
          className="mt-1 block w-full px-3 py-2 text-sm rounded-md border border-gray-300 focus:outline-none focus:ring-slate-500 focus:border-sky-500"
          required
        >
          <option value="">Select Genre</option>
          <option value="FICTION">Fiction</option>
          <option value="NON_FICTION">Non-Fiction</option>
          <option value="SCIENCE">Science</option>
          <option value="HISTORY">History</option>
          <option value="BIOGRAPHY">Biography</option>
          <option value="FANTASY">Fantasy</option>
        </select>
      </div>
      <div>
        <label
          htmlFor="isbn"
          className="block text-sm font-semibold text-gray-700"
        >
          ISBN
        </label>
        <input
          id="isbn"
          name="isbn"
          value={form.isbn}
          onChange={handleChange}
          placeholder="e.g., 	978-0-7475-3269-9"
          className="mt-1 block w-full px-3 py-2 text-sm rounded-md border border-gray-300 focus:outline-none focus:ring-slate-500 focus:border-sky-500"
          required
        />
      </div>
      <div>
        <label
          htmlFor="description"
          className="block text-sm font-semibold text-gray-700"
        >
          Description
        </label>
        <textarea
          id="description"
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="A short summary of the book..."
          rows={4}
          className="mt-1 block w-full px-3 py-2 text-sm rounded-md border border-gray-300 focus:outline-none focus:ring-slate-500 focus:border-sky-500"
          required
        />
      </div>
      <div>
        <label
          htmlFor="copies"
          className="block text-sm font-semibold text-gray-700"
        >
          Copies
        </label>
        <input
          id="copies"
          type="number"
          name="copies"
          value={form.copies}
          onChange={handleChange}
          placeholder="e.g., 5"
          min="0"
          className="mt-1 block w-full px-3 py-2 text-sm rounded-md border border-gray-300 focus:outline-none focus:ring-slate-500 focus:border-sky-500"
          required
        />
      </div>
      <button
        type="submit"
        className="w-full justify-center rounded-md bg-sky-600 px-4 py-2 text-sm font-semibold text-white  hover:bg-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
      >
        {isEdit ? "Update" : "Add"} Book
      </button>
    </form>
  );
}
