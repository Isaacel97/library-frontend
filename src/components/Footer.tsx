export default function Footer() {
  return (
    <footer className="w-full mt-8">
        <div className="w-full max-w-3xl mx-auto text-center text-sm text-gray-500 py-4">
          © {new Date().getFullYear()} · Desarrollado por: Isaac Candelario
        </div>
    </footer>
  );
}