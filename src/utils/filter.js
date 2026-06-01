export async function getTranslationFile(translation, folderName) {
  const data = await import(
    `../assets/mock data/${folderName}/${translation}.js`
  );
  return data;
}
