export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-lpc-purple-deep text-white">
      <div className="mx-auto w-full max-w-6xl px-5 pt-8 sm:px-8">
        <div className="border-t border-white/12 py-6 text-center text-[0.82rem] text-white/60">
          <p>
            © {year} Laurier Private Capital. A student organization at
            Wilfrid Laurier University.
          </p>
        </div>
      </div>
    </footer>
  );
}
