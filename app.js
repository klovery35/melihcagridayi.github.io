"use strict";

const DATA_URL = "https://raw.githubusercontent.com/klovery35/melih-devhub-data/refs/heads/main/devlog.json";

const pageTitle = document.querySelector("#page-title");
const pageSubtitle = document.querySelector("#page-subtitle");
const content = document.querySelector("#content");
const mobileNav = document.querySelector("#mobile-nav");
const menuToggle = document.querySelector("#menu-toggle");

document.querySelector("#year").textContent = new Date().getFullYear();

let appData = { projects: [], devlog: [], school_projects: [] };
let loadError = null;
let isLoading = true;

const routeInfo = {
  projects: ["Oyunlar", "Yayınlanan ve geliştirme aşamasındaki oyun projelerim."],
  devlog: ["Geliştirme Günlüğü", "Oyunlar ve teknik çalışmalar hakkındaki ilerleme notları."],
  school: ["Projeler", "Mühendislik eğitimim ve uygulamalı çalışmalarım."],
  home: ["Melih Çağrı Dayı", "Elektrik-Elektronik Mühendisliği öğrencisi · Bağımsız oyun geliştirici"]
};

function el(tag, options = {}, children = []) {
  const node = document.createElement(tag);
  if (options.className) node.className = options.className;
  if (options.text !== undefined) node.textContent = options.text;
  if (options.href) node.href = options.href;
  if (options.target) node.target = options.target;
  if (options.rel) node.rel = options.rel;
  if (options.src) node.src = options.src;
  if (options.alt !== undefined) node.alt = options.alt;
  for (const child of children) if (child) node.append(child);
  return node;
}

function clearContent() {
  content.replaceChildren();
}

function setHeading(route, customTitle = null, customSubtitle = null) {
  const info = routeInfo[route] || routeInfo.projects;
  pageTitle.textContent = customTitle ?? info[0];
  document.title = (route==="home" ? (document.body.classList.contains("resume")?"Özgeçmiş":"Portföy") : pageTitle.textContent)+" | Melih Çağrı Dayı";
  const subtitle = customSubtitle ?? info[1];
  pageSubtitle.textContent = subtitle;
  pageSubtitle.hidden = !subtitle;
}


function safeWebUrl(value) {
  if (typeof value !== "string" || !value.trim()) return "";
  try {
    const parsed = new URL(value, location.href);
    return ["http:", "https:"].includes(parsed.protocol) ? parsed.href : "";
  } catch {
    return "";
  }
}

function externalButton(text, url, primary = false) {
  // Only regular web addresses may become remote, clickable project links.
  const safe = safeWebUrl(url);
  const link = el("a", {
    className: `button${primary ? " primary" : ""}`,
    text,
    href: safe || undefined,
    target: safe ? "_blank" : undefined,
    rel: safe ? "noopener noreferrer" : undefined
  });
  if (!safe) link.setAttribute("aria-disabled", "true");
  return link;
}

function placeholderIcon(sizeClass = "project-icon") {
  return el("div", { className: `${sizeClass} placeholder`, text: "🎮" });
}

function projectIcon(project, className) {
  if (!project.icon) return placeholderIcon(className);
  const image = el("img", { className, src: project.icon, alt: `${project.title || "Proje"} ikonu` });
  image.addEventListener("error", () => image.replaceWith(placeholderIcon(className)), { once: true });
  return image;
}

function slugify(value) {
  return String(value || "project")
    .toLocaleLowerCase("tr")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ı/g, "i")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function showStatus(message, isError = false) {
  clearContent();
  content.append(el("div", { className: `status-card${isError ? " error" : ""}`, text: message }));
}

