(() => {
  "use strict";
  const mods = [
  {
    "name": "AE2 Things",
    "version": "1.2.1",
    "url": "https://www.curseforge.com/projects/609977"
  },
  {
    "name": "AeroBlender",
    "version": "1.20.1-1.0.1-neoforge",
    "url": "https://modrinth.com/mod/1eaq94ok"
  },
  {
    "name": "Alex's Caves",
    "version": "2.0.2",
    "url": "https://modrinth.com/mod/U6GY0xp0"
  },
  {
    "name": "Alex's Mobs",
    "version": "1.22.9",
    "url": "https://modrinth.com/mod/2cMuAZAp"
  },
  {
    "name": "Alex's Mobs - Naturalist Compat",
    "version": "1.3.0",
    "url": "https://modrinth.com/mod/DuiEs193"
  },
  {
    "name": "Alternate Current",
    "version": "1.7.0",
    "url": "https://modrinth.com/mod/r0v8vy1s"
  },
  {
    "name": "Amendments",
    "version": "1.20-2.2.6",
    "url": "https://modrinth.com/mod/6iTJugQR"
  },
  {
    "name": "Apotheosis",
    "version": "7.4.8",
    "url": "https://modrinth.com/mod/rqFWfVlz"
  },
  {
    "name": "Apothic Attributes",
    "version": "1.3.7",
    "url": "https://modrinth.com/mod/DGaH8Rh0"
  },
  {
    "name": "AppleSkin",
    "version": "2.5.1+mc1.20.1",
    "url": "https://modrinth.com/mod/EsAfCjCV"
  },
  {
    "name": "Applied Energistics 2",
    "version": "15.4.12",
    "url": "https://modrinth.com/mod/XxWD5pD3"
  },
  {
    "name": "Aquaculture 2",
    "version": "2.5.7",
    "url": "https://modrinth.com/mod/Vl1uNAuy"
  },
  {
    "name": "Architectury",
    "version": "9.2.14",
    "url": "https://modrinth.com/mod/lhGA9TYQ"
  },
  {
    "name": "Artifacts",
    "version": "9.5.20",
    "url": "https://modrinth.com/mod/P0Mu4wcQ"
  },
  {
    "name": "BadOptimizations",
    "version": "3.0.1",
    "url": "https://modrinth.com/mod/g96Z4WVZ"
  },
  {
    "name": "Balm",
    "version": "7.3.44",
    "url": "https://modrinth.com/mod/MBAkmtvl"
  },
  {
    "name": "Better Advancements",
    "version": "0.6.0.73",
    "url": "https://modrinth.com/mod/Q2OqKxDG"
  },
  {
    "name": "Better Search",
    "version": "1.6.4",
    "url": "https://modrinth.com/mod/URxm65AM"
  },
  {
    "name": "BetterF3",
    "version": "7.0.2",
    "url": "https://modrinth.com/mod/8shC1gFX"
  },
  {
    "name": "Bookshelf",
    "version": "20.2.15",
    "url": "https://modrinth.com/mod/uy4Cnpcm"
  },
  {
    "name": "Carry On",
    "version": "2.1.2.7",
    "url": "https://modrinth.com/mod/joEfVgkn"
  },
  {
    "name": "Chat Heads",
    "version": "0.15.7",
    "url": "https://modrinth.com/mod/Wb5oqrBJ"
  },
  {
    "name": "ChoiceTheorem's Overhauled Village",
    "version": "3.4.14",
    "url": "https://www.curseforge.com/projects/623908"
  },
  {
    "name": "Chunky",
    "version": "1.3.146",
    "url": "https://modrinth.com/mod/fALzjamp"
  },
  {
    "name": "Citadel",
    "version": "2.6.3",
    "url": "https://modrinth.com/mod/jJfV67b1"
  },
  {
    "name": "Cloth Config v10 API",
    "version": "11.1.165",
    "url": "https://modrinth.com/mod/9s6osm5g"
  },
  {
    "name": "Clumps",
    "version": "12.0.0.4",
    "url": "https://modrinth.com/mod/Wnxd13zP"
  },
  {
    "name": "Controlling",
    "version": "12.0.2",
    "url": "https://modrinth.com/mod/xv94TkTM"
  },
  {
    "name": "Corpse",
    "version": "1.20.1-1.0.23",
    "url": "https://modrinth.com/mod/WrpuIfhw"
  },
  {
    "name": "Curios API",
    "version": "5.14.1+1.20.1",
    "url": "https://modrinth.com/mod/vvuO3ImH"
  },
  {
    "name": "Deep Aether",
    "version": "1.20.1-1.1.7",
    "url": "https://www.curseforge.com/projects/852465"
  },
  {
    "name": "Dungeons and Taverns",
    "version": "3.0.3.f",
    "url": "https://modrinth.com/mod/tpehi7ww"
  },
  {
    "name": "Dynamic FPS",
    "version": "3.11.4",
    "url": "https://modrinth.com/mod/LQ3K71Q1"
  },
  {
    "name": "Embeddium",
    "version": "0.3.31+mc1.20.1",
    "url": "https://modrinth.com/mod/sk9rgfiA"
  },
  {
    "name": "EnchantmentDescriptions",
    "version": "17.1.21",
    "url": "https://modrinth.com/mod/UVtY3ZAC"
  },
  {
    "name": "EntityCulling",
    "version": "1.12.3",
    "url": "https://modrinth.com/mod/NNAgCjsB"
  },
  {
    "name": "Explorer's Compass",
    "version": "1.20.1-1.4.0-forge",
    "url": "https://modrinth.com/mod/RV1qfVQ8"
  },
  {
    "name": "Farmer's Delight",
    "version": "1.20.1-1.3.4",
    "url": "https://modrinth.com/mod/R2OftAxM"
  },
  {
    "name": "Ferrite Core",
    "version": "6.0.1",
    "url": "https://modrinth.com/mod/uXXizFIs"
  },
  {
    "name": "Framework",
    "version": "0.8.0",
    "url": "https://www.curseforge.com/projects/549225"
  },
  {
    "name": "Fzzy Config",
    "version": "0.7.7+1.20.1+forge",
    "url": "https://modrinth.com/mod/hYykXjDp"
  },
  {
    "name": "GeckoLib 4",
    "version": "4.8.6",
    "url": "https://modrinth.com/mod/8BmcQJ2H"
  },
  {
    "name": "Goblin Traders",
    "version": "1.11.5",
    "url": "https://www.curseforge.com/projects/363703"
  },
  {
    "name": "GuideME",
    "version": "20.1.15",
    "url": "https://modrinth.com/mod/Ck4E7v7R"
  },
  {
    "name": "ImmediatelyFast",
    "version": "1.5.5+1.20.4",
    "url": "https://modrinth.com/mod/5ZwdcRci"
  },
  {
    "name": "Inventory Profiles Next",
    "version": "1.10.20",
    "url": "https://modrinth.com/mod/O7RBXm3n"
  },
  {
    "name": "Jade",
    "version": "11.13.3+forge",
    "url": "https://modrinth.com/mod/nvQzSEkH"
  },
  {
    "name": "JamLib",
    "version": "1.3.6+1.20.1-patch.1",
    "url": "https://modrinth.com/mod/IYY9Siz8"
  },
  {
    "name": "Just Zoom",
    "version": "3.1.0",
    "url": "https://modrinth.com/mod/iAiqcykM"
  },
  {
    "name": "Konkrete",
    "version": "1.8.0",
    "url": "https://modrinth.com/mod/J81TRJWm"
  },
  {
    "name": "Kotlin for Forge",
    "version": "mgARHmaN",
    "url": "https://modrinth.com/mod/ordsPcFz"
  },
  {
    "name": "LionfishAPI",
    "version": "3.0",
    "url": "https://modrinth.com/mod/FoVacERa"
  },
  {
    "name": "Lithostitched",
    "version": "1.4.12",
    "url": "https://www.curseforge.com/projects/936015"
  },
  {
    "name": "Lootr",
    "version": "0.7.35.94",
    "url": "https://modrinth.com/mod/EltpO5cN"
  },
  {
    "name": "ModernFix",
    "version": "5.28.9+mc1.20.1",
    "url": "https://modrinth.com/mod/nmDcB62a"
  },
  {
    "name": "Moonlight Library",
    "version": "1.20-2.16.39",
    "url": "https://modrinth.com/mod/twkfQtEc"
  },
  {
    "name": "Mouse Tweaks",
    "version": "2.25.1",
    "url": "https://modrinth.com/mod/aC3cM3Vq"
  },
  {
    "name": "Mowzie's Mobs",
    "version": "1.8.2",
    "url": "https://modrinth.com/mod/BFbX9xcm"
  },
  {
    "name": "Naturalist",
    "version": "2.0.9",
    "url": "https://modrinth.com/mod/F8BQNPWX"
  },
  {
    "name": "Nature's Compass",
    "version": "1.20.1-1.12.0-forge",
    "url": "https://modrinth.com/mod/fPetb5Kh"
  },
  {
    "name": "NotEnoughAnimations",
    "version": "1.12.8",
    "url": "https://modrinth.com/mod/MPCX6s5C"
  },
  {
    "name": "OctoLib",
    "version": "0.5.0.2",
    "url": "https://modrinth.com/mod/RH2KUdKJ"
  },
  {
    "name": "Patchouli",
    "version": "1.20.1-85-FORGE",
    "url": "https://modrinth.com/mod/nU0bVIaL"
  },
  {
    "name": "Paxi",
    "version": "1.20-Forge-4.0",
    "url": "https://modrinth.com/mod/CU0PAyzb"
  },
  {
    "name": "Placebo",
    "version": "8.6.3",
    "url": "https://modrinth.com/mod/tCkE8p2N"
  },
  {
    "name": "Polymorph",
    "version": "0.49.11+1.20.1",
    "url": "https://modrinth.com/mod/tagwiZkJ"
  },
  {
    "name": "Powah",
    "version": "5.0.11",
    "url": "https://modrinth.com/mod/KZO4S4DO"
  },
  {
    "name": "Presence Footsteps (Forge)",
    "version": "1.20.1-1.9.1-beta.1",
    "url": "https://www.curseforge.com/projects/433068"
  },
  {
    "name": "RAM-Compat",
    "version": "0.1.4",
    "url": "https://modrinth.com/mod/uS725fXT"
  },
  {
    "name": "Relics",
    "version": "0.8.0.13",
    "url": "https://modrinth.com/mod/OCJRPujW"
  },
  {
    "name": "Right Click Harvest",
    "version": "4.7.2+1.20.1",
    "url": "https://modrinth.com/mod/Cnejf5xM"
  },
  {
    "name": "Roughly Enough Items (REI)",
    "version": "12.1.785",
    "url": "https://modrinth.com/mod/nfn13YXA"
  },
  {
    "name": "S-Lib",
    "version": "4.1.0",
    "url": "https://modrinth.com/mod/VtMfe1Va"
  },
  {
    "name": "Searchables",
    "version": "1.0.3",
    "url": "https://modrinth.com/mod/fuuu3xnx"
  },
  {
    "name": "Simple Voice Chat",
    "version": "1.20.1-2.6.28",
    "url": "https://modrinth.com/mod/9eGKb6K1"
  },
  {
    "name": "Simply Swords",
    "version": "1.70.2-1.20.1",
    "url": "https://modrinth.com/mod/bK3Ubu9p"
  },
  {
    "name": "Simply Swords Tweaks",
    "version": "3.0.0",
    "url": "https://modrinth.com/mod/jZp8yNTq"
  },
  {
    "name": "Simply Tooltips",
    "version": "0.1.5-1.20.1",
    "url": "https://modrinth.com/mod/6avVoBVB"
  },
  {
    "name": "Sound Physics Remastered",
    "version": "1.20.1-1.5.1",
    "url": "https://modrinth.com/mod/qyVF9oeo"
  },
  {
    "name": "Supplementaries",
    "version": "1.20-3.1.45",
    "url": "https://modrinth.com/mod/fFEIiSDQ"
  },
  {
    "name": "TerraBlender",
    "version": "3.0.1.11",
    "url": "https://modrinth.com/mod/kkmrDlKT"
  },
  {
    "name": "Terralith",
    "version": "2.5.4",
    "url": "https://modrinth.com/mod/8oi3bsk5"
  },
  {
    "name": "The Aether",
    "version": "1.20.1-1.5.2-neoforge",
    "url": "https://modrinth.com/mod/YhmgMVyu"
  },
  {
    "name": "The Twilight Forest",
    "version": "4.3.2508",
    "url": "https://www.curseforge.com/projects/227639"
  },
  {
    "name": "Traveler's Backpack",
    "version": "9.1.60",
    "url": "https://modrinth.com/mod/rlloIFEV"
  },
  {
    "name": "Twilight Forest - Dungeons & Villages",
    "version": "1.2.3",
    "url": "https://modrinth.com/mod/eDeSn4Ds"
  },
  {
    "name": "Waystones",
    "version": "14.1.21",
    "url": "https://modrinth.com/mod/LOpKHB2A"
  },
  {
    "name": "When Dungeons Arise",
    "version": "2.1.58-1.20.x",
    "url": "https://modrinth.com/mod/8DfbfASn"
  },
  {
    "name": "Xaero's Minimap",
    "version": "26.6.0",
    "url": "https://modrinth.com/mod/1bokaNcj"
  },
  {
    "name": "Xaero's World Map",
    "version": "1.47.0",
    "url": "https://modrinth.com/mod/NcUtCpym"
  },
  {
    "name": "YUNG's API",
    "version": "1.20-Forge-4.0.6",
    "url": "https://modrinth.com/mod/Ua7DFN59"
  },
  {
    "name": "YUNG's Better Dungeons",
    "version": "1.20-Forge-4.0.4",
    "url": "https://modrinth.com/mod/o1C1Dkj5"
  },
  {
    "name": "YUNG's Better End Island",
    "version": "1.20-Forge-2.0.6",
    "url": "https://modrinth.com/mod/2BwBOmBQ"
  },
  {
    "name": "YUNG's Better Jungle Temples",
    "version": "1.20-Forge-2.0.5",
    "url": "https://modrinth.com/mod/z9Ve58Ih"
  },
  {
    "name": "YUNG's Better Mineshafts",
    "version": "1.20-Forge-4.0.4",
    "url": "https://modrinth.com/mod/HjmxVlSr"
  },
  {
    "name": "YUNG's Better Nether Fortresses",
    "version": "1.20-Forge-2.0.6",
    "url": "https://modrinth.com/mod/Z2mXHnxP"
  },
  {
    "name": "YUNG's Better Ocean Monuments",
    "version": "1.20-Forge-3.0.4",
    "url": "https://modrinth.com/mod/3dT9sgt4"
  },
  {
    "name": "YUNG's Better Strongholds",
    "version": "1.20-Forge-4.0.3",
    "url": "https://modrinth.com/mod/kidLKymU"
  },
  {
    "name": "YUNG's Bridges",
    "version": "1.20-Forge-4.0.3",
    "url": "https://modrinth.com/mod/Ht4BfYp6"
  },
  {
    "name": "YetAnotherConfigLib",
    "version": "3.6.6+1.20.1-forge",
    "url": "https://modrinth.com/mod/1eAoo2KR"
  },
  {
    "name": "cataclysm",
    "version": "3.31",
    "url": "https://modrinth.com/mod/46KJle7n"
  },
  {
    "name": "libIPN",
    "version": "4.0.2",
    "url": "https://modrinth.com/mod/onSQdWhM"
  },
  {
    "name": "spark",
    "version": "1.10.53",
    "url": "https://modrinth.com/mod/l6YH9Als"
  }
];
  const total = String(mods.length);
  document.getElementById("spec-mods").textContent = total;
  document.getElementById("mods-total").textContent = total;
  const list = document.getElementById("mods-list");
  const search = document.getElementById("mods-search");
  const count = document.getElementById("mods-results");
  if (!list || !search || !count) return;
  function render() {
    const query = search.value.trim().toLocaleLowerCase("pt-BR");
    const matches = mods.filter(mod => mod.name.toLocaleLowerCase("pt-BR").includes(query));
    list.replaceChildren(...matches.map(mod => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = mod.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = mod.name;
      const version = document.createElement("span");
      version.className = "mods-version";
      version.textContent = mod.version;
      li.append(a, version);
      return li;
    }));
    count.textContent = `${matches.length} ${matches.length === 1 ? "mod" : "mods"}`;
  }
  search.addEventListener("input", render);
  render();
})();
