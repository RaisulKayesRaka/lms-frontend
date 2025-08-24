import { baseApi } from "./baseApi";
import type { Book } from "../types";

export const booksApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getBooks: builder.query<{ data: Book[] }, void>({
      query: () => "/books",
      providesTags: ["Books"],
    }),
    getBookById: builder.query<{ data: Book }, string>({
      query: (id) => `/books/${id}`,
      providesTags: ["Books"],
    }),
    createBook: builder.mutation<{ data: Book }, Partial<Book>>({
      query: (book) => ({
        url: "/books",
        method: "POST",
        body: book,
      }),
      invalidatesTags: ["Books"],
      async onQueryStarted(book, { dispatch, queryFulfilled }) {
        const tempId = crypto.randomUUID();

        const patchResult = dispatch(
          booksApi.util.updateQueryData("getBooks", undefined, (draft) => {
            draft.data.push({
              ...(book as Book),
              _id: tempId,
            });
          })
        );

        try {
          const { data: created } = await queryFulfilled;

          dispatch(
            booksApi.util.updateQueryData("getBooks", undefined, (draft) => {
              const book = draft.data.find((b) => b._id === tempId);
              if (book) {
                book._id = created.data._id;
                Object.assign(book, created.data); 
              }
            })
          );
        } catch {
          patchResult.undo();
        }
      },
    }),
    updateBook: builder.mutation<void, { id: string; data: Partial<Book> }>({
      query: ({ id, data }) => ({
        url: `/books/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Books"],
      async onQueryStarted({ id, data }, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          booksApi.util.updateQueryData("getBooks", undefined, (draft) => {
            const book = draft.data.find((b) => b._id === id);
            if (book) Object.assign(book, data);
          })
        );
        try {
          await queryFulfilled;
        } catch {
          patchResult.undo();
        }
      },
    }),
    deleteBook: builder.mutation<void, string>({
      query: (id) => ({
        url: `/books/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Books"],
      async onQueryStarted(id, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          booksApi.util.updateQueryData("getBooks", undefined, (draft) => {
            draft.data = draft.data.filter((b) => b._id !== id);
          })
        );
        try {
          await queryFulfilled;
        } catch {
          patchResult.undo();
        }
      },
    }),
  }),
});

export const {
  useGetBooksQuery,
  useGetBookByIdQuery,
  useCreateBookMutation,
  useUpdateBookMutation,
  useDeleteBookMutation,
} = booksApi;