function gameInfo(game) {
  const d=game.distribution;
  return "Ücretsiz · v"+d.version+" · "+(d.bytes/1000000).toLocaleString("tr-TR",{maximumFractionDigits:1})+" MB";
}
async function countDownloads(game,holder) {
  const d=game.distribution;
  try {
    const res=await fetch("https://api.github.com/repos/klovery35/melih-devhub-data/releases/tags/"+encodeURIComponent(d.tag));
    if(!res.ok)return;
    const asset=(await res.json()).assets.find(a=>a.name===d.asset);
    if(Number.isInteger(asset?.download_count)) holder.append(el("small",{text:asset.download_count.toLocaleString("tr-TR")+" indirme · bu sürüm"}));
  } catch { /* Statistics are optional. */ }
}
function gallery(sources,start,label) {
  let pos=start;
  const modal=el("dialog",{className:"gallery"});
  const img=el("img",{}), page=el("span",{});
  const change=n=>{
    pos=(pos+n+sources.length)%sources.length;
    img.src=safeWebUrl(sources[pos]);img.alt=label+" "+(pos+1);
    page.textContent=(pos+1)+" / "+sources.length;
  };
  const button=(text,fn)=>{const b=el("button",{className:"button",text});b.onclick=fn;return b;};
  modal.append(img,el("div",{className:"controls"},[button("←",()=>change(-1)),page,button("→",()=>change(1)),button("Kapat",()=>modal.close())]));
  modal.onkeydown=e=>{if(e.key==="ArrowLeft")change(-1);if(e.key==="ArrowRight")change(1);};
  modal.onclose=()=>modal.remove();
  modal.onclick=e=>{if(e.target===modal)modal.close();};
  document.body.append(modal);change(0);modal.showModal();
}
function renderProjects() {
  setHeading("projects");

  clearContent();

  if (!appData.projects?.length) {
    showStatus(loadError ? "Oyunlar şu anda yüklenemedi. Daha sonra yeniden deneyebilirsin." : isLoading ? "Oyunlar yükleniyor…" : "Henüz oyun eklenmedi.", Boolean(loadError));
    return;
  }

  const grid = el("div", { className: "projects-grid" });
  appData.projects.forEach(project => {
    const title = el("h2", { text: project.title || "İsimsiz Proje" });
    const status = el("p", { className: "meta-line", text: `Durum: ${project.status || "Belirtilmedi"}` });
    const platform = el("p", { className: "meta-line", text: `Platform: ${project.platform || "PC"}` });
    const copy = el("div", { className: "project-copy" }, [title, status, platform]);
    const top = el("div", { className: "project-top" }, [copy, projectIcon(project, "project-icon")]);
    const description = el("p", { className: "project-description", text: project.short_description || project.description || "" });

    const detail = el("a", { className: "button", text: "Detayları Gör", href: `oyunlar.html#project/${slugify(project.title)}` });
    const open = project.url ? externalButton(project.button,project.url,true) : null;
    const actions = el("div", { className: "card-actions" }, [detail, open]);
    const feature=project.distribution?.mode==="free";
    const panel=el("article",{className:"project-card"+(feature?" featured":"")},[top,description,actions]);
    if(feature) {
      const cover=el("img",{className:"cover",src:project.screenshots[0],alt:"Space Scientist oyun ekranı"});
      panel.prepend(cover);
      copy.append(el("p",{className:"badge",text:gameInfo(project)}));
      countDownloads(project,copy);
    }
    grid.append(panel);
  });
  content.append(grid);
}

