import * as dataEn from "./data.js";
import * as dataFr from "./data.fr.js";

const dataByLang = {
  en: dataEn,
  fr: dataFr,
};

export function getData(lang) {
  return dataByLang[lang] ?? dataByLang.en;
}
