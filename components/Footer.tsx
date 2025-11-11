export default function Footer() {
  return (
    <footer className="border-t border-slate-800/60 bg-night-900/80 py-10 text-center text-xs text-slate-500">
      <p>Crafted for the analytical builder pursuing stability, stewardship, and quiet momentum.</p>
      <p className="mt-3 text-slate-600">
        © {new Date().getFullYear()} Logician Systems Studio • Built with deliberate care
      </p>
    </footer>
  );
}
