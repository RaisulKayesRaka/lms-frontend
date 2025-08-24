import { useParams, Link } from "react-router";
import { useGetBookByIdQuery } from "../services/booksApi";

export default function BookDetails() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading } = useGetBookByIdQuery(id!);

  if (isLoading) return <p className="text-center py-8">Loading...</p>;

  const book = data?.data;

  return (
    <div className="mx-auto w-11/12 max-w-screen-xl py-8">
      <h1 className="text-xl font-bold  text-gray-900 mb-6">{book?.title}</h1>
      <div className="bg-white border border-gray-200 rounded-lg  p-6 space-y-3">
        <div className="flex justify-between border-b py-2">
          <span className="font-medium text-gray-600">Author</span>
          <span className="text-gray-800">{book?.author}</span>
        </div>
        <div className="flex justify-between border-b py-2">
          <span className="font-medium text-gray-600">Genre</span>
          <span className="text-gray-800">{book?.genre}</span>
        </div>
        <div className="flex justify-between border-b py-2">
          <span className="font-medium text-gray-600">ISBN</span>
          <span className="text-gray-800">{book?.isbn}</span>
        </div>
        <div className="flex justify-between border-b py-2">
          <span className="font-medium text-gray-600">Copies Available</span>
          <span className="text-gray-800">{book?.copies}</span>
        </div>
        <div className="pt-2">
          <span className="font-medium text-gray-600">Description</span>
          <p className="text-gray-800 mt-1">{book?.description}</p>
        </div>
      </div>
      <Link
        to="/books"
        className="inline-block mt-6 rounded-md bg-slate-100 px-3.5 py-2.5 text-sm font-semibold text-slate-700  hover:bg-slate-200"
      >
        &larr; Back to list
      </Link>
    </div>
  );
}
