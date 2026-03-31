export default function Footer() {
  return (
    <footer className="bg-white dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800 py-8 text-center text-gray-500 dark:text-gray-400">
      <p>© {new Date().getFullYear()} Portfolyo. Tüm hakları saklıdır.</p>
    </footer>
  );
}