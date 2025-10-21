import { Book, formatPrice } from '../utils/types';

type Props = {
  books: Book[];
};

export default function BookList({ books }: Props) {
  const total = books.reduce((acc, b) => acc + b.price, 0);

  if (!books || books.length === 0) {
    return (
      <div className="p-6 text-center text-gray-500">
        No hay libros registrados.
      </div>
    );
  }

  return (
    <div className="mt-4">
            {/* Desktop / Tablet: tabla */}
      <div className="hidden sm:block overflow-x-auto rounded-md shadow-sm border bg-white">
        <table className="w-full min-w-[640px]">
          <thead className="bg-gray-50 sticky top-0">
            <tr className="text-left text-sm text-gray-600">
              <th className="px-4 py-3">Autor</th>
              <th className="px-4 py-3">Título</th>
              <th className="px-4 py-3 text-right">Precio</th>
            </tr>
          </thead>
          <tbody>
            {books.map((b, i) => (
              <tr
                key={b.id}
                className={`text-sm text-gray-700 hover:bg-gray-50 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
              >
                <td className="px-4 py-3 align-top">{b.author}</td>
                <td className="px-4 py-3 align-top">{b.title}</td>
                <td className="px-4 py-3 text-right align-top font-medium">{formatPrice(b.price)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="px-4 py-3 border-t bg-gray-50 flex justify-end items-center">
          <span className="text-sm text-gray-600 mr-2">Total:</span>
          <span className="text-lg font-semibold">{formatPrice(total)}</span>
        </div>
      </div>

      {/* Mobile: cards */}
      <div className="sm:hidden space-y-3">
        {books.map((b) => (
          <div key={b.id} className="bg-white border rounded-lg p-3 shadow-sm">
            <div className="flex justify-between items-start">
              <div>
                <div className="text-sm text-gray-600">Autor</div>
                <div className="font-medium text-gray-800">{b.author}</div>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-600">Precio</div>
                <div className="font-medium text-gray-800">{formatPrice(b.price)}</div>
              </div>
            </div>
            <div className="mt-2">
              <div className="text-sm text-gray-600">Título</div>
              <div className="text-sm text-gray-800">{b.title}</div>
            </div>
          </div>
        ))}

        <div className="bg-white border rounded-lg p-3 shadow-sm flex justify-between items-center">
          <span className="text-sm text-gray-600">Total</span>
          <span className="text-lg font-semibold">{formatPrice(total)}</span>
        </div>
      </div>
    </div>
  );
}
