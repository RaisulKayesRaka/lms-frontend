import { Link } from "react-router";
import toast from "react-hot-toast";
import { useGetBooksQuery, useDeleteBookMutation } from "../services/booksApi";

export default function BooksList() {
  const { data, isLoading } = useGetBooksQuery();
  const [deleteBook] = useDeleteBookMutation();

  const handleDelete = (id: string) => {
    toast((t) => (
      <div className="flex flex-col gap-4 p-2">
        <div className="font-semibold">
          Are you sure you want to delete this book?
        </div>
        <div className="flex justify-end gap-3">
          <button
            onClick={() => toast.dismiss(t.id)}
            className="rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900  ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              deleteBook(id)
                .unwrap()
                .then(() => {
                  toast.success("Book deleted successfully!");
                })
                .catch(() => {
                  toast.error("Failed to delete book.");
                });
              toast.dismiss(t.id);
            }}
            className="rounded-md bg-red-600 px-3 py-2 text-sm font-semibold text-white  hover:bg-red-500"
          >
            Delete
          </button>
        </div>
      </div>
    ));
  };

  if (isLoading) return <p className="text-center py-8">Loading books...</p>;

  return (
    <div className="mx-auto w-11/12 max-w-screen-xl py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-bold  text-gray-900">Books List</h1>
        <Link
          to="/create-book"
          className="rounded-md bg-sky-600 px-3.5 py-2.5 text-sm font-semibold text-white  hover:bg-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
        >
          Add Book
        </Link>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg  overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full divide-y divide-gray-200">
            <thead className="bg-slate-50">
              <tr>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider"
                >
                  Title
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider"
                >
                  Author
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider"
                >
                  Genre
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider"
                >
                  ISBN
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider"
                >
                  Copies
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider"
                >
                  Availability
                </th>
                <th scope="col" className="relative px-6 py-3">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {data?.data.map((book) => (
                <tr key={book._id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    <Link
                      to={`/books/${book._id}`}
                      className="font-medium text-sky-600 hover:text-sky-800"
                    >
                      {book.title}
                    </Link>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {book.author}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {book.genre}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {book.isbn}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {book.copies}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {book.copies > 0 ? "Available" : "Unavailable"}
                  </td>
                  <td className="px-6 py-4 flex gap-4 whitespace-nowrap text-right text-sm font-medium">
                    <Link
                      to={`/edit-book/${book._id}`}
                      className="text-amber-600 hover:text-amber-800"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(book._id!)}
                      className="text-red-600 hover:text-red-800"
                    >
                      Delete
                    </button>
                    {book.copies > 0 ? (
                      <Link
                        to={`/borrow/${book._id}`}
                        className="text-green-600 hover:text-green-800"
                      >
                        Borrow
                      </Link>
                    ) : (
                      <span className="text-slate-400 cursor-not-allowed">
                        Borrow
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
