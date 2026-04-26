export const DISORDERS = {
  'Normal': {
    color: '#10B981',
    soft: '#ECFDF5',
    id: {
      name: 'Sehat secara umum',
      blurb:
        'Tidak ada pola gangguan yang menonjol. Pertahankan rutinitas yang menyehatkan: tidur cukup, gerak rutin, dan koneksi sosial yang sehat.',
    },
    en: {
      name: 'Generally well',
      blurb:
        'No striking pattern of disorder. Keep your healthy routines going — steady sleep, regular movement, and supportive social connections.',
    },
  },
  'Depression': {
    color: '#6366F1',
    soft: '#EEF2FF',
    id: {
      name: 'Indikasi depresi',
      blurb:
        'Pola sedih, kelelahan, dan pesimisme yang konsisten. Berbicara dengan profesional bisa sangat membantu memahami apa yang sebenarnya kamu rasakan.',
    },
    en: {
      name: 'Depression indication',
      blurb:
        'A consistent pattern of sadness, fatigue, and pessimism. Speaking to a professional can help you make sense of what you are feeling.',
    },
  },
  'Bipolar Type-1': {
    color: '#F59E0B',
    soft: '#FFFBEB',
    id: {
      name: 'Indikasi Bipolar Tipe-1',
      blurb:
        'Episode euforia tinggi yang sering, dengan perubahan suasana hati ekstrem. Konsultasi profesional sangat dianjurkan untuk evaluasi lebih lanjut.',
    },
    en: {
      name: 'Bipolar Type-1 indication',
      blurb:
        'Frequent high-euphoria episodes with extreme mood swings. Professional evaluation is strongly encouraged.',
    },
  },
  'Bipolar Type-2': {
    color: '#EC4899',
    soft: '#FDF2F8',
    id: {
      name: 'Indikasi Bipolar Tipe-2',
      blurb:
        'Periode depresi dominan dengan episode hipomania yang lebih ringan. Pola ini layak ditelusuri bersama profesional kesehatan mental.',
    },
    en: {
      name: 'Bipolar Type-2 indication',
      blurb:
        'Predominantly depressive periods punctuated by milder hypomanic episodes. Worth exploring with a mental-health professional.',
    },
  },
}

export const DISORDER_KEYS = Object.keys(DISORDERS)
