export async function getTranslationFile(language, folder) {
  const load = code => import(`../assets/mock data/${folder}/${code}.js`);
  try {
    return await load(language);
  } catch (error) {
    if (language === "en" || language === "default") throw error;
    const fallback = { mentions_translations: "mentions", categories_translations: "categories" }[folder];
    if (!fallback) return load("en");
    const data = await load("default");
    return { [fallback + "_" + language]: data[fallback] };
  }
}
