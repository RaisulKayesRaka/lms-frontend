import { baseApi } from "./baseApi";
import type { BorrowRequest, BorrowSummaryItem } from "../types";

export const borrowApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    borrowBook: builder.mutation<void, BorrowRequest>({
      query: (body) => ({
        url: "/borrow",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Borrow", "Books"],
    }),
    getBorrowSummary: builder.query<{ data: BorrowSummaryItem[] }, void>({
      query: () => "/borrow",
      providesTags: ["Borrow"],
    }),
  }),
});

export const { useBorrowBookMutation, useGetBorrowSummaryQuery } = borrowApi;