function renderProjectDetail(slug) {
  const project = appData.projects?.find(item => slugify(item.title) === slug);
  if (!project) {
    if(isLoading){showStatus("Oyun yükleniyor…");return;}
    setHeading("projects", "Oyun Bulunamadı", "Aradığın proje bulunamadı.");

    showStatus("Bu proje bulunamadı veya veri kaynağından kaldırılmış olabilir.", true);
    return;
  }

  setHeading("projects", project.title || "Oyun Detayı", `${project.status || ""}${project.platform ? ` • ${project.platform}` : ""}`);

  clearContent();

  const info = el("div", {}, [
    el("h2", { text: project.title || "İsimsiz Proje" }),
    el("p", { className: "meta-line", text: `Durum: ${project.status || "Belirtilmedi"}` }),
    el("p", { className: "meta-line", text: `Platform: ${project.platform || "PC"}` })
  ]);
  const hero = el("div", { className: "detail-hero" }, [info, projectIcon(project, "detail-icon")]);
  const card = el("article", { className: "detail-card" }, [hero]);
  card.append(el("p", { className: "detail-description", text: project.description || project.short_description || "" }));

  if(project.distribution?.mode==="free"){
    const box=el("section",{className:"install"},[
      el("strong",{text:gameInfo(project)}),
      externalButton(project.button,project.url,true),
      el("p",{text:"64 bit Windows için kurulum dosyasını aç, dili ve kurulum klasörünü seç. Oyun dosyaları yaklaşık 128 MB yer kaplar. Kurulum imzasız olduğu için Windows yayıncı uyarısı gösterebilir."})
    ]);
    countDownloads(project,box);
    card.append(box);
  }
  if (Array.isArray(project.screenshots) && project.screenshots.length) {
    card.append(el("h3", { className: "section-title", text: "Ekran Görüntüleri" }));
    const shots = el("div", { className: "screenshot-grid" });
    project.screenshots.slice(0, 10).forEach((src, index) => {
      const safeSrc = safeWebUrl(src);
      if (!safeSrc) return;
      const img = el("img", { src: safeSrc, alt: `${project.title} ekran görüntüsü ${index + 1}` });
      const link = el("a", { href: safeSrc, target: "_blank", rel: "noopener noreferrer" }, [img]);
      link.onclick=e=>{e.preventDefault();gallery(project.screenshots,index,project.title);};
      shots.append(link);
    });
    card.append(shots);
  }

  const actions = el("div", { className: "detail-actions" });
  if (project.url && !project.distribution) actions.append(externalButton(project.button || "Sayfayı Aç", project.url, true));
  actions.append(el("a", { className: "button", text: "← Oyunlara Geri Dön", href: "oyunlar.html" }));
  card.append(actions);
  content.append(card);
}

function renderDevlog() {
  setHeading("devlog");

  clearContent();

  if (!appData.devlog?.length) {
    showStatus(loadError ? "Geliştirme günlüğü şu anda yüklenemedi." : isLoading ? "Geliştirme günlüğü yükleniyor…" : "Henüz geliştirme notu eklenmedi.", Boolean(loadError));
    return;
  }

  const list = el("div", { className: "devlog-list" });
  [...appData.devlog].reverse().forEach(entry => {
    const time = el("time", { text: entry.date || "" });
    if (entry.date) time.dateTime = entry.date;
    list.append(el("article", { className: "devlog-entry" }, [
      time,
      el("h2", { text: entry.title || "Güncelleme" }),
      el("p", { text: entry.text || "" })
    ]));
  });
  content.append(list);
}

