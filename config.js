/**
 * Configuração pública do Marmota Craft.
 * Quando substituir os assets da Release, atualize apenas filename, size e url.
 * Os arquivos do modpack ficam em GitHub Releases, não na raiz do site.
 */
window.MARMOTA_CONFIG = {
  modpack: {
    version: "1.0.0",
    minecraft: "1.20.1",
    loader: "Forge",
    forge: "47.4.28",
    java: "17",
    ram: "6–8 GB",
    mods: "99"
  },
  downloads: {
    prism: {
      title: "Prism Launcher",
      type: "Instância Prism / MultiMC",
      filename: "Marmota-Craft_Prism_Launcher.zip",
      size: "867,34 MB",
      format: "ZIP",
      url: "https://github.com/jsfael/site-marmota-craft/releases/download/v1.0.0/Marmota-Craft_Prism_Launcher.zip"
    },
    curseforge: {
      title: "CurseForge",
      type: "Perfil CurseForge",
      filename: "Marmota-Craft_Curse_Forge.zip",
      size: "465,71 MB",
      format: "ZIP",
      url: "https://github.com/jsfael/site-marmota-craft/releases/download/v1.0.0/Marmota-Craft_Curse_Forge.zip"
    },
    modrinth: {
      title: "Modrinth",
      type: "Modpack Modrinth",
      filename: "Marmota-Craft_Modrinth.mrpack",
      size: "449,53 MB",
      format: "MRPACK",
      url: "https://github.com/jsfael/site-marmota-craft/releases/download/v1.0.0/Marmota-Craft_Modrinth.mrpack"
    },
    extra: {
      enabled: false,
      title: "Download adicional",
      type: "Arquivo personalizável",
      filename: "",
      size: "",
      format: "ZIP",
      url: "",
      guide: "outro"
    }
  }
};
