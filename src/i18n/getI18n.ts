import en from './dictionaries/en.json'
import es from './dictionaries/es.json'

const dictionaries = { en, es }

export function getLocale(locale: string | undefined) {
  return locale === 'es' ? 'es' : 'en'
}

export function getI18n(currentLocale: string | undefined) {
  return dictionaries[getLocale(currentLocale)]
}
