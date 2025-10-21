'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { Book } from '../utils/types';

const bookSchema = z.object({
  author: z.string().min(1, 'Autor requerido'),
  title: z.string().min(1, 'Título requerido'),
  price: z.number().min(0, 'Precio debe ser >=0'),
});

type FormData = z.infer<typeof bookSchema>;

type Props = {
  book?: Book;
  onSave: (data: FormData) => void;
  onDelete?: (id?: string, author?: string, title?: string) => void;
};

export default function BookFormRow({ book, onSave, onDelete }: Props) {
  const { register, handleSubmit, getValues, setValue } = useForm<FormData>({
    resolver: zodResolver(bookSchema),
    defaultValues: book || { author: '', title: '', price: 0 },
  });

  const clampPrice = () => {
    const vals = getValues();
    const v = vals.price;
    if (typeof v === 'number' && Number.isFinite(v) && v < 0) {
      setValue('price', 0, { shouldValidate: true, shouldDirty: true });
    }
  };

  const preventMinus = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === '-') e.preventDefault();
  };

  const handleErrors = (errors: any) => {
    if (errors.author) {
      toast.error(errors.author.message || 'Autor requerido');
    } else if (errors.title) {
      toast.error(errors.title.message || 'Título requerido');
    } else if (errors.price) {
      toast.error(errors.price.message || 'Precio inválido');
    } else {
      toast.error('Revisa los campos del formulario');
    }
  };

return (
    <form
      onSubmit={handleSubmit(onSave, handleErrors)}
      className="bg-white rounded-lg p-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
    >
      {/* Inputs: mobile stacked, desktop inline */}
      <div className="flex flex-col gap-2 flex-1 sm:flex-row sm:items-center sm:gap-3">
        <label className="sr-only" htmlFor={`author-${book?.id || 'new'}`}>Autor</label>
        <input
          id={`author-${book?.id || 'new'}`}
          {...register('author')}
          placeholder="Autor"
          className="w-full sm:w-1/3 border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
          aria-label="Autor"
        />

        <label className="sr-only" htmlFor={`title-${book?.id || 'new'}`}>Título</label>
        <input
          id={`title-${book?.id || 'new'}`}
          {...register('title')}
          placeholder="Título"
          className="w-full sm:w-1/2 border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
          aria-label="Título"
        />

        <label className="sr-only" htmlFor={`price-${book?.id || 'new'}`}>Precio</label>
        <div className="w-full sm:w-40 flex items-center">
          <span className="px-2 text-gray-600">$</span>
          <input
            id={`price-${book?.id || 'new'}`}
            type="number"
            step="0.01"
            min={0}
            inputMode="decimal"
            {...register('price', { valueAsNumber: true })}
            placeholder="0.00"
            className="w-full border rounded px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
            onKeyDown={preventMinus}
            onWheel={(e) => (e.currentTarget as HTMLInputElement).blur()}
            onBlur={clampPrice}
            aria-label="Precio"
          />
        </div>
      </div>

      {/* Actions: submit + delete */}
      <div className="flex gap-2 items-center justify-end">
        <button
          type="submit"
          className="bg-green-600 hover:bg-green-700 text-white font-medium px-3 py-2 rounded shadow-sm text-sm transition"
        >
          Guardar
        </button>

        {onDelete && (
          <button
            type="button"
            onClick={() => {
              const { author, title } = getValues();
              onDelete(book?.id, author, title);
            }}
            className="bg-red-500 hover:bg-red-600 text-white font-medium px-3 py-2 rounded shadow-sm text-sm transition"
            aria-label="Eliminar fila"
          >
            Eliminar
          </button>
        )}
      </div>
    </form>
  );
}
