import type { Strings } from './en'

/** The Kiswahili display name for a string from src/data, or the string itself (English, or a proper name). */
export function dataName(t: Strings, s: string): string {
  return t.dataNames[s] ?? s
}