function renderHome() {
  setHeading("home");
  clearContent();

  const about = el("article", { className: "text-card home-about" }, [
    el("p",{className:"section-label",text:"HAKKIMDA"}),
    el("p",{className:"about-lead",text:"İzmir Demokrasi Üniversitesi Elektrik-Elektronik Mühendisliği 4. sınıf öğrencisiyim."}),
    el("p",{text:"CST’de 1 GHz radar anteni tasarlıyor, Raspberry Pi Pico ile sensör devreleri kuruyorum. Klovery Games adıyla da Godot’ta bağımsız oyunlar geliştiriyorum."}),
    el("a",{className:"button primary",href:"cv.html",text:"Özgeçmişimi görüntüle →"})
  ]);
  about.id = "hakkimda";
  content.append(about);

  const grid = el("div", { className: "home-overview-grid" });
  const addCard = (icon, title, description, linkText, href, external = false) => {
    const link = el("a", {
      className: "overview-link",
      href,
      text: linkText,
      target: external ? "_blank" : undefined,
      rel: external ? "noopener noreferrer" : undefined
    });
    grid.append(el("article", { className: "text-card overview-card" }, [
      el("span", { className: "overview-icon", text: icon }),
      el("h2", { text: title }),
      el("p", { text: description }),
      link
    ]));
  };
  addCard("⚡", "Mühendislik Projeleri", "1 GHz horn anten, gömülü sistemler ve analog devreler. Şemalar, ölçüm yöntemleri ve kaynak kodları.", "Projeleri incele →", "projeler.html");
  addCard("🎮", "Klovery Games", "Space Scientist, Escape Your Fear ve Dino Zones için oyun sayfaları ve geliştirme bilgileri.", "Oyunları keşfet →", "oyunlar.html");
  content.append(grid, el("div",{className:"detail-actions"},[
    el("a",{className:"overview-link",href:"devlog.html",text:"Geliştirme günlüğü →"}),
    el("a",{className:"overview-link",href:"https://buymeacoffee.com/KloverY",text:"Oyunları destekle ↗"})
  ]));
}

function renderCV() {
  setHeading("home","Melih Çağrı Dayı","Elektrik-Elektronik Mühendisliği öğrencisi · Bağımsız oyun geliştirici");
  clearContent();
  const card = el("article",{className:"text-card cv-body"});
  card.append(el("a",{href:"mailto:melihcagridayi@gmail.com",text:"melihcagridayi@gmail.com"}),document.createTextNode("  ·  "),el("a",{href:"https://github.com/klovery35",text:"github.com/klovery35"}));
  const section = (title,text,href) => {
    card.append(el("h2",{text:title}),el("p",{text}));
    if(href) card.append(el("a",{href,text:"Çalışmaları incele →"}));
  };
  section("Eğitim","İzmir Demokrasi Üniversitesi · Elektrik-Elektronik Mühendisliği · Lisans, 2019 – devam ediyor · 4. sınıf");
  section("Alkın Kompresör · Ar-Ge stajı", "11 Ağustos – 5 Eylül 2025 · Elektronik kontrol sistemlerinin geliştirilmesine ve testlerine katıldım. Devre tasarımı, mikrodenetleyici programlama ve sistem entegrasyonu üzerine çalıştım.");
  section("Eti Soda A.Ş. · Elektrik bakım ve işletme stajı", "12 Ağustos – 9 Eylül 2024 · Yüksek gerilim sistemleriyle çalışan ekipte arıza tespiti ve motor değişimi çalışmalarına katıldım. Güneş enerjisi santralleri hakkında bilgi edindim.");
  section("Dokuz Eylül Üniversitesi · Mühendislik Fakültesi stajı", "21 Ağustos – 18 Eylül 2023 · Arduino projelerinde sensör ve motor bağlantıları kurdum, veri toplama ve işleme uygulamaları geliştirdim.");
  section("RF ve anten tasarımı","1 GHz radar uygulaması için çift sırtlı horn anten tasarladım. CST Studio Suite’te besleme geometrisinin giriş uyumuna etkisini frekans alanında inceledim.");
  section("Gömülü sistemler","Raspberry Pi Pico ve MicroPython ile RGB LED kontrolü, onaltılık sayaç, ders ve mola göstergesi ve sesli uyarı veren toprak nemi takip sistemi geliştirdim.","projeler.html#project/gomulu-sistemler-odevleri");
  section("Bağımsız oyun geliştirme","Klovery Games adıyla Godot kullanarak PC oyunları geliştiriyorum. Projelerim arasında Space Scientist ve Dino Zones yer alıyor.","oyunlar.html");
  section("Teknik beceriler","Python · MATLAB · Proteus 8 · Excel · CST Studio Suite · MicroPython · Arduino · Raspberry Pi Pico · Fritzing · Godot");
  section("Diller ve ek bilgiler","Türkçe (ana dil) · İngilizce (B2) · B sınıfı sürücü belgesi");
  section("Voleybol","İzmir Yıldız Voleybol’da pasör, üniversite takımında smaçör olarak oynadım. Dört kez fakülte şampiyonluğu kazandım.");
  const pdf=el("a",{className:"button primary",href:"Melih-Cagri-Dayi-CV.pdf",text:"↓ CV’yi indir (PDF)"});
  pdf.download="Melih-Cagri-Dayi-CV.pdf";
  const printBtn=el("button",{className:"button primary",text:"Yazdır / PDF olarak kaydet"});
  printBtn.onclick=()=>window.print();
  content.append(el("div",{className:"cv-tools"},[pdf,printBtn]),card);
}

