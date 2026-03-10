export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/70 dark:bg-gray-900/80 border-b border-gray-200 dark:border-gray-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Sol Taraf: Logo */}
          <div className="flex-shrink-0 flex items-center">
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Portfolyo.
            </span>
          </div>

          {/* Sağ Taraf: Linkler ve Dark Mode Tuşu */}
          <div className="flex space-x-6 items-center">
            <a href="#hakkimda" className="hidden sm:block text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors">
              Hakkımda
            </a>
            <a href="#projeler" className="hidden sm:block text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors">
              Projeler
            </a>
            
            {/* Şovun Yıldızı: Yeni Tema Tuşumuz */}
            <button
              onClick={() => document.documentElement.classList.toggle('dark')}
              className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 hover:scale-110 transition-transform focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="Tema degistir"
            >
              <span className="dark:hidden">🌙</span>
              <span className="hidden dark:inline">☀️</span>
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
}