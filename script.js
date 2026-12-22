(() => {
  "use strict";

  const config = window.MARMOTA_CONFIG;
  if (!config || !config.modpack || !config.downloads) {
    document.getElementById("download-footnote").textContent = "Não foi possível carregar config.js.";
    return;
  }

  const $ = (id) => document.getElementById(id);
  const spec = config.modpack;
  const downloads = config.downloads;
  const activeDownloads = Object.fromEntries(
    Object.entries(downloads).filter(([, file]) => file.enabled !== false)
  );
  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
  const display = (value) => String(value ?? "").trim() || "A confirmar";

  $("pack-version").textContent = `Versão ${display(spec.version)}`;
  $("spec-minecraft").textContent = display(spec.minecraft);
  $("spec-loader").textContent = `${display(spec.loader)} ${display(spec.forge)}`;
  $("spec-java").textContent = display(spec.java);
  $("spec-ram").textContent = display(spec.ram);
  const serverAddress = String(config.serverAddress ?? "").trim();
  $("server-address").textContent = display(serverAddress);
  $("copy-server").disabled = !serverAddress;

  function safeDownloadURL(value) {
    if (!value || !String(value).trim()) return null;
    try {
      const url = new URL(value.trim(), window.location.href);
      if (url.protocol !== "https:" && url.protocol !== "http:") return null;
      return url.href;
    } catch {
      return null;
    }
  }

  const fileLabels = { prism: "PR", curseforge: "CF", modrinth: "MR", extra: "EX" };
  const cards = Object.entries(activeDownloads).map(([id, file]) => {
    const url = safeDownloadURL(file.url);
    const action = url
      ? `<a class="btn btn-primary" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" aria-label="Baixar ${escapeHtml(file.title)}">Baixar <span aria-hidden="true">↓</span></a>`
      : `<button class="btn btn-primary" type="button" disabled title="Aguardando publicação do arquivo">Em breve</button>`;
    return `<article class="download-card">
      <div class="card-top">
        <span class="card-icon" aria-hidden="true">${escapeHtml(fileLabels[id] || "ZIP")}</span>
        <span class="card-type">${escapeHtml(file.type)}</span>
      </div>
      <h3>${escapeHtml(file.title)}</h3>
      <p class="card-filename">${escapeHtml(file.filename)}</p>
      <div class="card-bottom">
        <span class="file-size">${escapeHtml(file.format)} · ${escapeHtml(file.size)}</span>
        ${action}
      </div>
      <a class="card-how text-link" href="#instalacao" data-guide="${escapeHtml(file.guide || id)}">Como instalar →</a>
    </article>`;
  });
  $("download-grid").innerHTML = cards.join("");

  const pending = Object.values(activeDownloads).filter((file) => !safeDownloadURL(file.url)).length;
  $("download-footnote").textContent = pending
    ? `${pending} download(s) aguardando os links dos arquivos.`
    : "";

  const guides = {
    prism: {
      label: "Prism Launcher", title: "Instalação pelo Prism Launcher", file: "ZIP do Prism",
      steps: [
        "Baixe o ZIP do Prism. Não descompacte.",
        "No Prism, clique em Adicionar instância → Importar.",
        "Selecione o ZIP, aguarde a importação e clique em Jogar."
      ],
      docs: "https://prismlauncher.org/wiki/help-pages/Zip-import/"
    },
    curseforge: {
      label: "CurseForge", title: "Instalação pelo CurseForge", file: "ZIP do CurseForge",
      steps: [
        "Baixe o ZIP do CurseForge. Não descompacte.",
        "No aplicativo CurseForge, abra Minecraft → Importar → Importar perfil .zip.",
        "Selecione o arquivo, aguarde a instalação e inicie o perfil."
      ],
      docs: "https://support.curseforge.com/support/solutions/articles/9000197912-exporting-and-importing-modpacks"
    },
    modrinth: {
      label: "Modrinth App", title: "Instalação pelo Modrinth App", file: "Arquivo .mrpack",
      steps: [
        "Baixe o arquivo .mrpack.",
        "No Modrinth App, crie uma instância usando a opção de importar de um arquivo.",
        "Escolha o .mrpack, aguarde os mods serem instalados e clique em Jogar."
      ],
      docs: "https://support.modrinth.com/en/articles/8802250-modpacks-on-modrinth"
    },
    sklauncher: {
      label: "SKlauncher", title: "Instalação pelo SKlauncher", file: "ZIP do Prism",
      steps: [
        "Primeiro, importe o ZIP no Prism Launcher e deixe a instância pronta.",
        "No SKlauncher 4.0, abra Biblioteca → Importar → De launcher.",
        "Selecione Prism como origem e escolha a instância Marmota Craft."
      ],
      note: "Este caminho é para o SKlauncher 4.0 (beta). A versão 3.x é diferente.",
      docs: "https://docs.skmedix.pl/4.0/"
    },
    tlauncher: {
      label: "TLauncher", title: "Instalação pelo TLauncher", file: "ZIP do Prism",
      steps: [
        "Instale Minecraft 1.20.1 com Forge 47.4.28 e Java 17, usando um perfil separado.",
        "Importe o ZIP no Prism para preparar os arquivos da instância.",
        "Copie as pastas do jogo necessárias (mods, config e outras presentes) para a pasta desse perfil.",
        "Inicie pelo perfil Forge. Em caso de erro, use o pedido de ajuda abaixo."
      ],
      note: "Instalação manual: não basta extrair o ZIP do CurseForge ou o .mrpack na pasta mods.",
      docs: "https://tlauncher.org/en/install-mods.html"
    },
    atlauncher: {
      label: "ATLauncher", title: "Instalação pelo ATLauncher", file: "Arquivo .mrpack",
      steps: [
        "Baixe o arquivo .mrpack do Modrinth.",
        "Procure no ATLauncher a opção de importar um modpack de arquivo local.",
        "Caso sua versão não aceite o .mrpack, use o pedido de ajuda abaixo."
      ],
      note: "Os menus de importação podem variar conforme a versão do launcher.",
      docs: "https://atlauncher.com/"
    },
    multimc: {
      label: "MultiMC", title: "Instalação pelo MultiMC", file: "ZIP do Prism",
      steps: [
        "Baixe o ZIP da instância Prism / MultiMC.",
        "No MultiMC, use Adicionar instância → Importar de ZIP.",
        "Escolha o arquivo, conclua a importação e inicie a instância."
      ],
      docs: "https://multimc.org/"
    },
    outro: {
      label: "Outro launcher", title: "Instalação em outro launcher", file: "Depende do launcher",
      steps: [
        "Veja se o launcher aceita .mrpack, ZIP do CurseForge ou instâncias Prism / MultiMC.",
        "Se aceitar, importe o arquivo correspondente sem descompactar.",
        "Se não aceitar, use o pedido de ajuda abaixo para instalar manualmente."
      ],
      note: "Arquivos com manifestos podem precisar baixar mods adicionais durante a instalação."
    }
  };
  const guideIds = Object.keys(guides);
  const tabList = $("launcher-tabs");
  const panel = $("guide-panel");

  guideIds.forEach((id) => {
    const btn = document.createElement("button");
    btn.className = "launcher-tab";
    btn.type = "button";
    btn.id = `tab-${id}`;
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-controls", "guide-panel");
    btn.setAttribute("aria-selected", id === "prism" ? "true" : "false");
    btn.tabIndex = id === "prism" ? 0 : -1;
    btn.textContent = guides[id].label;
    btn.addEventListener("click", () => chooseGuide(id));
    btn.addEventListener("keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      const currentIndex = guideIds.indexOf(id);
      const nextIndex = event.key === "Home" ? 0
        : event.key === "End" ? guideIds.length - 1
          : (currentIndex + (event.key === "ArrowRight" ? 1 : -1) + guideIds.length) % guideIds.length;
      chooseGuide(guideIds[nextIndex]);
      $(`tab-${guideIds[nextIndex]}`).focus();
    });
    tabList.append(btn);
  });

  function chooseGuide(id) {
    const guide = guides[id] || guides.prism;
    guideIds.forEach((item) => {
      const tab = $(`tab-${item}`);
      const selected = item === id;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });
    panel.setAttribute("aria-labelledby", `tab-${id}`);
    panel.innerHTML = `<div class="guide-heading">
        <h3>${escapeHtml(guide.title)}</h3>
        <span class="guide-file">Arquivo: ${escapeHtml(guide.file)}</span>
      </div>
      <ol>${guide.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}</ol>
      ${guide.note ? `<p class="guide-note">${escapeHtml(guide.note)}</p>` : ""}
      <div class="guide-extra">
        ${guide.docs ? `<a class="text-link" href="${escapeHtml(guide.docs)}" target="_blank" rel="noopener noreferrer">Documentação do launcher ↗</a>` : ""}
        <a class="text-link" href="#ajuda">Precisa de ajuda? ↓</a>
      </div>`;
    $("help-launcher").value = id;
    $("help-launcher").dispatchEvent(new Event("change"));
    if (activeDownloads[id]) $("help-file").value = id;
    else if (id === "sklauncher" || id === "tlauncher" || id === "multimc") $("help-file").value = "prism";
    else if (id === "atlauncher") $("help-file").value = "modrinth";
  }

  document.querySelectorAll("[data-guide]").forEach((link) => {
    link.addEventListener("click", () => chooseGuide(link.dataset.guide));
  });

  const launcherSelect = $("help-launcher");
  guideIds.forEach((id) => launcherSelect.add(new Option(guides[id].label, id)));
  const fileSelect = $("help-file");
  Object.entries(activeDownloads).forEach(([id, file]) => fileSelect.add(new Option(`${file.title} (${file.format})`, id)));
  launcherSelect.addEventListener("change", () => {
    const isOther = launcherSelect.value === "outro";
    $("custom-launcher-field").hidden = !isOther;
    if (activeDownloads[launcherSelect.value]) fileSelect.value = launcherSelect.value;
    else if (["sklauncher", "tlauncher", "multimc"].includes(launcherSelect.value)) fileSelect.value = "prism";
    else if (launcherSelect.value === "atlauncher") fileSelect.value = "modrinth";
  });

  const fileExplanations = {
    prism: "ZIP exportado como instância Prism/MultiMC. Normalmente contém mmc-pack.json, instance.cfg e dados da instância; a inclusão dos mods depende do que foi selecionado na exportação.",
    curseforge: "ZIP do perfil CurseForge. Normalmente contém manifest.json e overrides; parte dos mods pode ser obtida pelo launcher a partir das referências do manifesto.",
    modrinth: "Arquivo .mrpack, que internamente é um ZIP contendo modrinth.index.json e, possivelmente, overrides. O índice descreve os arquivos e downloads necessários.",
    extra: "Formato do arquivo adicional a confirmar."
  };

  function helpPrompt() {
    const id = launcherSelect.value;
    const custom = $("custom-launcher").value.trim();
    const launcher = id === "outro" ? custom : guides[id].label;
    const fileId = fileSelect.value;
    const file = downloads[fileId];
    const os = $("help-os").value;

    const alternatives = Object.entries(activeDownloads)
      .filter(([key]) => key !== fileId)
      .map(([, item]) => `- ${item.title}: ${item.filename} (${item.format}) — ${item.url}`)
      .join("\n");

    return `Quero instalar o modpack Marmota Craft no launcher ${launcher}, usando ${os}.\n\n` +
      `Informações do modpack:\n` +
      `- Minecraft: ${display(spec.minecraft)}\n` +
      `- Mod loader: ${display(spec.loader)} ${display(spec.forge)}\n` +
      `- Java: ${display(spec.java)}\n` +
      `- Versão do modpack: ${display(spec.version)}\n` +
      `- RAM recomendada: ${display(spec.ram)}\n\n` +
      `Baixei a versão para ${file.title}: ${file.filename} (${file.format}, ${file.size}).\n` +
      `Descrição técnica: ${fileExplanations[fileId] || "Formato a confirmar."}\n\n` +
      (id === "outro"
        ? `O mesmo modpack também está disponível nestas outras exportações no site:\n${alternatives}\n\n` +
          `Compare os três formatos e indique qual é mais compatível com ${launcher}. ` +
          `Se for melhor usar outra exportação, diga exatamente qual devo baixar antes de explicar a instalação. `
        : `Se o arquivo que baixei não for compatível com ${launcher}, considere estas alternativas:\n${alternatives}\n\n`) +
      `Ensine a instalação passo a passo, começando por verificar se ${launcher} aceita a importação direta do formato recomendado. ` +
      `Se exigir instalação manual, explique Forge, Java, dependências, mods e configurações. ` +
      `Não presuma que todos os mods estão dentro do pacote; peça para conferir o manifesto ou a estrutura do arquivo quando necessário. ` +
      `Não altere a versão do Minecraft ou do Forge sem motivo. ` +
      `Se ocorrer erro, diga qual log ou captura de tela devo enviar.`;
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.cssText = "position:fixed;top:-9999px;left:-9999px;opacity:0;";
    document.body.append(field);
    field.focus();
    field.select();
    const ok = document.execCommand("copy");
    field.remove();
    if (!ok) throw new Error("Não foi possível copiar");
  }

  $("copy-server").addEventListener("click", async () => {
    const status = $("server-copy-status");
    try {
      await copyText(serverAddress);
      status.textContent = "IP copiado!";
    } catch {
      status.textContent = "Copie o endereço manualmente.";
    }
  });

  $("copy-prompt").addEventListener("click", async () => {
    const status = $("copy-status");
    if (launcherSelect.value === "outro" && !$("custom-launcher").value.trim()) {
      status.textContent = "Informe o nome do launcher.";
      $("custom-launcher").focus();
      return;
    }
    try {
      await copyText(helpPrompt());
      status.textContent = "Copiado! Cole no ChatGPT ou em outra IA.";
    } catch {
      status.textContent = "Não foi possível copiar automaticamente. Tente pelo HTTPS.";
    }
  });

  chooseGuide("prism");
})();