function schoolVisual(p, large = false) {
  const art = el("div", { className: `school-visual${large ? " school-visual-large" : ""}` });
  art.dataset.kind = p.category === "RF ve Anten" ? "rf" : "analog";

  // devlog.json > school_projects > image: optional photograph/schematic URL.
  const imageUrl = safeWebUrl(p.image);
  const symbol = el("span", { text: p.symbol || "⚙️" });
  art.append(symbol);
  art.setAttribute("aria-hidden", "true");

  if (imageUrl) {
    const img = el("img", {
      className: "school-visual-image",
      src: imageUrl,
      alt: `${p.title || "Mühendislik projesi"} görseli`
    });
    img.loading = "lazy";
    img.decoding = "async";
    img.addEventListener("load", () => {
      art.classList.add("has-image");
      art.removeAttribute("aria-hidden");
    }, { once: true });
    img.addEventListener("error", () => img.remove(), { once: true });
    art.append(img);
  }
  return art;
}

function schoolImageSection(p) {
  const src = safeWebUrl(p.image);
  if (!src) return null;

  const section = el("section", { className: "school-image-section" });
  section.append(el("h3", { className: "section-title", text: p.image_heading || "Proje Görseli" }));

  const image = el("img", {
    className: "school-project-image",
    src,
    alt: p.image_alt || `${p.title || "Mühendislik projesi"} görseli`
  });
  image.loading = "lazy";
  image.decoding = "async";
  const link = el("a", { className: "school-image-link", href: src, target: "_blank", rel: "noopener noreferrer" }, [image]);
  const figure = el("figure", { className: "school-image-figure" }, [link]);
  figure.append(el("figcaption", { text: p.image_caption || "Tam boyutta görüntülemek için görsele tıkla." }));
  section.append(figure);
  // Do not show a broken image if the user has not uploaded the file yet.
  image.addEventListener("error", () => section.remove(), { once: true });
  return section;
}


function schoolSpecsSection(p) {
  if (!Array.isArray(p.specs) || !p.specs.length) return null;
  const section = el("section", { className: "school-specs-section" });
  section.append(el("h3", { className: "section-title", text: "Teknik Bilgiler" }));
  const grid = el("div", { className: "school-specs-grid" });
  p.specs.forEach(item => {
    grid.append(el("div", { className: "school-spec-item" }, [
      el("span", { className: "school-spec-label", text: item.label || "Bilgi" }),
      el("strong", { className: "school-spec-value", text: item.value || "-" })
    ]));
  });
  section.append(grid);
  return section;
}

function schoolLinksSection(p) {
  if (!Array.isArray(p.links) || !p.links.length) return null;
  const section = el("section", { className: "school-link-section" });
  section.append(el("h3", { className: "section-title", text: "Bağlantılar" }));
  const links = el("div", { className: "detail-actions" });
  p.links.forEach(item => {
    const url = safeWebUrl(item.url);
    if (!url) return;
    links.append(el("a", {
      className: "button",
      href: url,
      target: "_blank",
      rel: "noopener noreferrer",
      text: item.label || "Bağlantıyı Aç"
    }));
  });
  section.append(links);
  return section;
}

function schoolChildren(group) {
  return Array.isArray(group.subprojects) ? group.subprojects : Array.isArray(group.assignments) ? group.assignments : null;
}

