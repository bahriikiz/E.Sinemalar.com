export const TUR_SLUGS = ['aksiyon', 'komedi', 'dram', 'korku', 'bilim-kurgu', 'romantik'] as const;

export type TurSlug = (typeof TUR_SLUGS)[number];

export function isTurSlug(value: string): value is TurSlug {
  return (TUR_SLUGS as readonly string[]).includes(value);
}

type TurDef = {
  genreId: string;
  h1: string;
  title: string;
  description: string;
};

export const TUR_DEF: Record<TurSlug, TurDef> = {
  aksiyon: {
    genreId: '28',
    h1: 'Aksiyon Filmleri ve Dizileri',
    title: 'Aksiyon filmleri ve dizileri — tür rehberi',
    description:
      'Aksiyon türünün temposu, sahne ekonomisi ve dizi-film farkları üzerine rehber; süzgeçli listelere doğal geçişler.',
  },
  komedi: {
    genreId: '35',
    h1: 'Komedi Filmleri ve Dizileri',
    title: 'Komedi filmleri ve dizileri — tür rehberi',
    description:
      'Komedi tonları, mizah ritmi ve romantik komedi ayrımı üzerine okuma; film ve dizi listelerine yönlendiren vitrin.',
  },
  dram: {
    genreId: '18',
    h1: 'Dram Filmleri ve Dizileri',
    title: 'Dram filmleri ve dizileri — tür rehberi',
    description:
      'Dramın duygusal ağırlığı, karakter derinliği ve gerilimle komşuluğu üzerine sakin bir keşif çerçevesi.',
  },
  korku: {
    genreId: '27',
    h1: 'Korku Filmleri ve Dizileri',
    title: 'Korku filmleri ve dizileri — tür rehberi',
    description:
      'Tehdidin kaynağı, bekleyiş düzeni ve dizi-film ritmi üzerine korku türü için rehber ve liste bağlantıları.',
  },
  'bilim-kurgu': {
    genreId: '878',
    h1: 'Bilim Kurgu Filmleri ve Dizileri',
    title: 'Bilim kurgu filmleri ve dizileri — tür rehberi',
    description:
      'Kural setleri, dünya inşası ve fantastik komşuluğu üzerine bilim kurgu keşfi; süzgeçli listelere geçişler.',
  },
  romantik: {
    genreId: '10749',
    h1: 'Romantik Filmleri ve Dizileri',
    title: 'Romantik filmler ve diziler — tür rehberi',
    description:
      'Yakınlık dinamiği, tempo ve dram romantizmi ayrımı üzerine romantik tür rehberi; film ve dizi listeleriyle köprü.',
  },
};
