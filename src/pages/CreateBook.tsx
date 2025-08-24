import { useNavigate } from "react-router";
import BookForm from "../components/BookForm";

export default function CreateBook() {
  const navigate = useNavigate();

  return (
    <div className="mx-auto w-11/12 max-w-screen-xl py-8">
      <h1 className="text-xl font-bold  text-gray-900 mb-6">Add New Book</h1>
      <BookForm onSuccess={() => navigate("/books")} />
    </div>
  );
}
