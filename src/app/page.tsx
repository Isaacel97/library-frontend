'use client';

import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { getBooks, upsertBook, deleteBook } from './api';
import { BookFormRow, BookList, Footer } from '@/components';
import { Book } from '../utils/types';
import { v4 as uuid } from 'uuid';
import toast from 'react-hot-toast';

export default function Home() {
  const queryClient = useQueryClient();
  const { data: books = [] } = useQuery({
    queryKey: ['books'],
    queryFn: getBooks,
  });

  const plainBooks = books.map(b => ({
    id: b.id,
    author: b.author,
    title: b.title,
    price: b.price,
  }));
  const [localRows, setLocalRows] = useState<Book[]>([]);

  const addRow = () => setLocalRows([...localRows, { id: uuid(), author: '', title: '', price: 0 }]);

  const handleSave = async (row: Book) => {
    try {
      await upsertBook({
        author: row.author,
        title: row.title,
        price: row.price,
      });
      toast.success('Libro guardado correctamente');
      queryClient.invalidateQueries({queryKey: ['books']});
      setLocalRows(localRows.filter((r) => r.id !== row.id));
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Error al guardar el libro');
    }
  };

  const handleDelete = async (id: any, author: any, title: any) => {
    try {
      if (author && title) {
        const bookInApi = books.find(b => b.author === author && b.title === title);
        if (bookInApi) {
          await deleteBook(bookInApi.id);
          toast.success('Libro eliminado correctamente');
          queryClient.invalidateQueries({ queryKey: ['books'] });
        }
      }
      setLocalRows(localRows.filter((r) => r.id !== id));
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Error al eliminar el libro');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 flex flex-col items-center py-6 px-2">
      <div className="w-full max-w-3xl">
        <h1 className="text-3xl font-bold text-center mb-6 text-blue-700">Gestión de Libros</h1>
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="flex justify-between items-center mb-4">
            <span className="text-xl font-semibold text-gray-700">Formulario CRUD</span>
            <button
              onClick={addRow}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded shadow transition"
            >
              + Agregar Libro
            </button>
          </div>
          <div className="space-y-4">
            {localRows.length === 0 && (
              <div className="text-gray-400 text-center py-4">No hay libros nuevos. Usa el botón "+" para agregar.</div>
            )}
            {localRows.map((r) => (
              <BookFormRow
                key={r.id}
                book={r}
                onSave={data => handleSave({ ...r, ...data })}
                onDelete={(id, author, title) => handleDelete(id, author, title)}
              />
            ))}
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <span className="text-xl font-semibold text-gray-700 block mb-4">Lista de Libros</span>
          {books.length > 0 ? (
            <BookList books={plainBooks} />
          ) : (
            <div className="text-gray-400 text-center py-4">No hay libros registrados.</div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