function renderSchoolGroup(group) {
  const children = schoolChildren(group).filter(p => p.id || p.image || p.downloads?.length);
  setHeading("school", group.title, "İncelemek istediğin projeyi seç.");
  clearContent();
  content.append(el("div", { className: "school-intro" }, [
    el("span", { className: "school-intro-label", text: "GÖMÜLÜ SİSTEMLER" }),
    el("p", { text: group.description || group.short_description || "" }),
    el("p", { text: `${children.length} proje` })
  ]));
  const grid = el("div", { className: "projects-grid school-grid" });
  children.forEach((p, i) => {
    const card = el("article", { className: "project-card school-project-card" }, [
      schoolVisual(p),
      el("span", { className: "school-category", text: `Proje ${i + 1}` }),
      el("h2", { text: p.title }),
      el("p", { className: "project-description", text: p.short_description || "" }),
      el("div", { className: "school-card-actions" }, [
        el("a", { className: "button primary school-open", text: "Proje Detaylarını Aç →", href: `projeler.html#project/${slugify(p.id || p.title)}` })
      ]),
      reactionArea("school-" + (p.id || slugify(p.title)))
    ]);
    grid.append(card);
  });
  content.append(grid, el("div", { className: "detail-actions" }, [
    el("a", { className: "button", text: "← Tüm Projelere Dön", href: "projeler.html" })
  ]), reactionArea("school-" + (group.id || slugify(group.title))));
}

function renderSchool() {
  setHeading("school", "Mühendislik Projeleri", "Elektrik-Elektronik Mühendisliği kapsamında gerçekleştirdiğim çalışmalar.");
  clearContent();
  const projects = appData.school_projects;
  if (!projects?.length) {
    showStatus(loadError ? "Mühendislik projeleri yüklenemedi. Lütfen daha sonra tekrar dene."
      : isLoading ? "Mühendislik projeleri yükleniyor…"
      : "Henüz mühendislik projesi eklenmedi.", Boolean(loadError));
    return;
  }

  const intro = el("div", { className: "school-intro" }, [
    el("span", { className: "school-intro-label", text: "UYGULAMALI ÇALIŞMALAR" }),
    el("p", { text: `Elektrik-Elektronik Mühendisliği alanındaki proje ve ödev çalışmalarım. Her kartın detay sayfasında kısa açıklamalar, görseller ve varsa proje dosyaları yer alıyor.` })
  ]);
  content.append(intro);

  const grid = el("div", { className: "projects-grid school-grid" });
  projects.forEach(p => {
    const title = el("h2", { text: p.title || "Mühendislik Projesi" });
    const badge = el("span", { className: "school-category", text: p.category || "Elektrik-Elektronik" });
    const card = el("article", { className: "project-card school-project-card" }, [
      schoolVisual(p),
      badge,
      title,
      el("p", { className: "project-description", text: p.short_description || p.description || "" })
    ]);
    const action = el("a", { className: "button primary school-open", text: schoolChildren(p) ? "Projeleri Görüntüle →" : "Proje Detaylarını Aç →", href: `projeler.html#project/${slugify(p.id || p.title)}` });
    card.append(el("div", { className: "school-card-actions" }, [action]));
    card.append(reactionArea("school-" + (p.id || slugify(p.title))));
    grid.append(card);
  });
  content.append(grid);
}

