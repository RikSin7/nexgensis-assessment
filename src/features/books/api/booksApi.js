import { api } from "../../../lib/axios";

export const fetchBooks = async () => {
  const { data } = await api.get('/books');
  console.log("FETCH BOOKS CALLED");
  return data;
};

export const fetchBookById = async (id) => {
  const { data } = await api.get(`/books/${id}`);
  return data;
};

export const addBook = async (newBook) => {
  const { data } = await api.post('/books', newBook);
  return data;
};

export const updateBook = async ({ id, ...updates }) => {
  const { data } = await api.put(`/books/${id}`, updates);
  return data;
};

export const deleteBook = async (id) => {
  const { data } = await api.delete(`/books/${id}`);
  return data;
};