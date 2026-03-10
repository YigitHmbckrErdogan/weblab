import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Card from './components/Card';
import Alert from './components/Alert';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors">
      
      {/* 1. Menü */}
      <Navbar />

      {/* 2. Karşılama Alanı */}
      <Hero />

      {/* 3. Projeler Kısmı (Örnek Kartlar) */}
      <main className="max-w-7xl mx-auto px-6 py-12 space-y-12">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white border-b dark:border-gray-800 pb-4">
          Öne Çıkan Projeler
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card title="E-Ticaret Sitesi" variant="elevated">
            React ve Tailwind kullanarak geliştirilmiş modern bir alışveriş platformu.
          </Card>
          <Card title="Hava Durumu Uygulaması" variant="outlined">
            API kullanarak anlık hava durumunu gösteren karanlık tema destekli uygulama.
          </Card>
          <Card title="DiaMate (Gelecek Proje)" variant="filled">
            Tip 1 diyabet hastaları için özel takip ve yönetim asistanı.
          </Card>
        </div>

        {/* 4. Küçük Bir Bilgi Notu */}
        <div className="pt-12">
          <Alert variant="info" title="Not">
            Bu portfolyo Tailwind CSS v4 ve React bileşen mimarisi ile baştan aşağı yenilenmiştir.
          </Alert>
        </div>
      </main>

    </div>
  );
}

export default App;