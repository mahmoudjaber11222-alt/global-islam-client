const FALLBACK_LANGUAGE = "en";

export function isLanguageSupported(selectedLanguage, supportedLanguages = []) {
  if (supportedLanguages.includes(selectedLanguage)) {
    return true;
  } else {
    return false;
  }
}
export function getFallbackLanguage() {
  return FALLBACK_LANGUAGE;
}
