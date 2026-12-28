import { Language } from '../types';

export const SITE_URL = 'https://imposterplay.com';

export function gamePath(language: Language): string {
  if (language === Language.EN) return '/';
  return language === Language.ZH ? '/zh/' : `/${language}/`;
}

export const SEO_META: Record<Language, {
  title: string;
  description: string;
}> = {
  [Language.EN]: {
    title: 'ImposterPlay | Free Pass-and-Play Word Game',
    description: 'Play Imposter with 3–12 people on one device. Share clues about a secret word, spot the bluff, and vote in person.',
  },
  [Language.SV]: {
    title: 'Imposter Spel - Socialt Detektivspel | Passa & Spela',
    description: 'Spela Imposter, ett roligt socialt deduktionsspel där spelare ger ledtrådar till ett hemligt ord medan en dold Imposter försöker smälta in. Perfekt för fester och vänner!',
  },
  [Language.FR]: {
    title: 'Jeu Imposteur - Jeu de Dédduction Sociale | Passe & Joue',
    description: 'Jouez à Imposteur, un jeu amusant de déduction sociale où les joueurs donnent des indices sur un mot secret tandis qu\'un Imposteur caché essaie de se fondre. Parfait pour les fêtes et les amis!',
  },
  [Language.ZH]: {
    title: '内鬼游戏 - 社交推理派对游戏 | 传递游戏',
    description: '玩内鬼游戏，一个有趣的社交推理游戏，玩家给一个秘密词提供线索，而一个隐藏的内鬼试图融入。非常适合聚会和朋友！',
  },
  [Language.ES]: {
    title: 'Juego del Impostor - Juego de Mesa de Deducción Social | Pasa y Juega',
    description: 'Juega al Impostor, un divertido juego de deducción social donde los jugadores dan pistas sobre una palabra secreta mientras un Impostor oculto intenta mezclarse. ¡Ideal para fiestas!',
  },
  [Language.HI]: {
    title: 'इम्पोस्टर गेम - सामाजिक कटौती पार्टी गेम | पास एंड प्ले',
    description: 'इम्पोस्टर खेलें, एक मजेदार सामाजिक कटौती खेल जहाँ खिलाड़ी एक गुप्त शब्द के संकेत देते हैं जबकि एक छिपा हुआ इम्पोस्टर घुलने-मिलने की कोशिश करता है। पार्टियों के लिए बिल्कुल सही!',
  },
  [Language.DE]: {
    title: 'Imposter Spiel - Social Deduction Party Spiel | Pass & Play',
    description: 'Spiele Imposter, ein lustiges Social Deduction Spiel, bei dem Spieler Hinweise auf ein geheimes Wort geben, während ein versteckter Imposter versucht, sich anzupassen. Perfekt für Partys!',
  },
  [Language.RU]: {
    title: 'Игра Самозванец - Социальная дедуктивная пати-игра | Передай и играй',
    description: 'Играйте в "Самозванца", веселую игру на социальную дедукцию, где игроки дают подсказки к секретному слову, а один скрытый Самозванец пытается не выдать себя. Идеально для вечеринок!',
  }
};
