import { useNavigate, useParams } from "react-router";
import BookForm from "../components/BookForm";

export default function EditBook() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  return (
    <div className="mx-auto w-11/12 max-w-screen-xl py-8">
      <h1 className="text-xl font-bold  text-gray-900 mb-6">Edit Book</h1>
      {id && <BookForm bookId={id} onSuccess={() => navigate("/books")} />}
    </div>
  );
}
