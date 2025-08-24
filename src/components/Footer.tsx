export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-gray-200">
      <div className="mx-auto w-11/12 max-w-screen-xl text-center py-6">
        <p className="text-sm text-slate-500">
          &copy; {new Date().getFullYear()} Library Management System
        </p>
      </div>
    </footer>
  );
}
