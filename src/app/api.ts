import axios from 'axios';
import { Book } from '../utils/types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export const getBooks = async (): Promise<Book[]> => {
  const res = await axios.get(`${API_URL}/books`);
  return res.data;
};

export const upsertBook = async (book: { author: string; title: string; price: number }): Promise<Book> => {
  const res = await axios.post(`${API_URL}/books`, book);
  return res.data;
};

export const updateBook = async (id: string, book: { author: string; title: string; price: number }): Promise<Book> => {
  const res = await axios.put(`${API_URL}/books/${id}`, book);
  return res.data;
};

export const deleteBook = async (id: string): Promise<void> => {
  await axios.delete(`${API_URL}/books/${id}`);
};
