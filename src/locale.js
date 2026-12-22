import { createContext, useContext } from 'react'
import { copy } from './data/profile'

export const Locale = createContext('en')

export function useLocale() {
  const lang = useContext(Locale)
  return { lang, t: copy[lang] }
}
