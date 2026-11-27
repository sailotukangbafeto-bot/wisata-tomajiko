/**
 * Pusat pengaturan gambar website Kampung Wisata Tomajiko.
 *
 * Untuk mengganti foto, cukup ubah URL/path pada file ini.
 * Foto lokal disimpan di public/images/tomajiko/ dan dipanggil
 * menggunakan path publik, misalnya /images/tomajiko/hero.jpg.
 *
 * Catatan: beberapa foto destinasi masih memakai URL sementara.
 * Ganti dengan dokumentasi asli Tomajiko setelah foto final disiapkan.
 */
export const tomajikoImages = {
  hero: '/images/tomajiko-hero.png',

  destinations: {
    baruMaAdu:
      'https://images.unsplash.com/photo-1473116763249-2faaef81ccda?w=1200&auto=format&fit=crop&q=85',
    batuBalubang:
      'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1200&auto=format&fit=crop&q=85',
  },

  experiences: {
    coastalNature:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200&auto=format&fit=crop&q=85',
  },

  activities: {
    camping:
      'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=1000&auto=format&fit=crop&q=85',
    sunset:
      'https://images.unsplash.com/photo-1472120435266-53107fd0c44a?w=1000&auto=format&fit=crop&q=85',
    panorama:
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1000&auto=format&fit=crop&q=85',
    community:
      '/images/tomajiko-hero.png',
    culinary:
      'https://images.unsplash.com/photo-1547592180-85f173990554?w=1000&auto=format&fit=crop&q=85',
  },
};

export default tomajikoImages;
