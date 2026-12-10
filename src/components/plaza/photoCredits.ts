// Real photos of Elissa shown in the plaza (src/assets/plaza/gallery/). They are free-licence photos
// from Wikimedia Commons whose licences require naming the author, so every photo used is listed here.
export type PhotoCredit = {
  id: string;
  title: string;
  author: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
};

const COMMONS = "https://commons.wikimedia.org/wiki/File:";
const BY3 = "https://creativecommons.org/licenses/by/3.0/";

export const PHOTO_CREDITS: Array<PhotoCredit> = [
  {
    id: "photo-2009",
    title: "إليسا على المسرح، 2009",
    author: "Ahmed Zayer",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    sourceUrl: `${COMMONS}Elissar_Zakaria_Khoury.jpg`,
  },
  {
    id: "photo-2012",
    title: "إليسا في حفل، 24 أغسطس 2012",
    author: "Samar Kai — listenarabic.com",
    license: "CC BY 3.0",
    licenseUrl: BY3,
    sourceUrl: `${COMMONS}Elissa_-_August_24,_2012.jpg`,
  },
  {
    id: "photo-2019",
    title: "إليسا في مهرجان موازين، 26 يونيو 2019",
    author: "Lalla plus",
    license: "CC BY 3.0",
    licenseUrl: BY3,
    sourceUrl: `${COMMONS}Elissa,_Mawazine,_Lalla_plus_-_Jun_26,_2019_03.jpg`,
  },
  {
    id: "photo-stage",
    title: "إليسا في مهرجان موازين، 26 يونيو 2019",
    author: "Lalla plus",
    license: "CC BY 3.0",
    licenseUrl: BY3,
    sourceUrl: `${COMMONS}Elissa,_Mawazine,_Lalla_plus_-_Jun_26,_2019_06.jpg`,
  },
];
