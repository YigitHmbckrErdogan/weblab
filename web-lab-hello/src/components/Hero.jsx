import Button from './Button';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white dark:bg-gray-950 py-24 sm:py-32 transition-colors">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col items-center text-center">
        
        {/* Başlık (O havalı geçişli yazı burada) */}
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-6xl">
          Merhaba, Ben <span className="text-blue-600 dark:text-blue-400">Vael</span>. 
          <br /> Yazılım Mühendisliği Öğrencisiyim.
        </h1>
        
        {/* Alt Metin */}
        <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-400 max-w-2xl">
          Modern web teknolojileri ile kullanıcı dostu, hızlı ve karanlık tema destekli uygulamalar geliştiriyorum. 
          Fırat Üniversitesi'nde geleceği kodluyorum.
        </p>

        {/* Aksiyon Butonları (Az önce yaptığımız Button bileşenini kullanıyoruz) */}
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Button variant="primary" size="lg">
            Projelerimi Gör
          </Button>
          <Button variant="ghost" size="lg">
            İletişime Geç →
          </Button>
        </div>

      </div>
      
      {/* Arka Plan Süsü (Karanlık temada parlayan bir daire) */}
      <div className="absolute top-0 -z-10 h-full w-full bg-white dark:bg-gray-950">
        <div className="absolute bottom-auto left-auto right-0 top-0 h-[500px] w-[500px] -translate-x-[30%] translate-y-[20%] rounded-full bg-[rgba(173,109,244,0.5)] opacity-50 blur-[80px] dark:bg-[rgba(29,78,216,0.15)]"></div>
      </div>
    </section>
  );
}