function renderSchoolDetail(slug) {
  const projects = appData.school_projects || [];
  const parent = projects.find(item => schoolChildren(item)?.some(child => slugify(child.id || child.title) === slug));
  const p = parent ? schoolChildren(parent).find(item => slugify(item.id || item.title) === slug) : projects.find(item => slugify(item.id || item.title) === slug);
  if (p && schoolChildren(p)) { renderSchoolGroup(p); return; }
  if (!p) {
    if (isLoading) { showStatus("Proje yükleniyor…"); return; }
    setHeading("school", "Proje Bulunamadı", "Aradığın mühendislik projesi bulunamadı.");
    showStatus(loadError ? "Proje verileri yüklenemedi." : isLoading ? "Proje yükleniyor…" : "Proje bulunamadı.", Boolean(loadError));
    return;
  }
  setHeading("school", p.title || "Mühendislik Projesi", p.category || "Elektrik-Elektronik Mühendisliği");
  clearContent();
  const hero = el("div", { className: "school-detail-hero" }, [
    el("div", { className: "school-detail-head" }, [
      el("span", { className: "school-category", text: p.category || "Elektrik-Elektronik" }),
      el("h2", { text: p.title || "Mühendislik Projesi" }),
      el("p", { className: "school-detail-summary", text: p.short_description || "" })
    ]),
    schoolVisual(p, true)
  ]);
  const card = el("article", { className: "detail-card school-detail" }, [hero]);
  if (p.description) card.append(el("p", { className: "detail-description", text: p.description }));
  const specsSection = schoolSpecsSection(p);
  if (specsSection) card.append(specsSection);
  const imageSection = schoolImageSection(p);
  if (imageSection) card.append(imageSection);
  if (Array.isArray(p.gallery)) {
    p.gallery.forEach(item => {
      const src = safeWebUrl(item.url);
      if (!src) return;
      const section = el("section", { className: "school-image-section" });
      section.append(el("h3", { className: "section-title", text: item.heading || "Proje Görseli" }));
      const img = el("img", { className: "school-project-image", src, alt: item.heading || "Proje görseli" });
      img.loading = "lazy";
      const figure = el("figure", { className: "school-image-figure" }, [el("a", { className: "school-image-link", href: src, target: "_blank", rel: "noopener noreferrer" }, [img])]);
      figure.append(el("figcaption", { text: item.caption || "Tam boyutta görmek için tıkla." }));
      section.append(figure);
      img.addEventListener("error", () => section.remove(), { once: true });
      card.append(section);
    });
  }
  if (Array.isArray(p.sections)) {
    const sectionGrid = el("div", { className: "school-detail-sections" });
    p.sections.forEach(section => {
      sectionGrid.append(el("section", { className: "school-detail-section" }, [
        el("h3", { text: section.heading || "Proje hakkında" }),
        el("p", { text: section.text || "" })
      ]));
    });
    card.append(sectionGrid);
  }
  if (Array.isArray(p.topics) && p.topics.length) {
    card.append(el("h3", { className: "section-title", text: "İlgili Teknik Konular" }));
    const topics = el("div", { className: "school-topics" });
    p.topics.forEach(topic => topics.append(el("span", { text: topic })));
    card.append(topics);
  }
  if (Array.isArray(p.downloads) && p.downloads.length) {
    const section = el("section", { className: "school-download-section" });
    section.append(el("h3", { className: "section-title", text: "Proje Dosyalarını İndir" }));
    const links = el("div", { className: "detail-actions" });
    p.downloads.forEach(file => {
      const url = safeWebUrl(file.url);
      if (!url) return;
      const link = el("a", { className: "button primary", href: url, text: "↓ " + (file.label || "Dosyayı İndir") });
      link.setAttribute("download", file.filename || "");
      link.addEventListener("click", async event => {
        if (!file.filename) return;
        event.preventDefault();
        try {
          const response = await fetch(url);
          if (!response.ok) throw new Error(`HTTP ${response.status}`);
          const objectUrl = URL.createObjectURL(await response.blob());
          const download = document.createElement("a");
          download.href = objectUrl;
          download.download = file.filename;
          document.body.append(download);
          download.click();
          download.remove();
          setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
        } catch (error) { location.href = url; }
      });
      links.append(link);
    });
    section.append(links);
    card.append(section);
  }
  const linkSection = schoolLinksSection(p);
  if (linkSection) card.append(linkSection);
  const safeProjectUrl = safeWebUrl(p.url);
  const buttons = el("div", { className: "detail-actions" });
  if (safeProjectUrl) buttons.append(externalButton("Proje Dosyalarını Aç", safeProjectUrl, true));
  buttons.append(el("a", { className: "button", text: parent ? `← ${parent.title}` : "← Tüm Projelere Dön", href: parent ? `projeler.html#project/${slugify(parent.id || parent.title)}` : "projeler.html" }));
  card.append(buttons);
  card.append(reactionArea("school-" + (p.id || slugify(p.title))));
  content.append(card);
}

