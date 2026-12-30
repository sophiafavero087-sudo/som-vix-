// Substitua todo o Código.gs. Mantenha a pasta principal privada.
function doGet() {
  const raiz = DriveApp.getFolderById(PropertiesService.getScriptProperties().getProperty("PASTA_RAIZ"));
  const pastas = raiz.getFoldersByName("SOM VIX PUBLICO");
  const musicas = [];
  if (pastas.hasNext()) {
    const pasta = pastas.next();
    if (pastas.hasNext()) throw new Error("Há duas pastas SOM VIX PUBLICO.");
    const arquivos = pasta.getFiles();
    while (musicas.length < 1000 && arquivos.hasNext()) {
      const f = arquivos.next();
      if (!f.getMimeType().startsWith("audio/")) continue;
      if (!/\.(mp3|wav|m4a|aac|ogg|flac)$/i.test(f.getName())) continue;
      const acesso = f.getSharingAccess();
      if (acesso !== DriveApp.Access.ANYONE_WITH_LINK && acesso !== DriveApp.Access.ANYONE) continue;
      musicas.push({id:f.getId(),nome:f.getName(),categoria:"SOM VIX"});
    }
  }
  return ContentService.createTextOutput(JSON.stringify({
    publicacao:"som-vix-publico-v1", musicas:musicas
  })).setMimeType(ContentService.MimeType.JSON);
}