function reactionArea(id) {
  const wrapper=el("div",{className:"reaction-widget"});wrapper.dataset.reactionId=id;
  wrapper.append(el("p",{className:"reaction-label",text:"Bu çalışmayı nasıl buldun?"}),el("div",{className:"reaction-buttons"}),el("small",{className:"reaction-message",text:"Tepkiler yükleniyor…"}));
  return wrapper;
}
function addGameReactions(){
  document.querySelectorAll(".project-card").forEach((card,i)=>{
    const project=appData.projects[i];if(project)card.append(reactionArea("game-"+slugify(project.title)));
  });
  const detail=document.querySelector(".detail-card");
  if(detail){const slug=location.hash.replace(/^#project\//,"");detail.append(reactionArea("game-"+slug));}
}
function renderRoute() {
  const pathname=location.pathname.split("/").pop();
  if ((!pathname || pathname==="index.html") && location.hash==="#projects") {
    location.replace("projeler.html");
    return;
  }
  const page=pathname==="cv.html"?"cv":pathname==="oyunlar.html"?"games":pathname==="projeler.html"?"school":pathname==="devlog.html"?"devlog":"home";
  document.querySelectorAll("[data-page]").forEach(a=>{const active=a.dataset.page===page;a.classList.toggle("active",active);if(active)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");});
  if(page==="cv") renderCV();
  else if(page==="games"){
    const slug=location.hash.startsWith("#project/")?location.hash.slice(9):null;
    if(slug)renderProjectDetail(slug);
    else renderProjects();
    addGameReactions();
  }else if(page==="school"){
    const slug = location.hash.startsWith("#project/") ? location.hash.slice(9) : null;
    if (slug) renderSchoolDetail(slug);
    else renderSchool();
  }else if(page==="devlog")renderDevlog();else renderHome();
  document.querySelectorAll(".reaction-widget").forEach(node=>window.KloveryReactions?.mount(node));
  mobileNav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");
}
async function loadData() {
  try {
    const response = await fetch(DATA_URL, { cache: "no-store" });
    if (!response.ok) throw Error(`HTTP ${response.status}`);
    const data = await response.json();
    appData = {
      projects: Array.isArray(data.projects) ? data.projects : [],
      devlog: Array.isArray(data.devlog) ? data.devlog : [],
      school_projects: Array.isArray(data.school_projects) ? data.school_projects : []
    };
  } catch (error) {
    console.error("Veri yükleme hatası:", error);
    loadError = error;
  } finally {
    isLoading = false;
  }
  // An external data request must not delay or reset the homepage and mobile menu.
  const pathname = location.pathname.split("/").pop();
  if (["oyunlar.html", "devlog.html", "projeler.html"].includes(pathname)) renderRoute();
}
menuToggle.addEventListener("click",()=>{const open=mobileNav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));});
window.addEventListener("hashchange", () => {
  renderRoute();
  window.scrollTo({top:0,behavior:"instant"});
});
window.addEventListener("klovery-reactions-ready",()=>document.querySelectorAll(".reaction-widget").forEach(node=>window.KloveryReactions.mount(node)));
window.addEventListener("klovery-auth-ready",()=>document.querySelectorAll(".reaction-widget").forEach(node=>window.KloveryReactions?.mount(node)));
renderRoute();
if (/\/(oyunlar|projeler|devlog)\.html$/.test(location.pathname)) loadData();
