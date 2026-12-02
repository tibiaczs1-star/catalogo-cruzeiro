(function () {
  "use strict";

  const LIVE = "https://catalogo-cruzeiro-web.onrender.com";
  const BRAND_INTRO = "assets/brand/catalogo-czs-logo-offline-horizontal-crop-20260603.webp";
  const BRAND_MAIN = "assets/brand/catalogo-czs-logo-offline-horizontal-crop-20260603.webp";
  const BRAND_HORIZONTAL = "assets/brand/catalogo-czs-logo-offline-horizontal-crop-20260603.webp";
  const BRAND_ICON = "assets/brand/catalogo-czs-logo-transparent-png-20260603/06-icone-czs-estrelas-sem-fundo.png";
  const INTRO_VIDEO = "assets/intro/czs-loader-video-welcome-voice-20260605.mp4";
  const INTRO_POSTER = "assets/intro/czs-loader-video-poster-20260605.jpg";
  const INTRO_VOICE = "assets/intro/czs-welcome-voice-20260604.ogg";
  const V8_BOOT_VERSION = "20260713-site-repair-v86";
  const ENTRY_POPUP_LAST_SEEN_KEY = "czs-v8-entry-popup-last-seen-at";
  const ENTRY_POPUP_VERSION_KEY = "czs-v8-entry-popup-version";
  const INTRO_SESSION_KEY = "czs-v8-intro-seen-session";
  const INTRO_DAILY_KEY = "czs-v8-intro-last-open-day";
  const ENTRY_POPUP_SESSION_KEY = "czs-v8-entry-popup-seen-session";
  const ENTRY_POPUP_INTERVAL_MS = 24 * 60 * 60 * 1000;
  const SOCIAL_EMAIL = "juniorclovissampaio@gmail.com";
  const SOCIAL_INSTAGRAM = "https://www.instagram.com/catalogo_czs_/";
  const SOCIAL_WHATSAPP_NUMBER = "556896026649";
  const SOCIAL_WHATSAPP = `https://wa.me/${SOCIAL_WHATSAPP_NUMBER}?text=${encodeURIComponent("Oi, CZS. Vim pelo V8 e quero atendimento.")}`;
  const NORTE_WHATSAPP_NUMBER = "5568992096037";
  const NORTE_SPONSOR_HREF = `https://wa.me/${NORTE_WHATSAPP_NUMBER}?text=${encodeURIComponent("Oi, Norte Ultra Fibra. Vim pelo Catálogo CZS e quero contratar internet.")}`;
  const NORTE_SPONSOR = {
    id: "norte-ultra-fibra",
    name: "Norte Ultra Fibra",
    logo: "assets/sponsors/norte-ultra-fibra/logo-oficial.jpeg",
    href: NORTE_SPONSOR_HREF,
    ads: [
      {
        id: "copa-hexa",
        src: "assets/sponsors/norte-ultra-fibra/copa-hexa.png",
        alt: "Norte Ultra Fibra - campanha Copa com o Catálogo CZS",
        format: "portrait",
        placements: ["feed", "mobile", "reader"],
      },
      {
        id: "planos-500-vertical",
        src: "assets/sponsors/norte-ultra-fibra/planos-500-vertical.jpg",
        alt: "Norte Ultra Fibra - plano 500 Mega",
        format: "portrait",
        placements: ["home", "article", "footer"],
      },
      {
        id: "planos-laranja",
        src: "assets/sponsors/norte-ultra-fibra/planos-laranja.png",
        alt: "Norte Ultra Fibra - conheça nossos planos",
        format: "wide",
        placements: ["side", "feed", "mobile"],
      },
      {
        id: "promocao-familia-30",
        src: "assets/sponsors/norte-ultra-fibra/promocao-familia-30.jpg",
        alt: "Catálogo CZS e Norte Ultra Fibra - promoção de internet da região",
        format: "portrait",
        placements: ["feed", "article", "footer"],
      },
      {
        id: "promocao-regiao-30",
        src: "assets/sponsors/norte-ultra-fibra/promocao-regiao-30.jpg",
        alt: "Catálogo CZS e Norte Ultra Fibra - melhor promoção para você",
        format: "portrait",
        placements: ["feed", "mobile", "reader"],
      },
      {
        id: "planos-500-600-800",
        src: "assets/sponsors/norte-ultra-fibra/planos-500-600-800.jpg",
        alt: "Norte Ultra Fibra - planos 500, 600 e 800 Mega",
        format: "portrait",
        placements: ["feed", "side", "article"],
      },
    ],
  };
  const NORTE_SPONSOR_LOGO = NORTE_SPONSOR.logo;
  const NORTE_SPONSOR_ADS = NORTE_SPONSOR.ads;
  const CHEFFE_ACTIONS_KEY = "czs-v8-cheffe-actions";
  const COMMUNITY_REPORTS_KEY = "czs-v8-community-reports";
  const NEWSLETTER_LEADS_KEY = "czs-v8-newsletter-leads";
  const AD_EVENT_CACHE_KEY = "czs-v8-ad-events";
  const DENSITY_MODE_KEY = "czs-v8-density-mode";
  const VIDEO_FRAME_CACHE_KEY = "czs-v8-video-frame-cache";
  const REVIEWED_STORIES_KEY = "czs-v8-reviewed-stories";
  const ARCHIVE_PAGE_STEP = 24;

  function releaseIntroLock() {
    if (typeof window.__czsReleaseIntroLock === "function") {
      window.__czsReleaseIntroLock();
      return;
    }
    document.documentElement.classList.remove("czs-intro-lock");
    document.documentElement.classList.add("czs-intro-release");
  }

  const API = {
    archive: "/api/news/archive?limit=1000",
    authSession: "/api/auth/session",
    cheffe: "/api/cheffe-call",
    communityReports: "/api/community/reports",
    editorialCorrections: "/api/editorial-corrections",
    adsCampaigns: "/api/ads/campaigns",
    adsEvents: "/api/ads/events",
    commercialLeads: "/api/commercial/leads",
    raylChat: "/api/rayl/chat",
    cheffePublicAI: "/api/cheffe-call/ai/public",
    officeAI: "/api/office-ai/chat",
    cheffeAI: "/api/cheffe-call/ai",
  };

  function sponsorAdFor(placement = "feed", index = 0) {
    const pool = NORTE_SPONSOR_ADS.filter((ad) => !ad.placements || ad.placements.includes(placement));
    const ads = pool.length ? pool : NORTE_SPONSOR_ADS;
    if (!ads.length) {
      return {
        id: "logo",
        src: NORTE_SPONSOR_LOGO,
        alt: NORTE_SPONSOR.name,
        format: "logo",
      };
    }
    const safeIndex = Math.abs(Number(index) || 0) % ads.length;
    return ads[safeIndex];
  }

  function sponsorImageMarkup(ad, options = {}) {
    const loading = options.loading || "lazy";
    return `<img src="${esc(ad.src)}" alt="${esc(ad.alt || NORTE_SPONSOR.name)}" loading="${loading}" decoding="async">`;
  }

  function renderReaderSponsorAd(index = 0, wide = false) {
    const ad = sponsorAdFor("reader", index);
    return `
      <a class="v8-reader-ad v8-norte-reader-ad${wide ? " v8-reader-ad-wide" : ""}" href="${NORTE_SPONSOR_HREF}" target="_blank" rel="noopener" data-v8-ad-id="${esc(ad.id)}" data-v8-ad-format="${esc(ad.format)}">
        <span class="v8-ad-label">Patrocinador oficial</span>
        <figure>${sponsorImageMarkup(ad)}</figure>
        <b>Norte Ultra Fibra</b>
      </a>`;
  }
  const V8_VIDEO_PLAYLIST = [
    {
      id: "czs-apresentacao",
      title: "Plantão CZS em vídeo",
      label: "TV CZS",
      src: "assets/founders-cafe-pack-anim.mp4",
      poster: "assets/home-cache/footer-cruzeiro-bg.jpg",
      text: "Arquivo local usado quando a captura de notícia ainda não trouxe vídeo real.",
    },
    {
      id: "jurua-cultura",
      title: "Cultura e cidade",
      label: "Acervo",
      src: "assets/pubpaid/chess/chess-intro-premium-v1.mp4",
      poster: "assets/home-cache/buzz-via-cruzeiro.jpg",
      text: "Vídeo de apoio para manter a TV ativa até chegar novo corte jornalístico.",
    },
    {
      id: "jurua-servico",
      title: "Serviço em vídeo",
      label: "Acervo",
      src: "assets/pubpaid/checkers/checkers-intro-premium-v1.mp4",
      poster: "assets/home-cache/buzz-cruzeiro-03.jpg",
      text: "Fallback de mídia local enquanto a TV busca vídeos de notícias no arquivo.",
    },
  ];
  const V8_VIDEO_SOURCE_DIRECTORY = [
    { label: "TV Juruá", type: "TV local", href: "https://www.tvjurua.com/", region: "Vale do Juruá" },
    { label: "Juruá Online", type: "Portal com vídeo", href: "https://juruaonline.com.br/", region: "Vale do Juruá" },
    { label: "Juruá 24 Horas", type: "Portal com vídeo", href: "https://jurua24horas.com/", region: "Vale do Juruá" },
    { label: "Juruá Comunicação", type: "Portal local", href: "https://juruacomunicacao.com.br/", region: "Vale do Juruá" },
    { label: "Voz do Norte", type: "Jornal regional", href: "https://www.vozdonorte.com.br/", region: "Vale do Juruá" },
    { label: "Portal do Juruá", type: "Portal regional", href: "https://www.portaldojurua.com.br/", region: "Vale do Juruá" },
    { label: "Juruá Informativo", type: "Fonte regional", href: "https://www.juruainformativo.com.br/", region: "Vale do Juruá" },
    { label: "Integração Net", type: "Fonte regional", href: "https://integracaonet.com/", region: "Vale do Juruá" },
    { label: "Agência Acre", type: "Fonte oficial", href: "https://agencia.ac.gov.br/", region: "Acre" },
    { label: "TV Acre", type: "TV oficial", href: "https://www.ac.gov.br/tvacre", region: "Acre" },
    { label: "Agência AC Oficial", type: "YouTube", href: "https://www.youtube.com/@agenciaacreoficial", region: "Acre" },
    { label: "Governo do Acre", type: "YouTube", href: "https://www.youtube.com/@governodoacreoficial", region: "Acre" },
    { label: "CTBC TV", type: "YouTube", href: "https://www.youtube.com/@ctbctv", region: "Cruzeiro do Sul" },
    { label: "Juruá News", type: "YouTube", href: "https://www.youtube.com/@juruanews", region: "Vale do Juruá" },
    { label: "Câmara de CZS", type: "YouTube", href: "https://www.youtube.com/@camaraCDS", region: "Cruzeiro do Sul" },
    { label: "GloboNews", type: "YouTube", href: "https://www.youtube.com/@globo_news", region: "Brasil" },
    { label: "CNN Brasil", type: "YouTube", href: "https://www.youtube.com/@CNNBrasil", region: "Brasil" },
    { label: "Record News", type: "YouTube", href: "https://www.youtube.com/@recordnews", region: "Brasil" },
  ];
  const archiveState = {
    query: "",
    period: "all",
    category: "all",
    source: "all",
    folder: "all",
    limit: ARCHIVE_PAGE_STEP,
  };
  const storyViewerState = {
    playlist: [],
    index: 0,
  };
  const RAYL_POSES = {
    loaderWave: "assets/aylla/rayl-v2-clean/rayl-v2-wave-full.png",
    loaderThink: "assets/aylla/rayl-v2-clean/rayl-v2-confident-full.png",
    loaderPoint: "assets/aylla/rayl-v2-clean/rayl-v2-point-full.png",
    loaderPresent: "assets/aylla/rayl-v2-clean/rayl-v2-present-alt-full.png",
    loaderJoy: "assets/aylla/rayl-v2-clean/rayl-v2-laugh-full.png",
    seatedFeature: "assets/aylla/rayl-v2-clean/rayl-v2-seated-feature.png",
    fullWave: "assets/aylla/rayl-v2-clean/rayl-v2-wave-full.png",
    fullThink: "assets/aylla/rayl-v2-clean/rayl-v2-confident-full.png",
    fullPoint: "assets/aylla/rayl-v2-clean/rayl-v2-point-full.png",
    fullPresent: "assets/aylla/rayl-v2-clean/rayl-v2-present-alt-full.png",
    fullCelebrate: "assets/aylla/rayl-v2-clean/rayl-v2-heart-full.png",
    fullPonder: "assets/aylla/rayl-v2-clean/rayl-v2-kiss-full.png",
    propsSeated: "assets/aylla/rayl-v2-clean/rayl-v2-seated-feature.png",
    propsStool: "assets/aylla/rayl-v2-clean/rayl-v2-seated-feature.png",
    propsPeek: "assets/aylla/rayl-v2-clean/rayl-v2-point-full.png",
    propsPhone: "assets/aylla/rayl-v2-clean/rayl-v2-present-full.png",
    chatNeutral: "assets/aylla/rayl-v2-clean/rayl-v2-neutral-full.png",
    chatWave: "assets/aylla/rayl-v2-clean/rayl-v2-wave-full.png",
    chatThink: "assets/aylla/rayl-v2-clean/rayl-v2-confident-full.png",
    chatPoint: "assets/aylla/rayl-v2-clean/rayl-v2-point-full.png",
    chatPresent: "assets/aylla/rayl-v2-clean/rayl-v2-present-full.png",
    chatPointUp: "assets/aylla/rayl-v2-clean/rayl-v2-present-alt-full.png",
    chatCelebrate: "assets/aylla/rayl-v2-clean/rayl-v2-heart-full.png",
    chatHoldCard: "assets/aylla/rayl-v2-clean/rayl-v2-present-alt-full.png",
    chatPhone: "assets/aylla/rayl-v2-clean/rayl-v2-phone-like.png",
  };
  const AYLLA_LOADER_POSES = [
    [RAYL_POSES.loaderWave, "Preparando a primeira dobra.", "wave"],
    [RAYL_POSES.loaderThink, "Conferindo fontes e imagens.", "thinking"],
    [RAYL_POSES.loaderPoint, "Apontando os atalhos úteis.", "point"],
    [RAYL_POSES.loaderPresent, "Organizando serviços e anúncios.", "present"],
    [RAYL_POSES.loaderJoy, "Quase pronto para abrir.", "joy"],
    [RAYL_POSES.seatedFeature, "Raiane entra com o portal.", "seated"],
  ];
  const dataNode = document.getElementById("newsData");
  const inlineData = dataNode ? JSON.parse(dataNode.textContent || "{}") : { items: [] };
  const liveItems = Array.isArray(window.NEWS_DATA) ? window.NEWS_DATA : [];
  const DATA = liveItems.length
    ? {
      ...inlineData,
      items: liveItems,
      archiveTotal: Number(window.NEWS_ARCHIVE_TOTAL || liveItems.length),
    }
    : inlineData;
  const rawStories = (DATA.items || [])
    .filter((item) => !/^(lei organica|lei orgânica)$/i.test(String(item.title || "").trim()))
    .sort((a, b) => {
      const stampA = Date.parse(a?.publishedAt || a?.date || a?.capturedAt || "");
      const stampB = Date.parse(b?.publishedAt || b?.date || b?.capturedAt || "");
      return (Number.isFinite(stampB) ? stampB : 0) - (Number.isFinite(stampA) ? stampA : 0);
    });
  const allStories = window.CzsEditorialScope?.orderPortalStories?.(rawStories) || rawStories;
  let archiveSourceStories = allStories.slice();
  let archiveSourceMeta = {
    status: "snapshot",
    label: "Snapshot local",
    total: DATA.archiveTotal || allStories.length,
  };
  let archiveEndpointLoadPromise = null;
  let cheffeBackendState = {
    status: "local",
    label: "Fila local",
    detail: "sem sincronização confirmada",
  };
  let commercialCampaigns = [];
  const bySlug = new Map(allStories.map((item) => [String(item.slug || ""), item]));
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const REAL_PHOTO_POOL = [
    "assets/home-cache/rio-jurua-panorama.jpg",
    "assets/home-cache/footer-cruzeiro-bg.jpg",
    "assets/home-cache/buzz-cruzeiro-01.jpg",
    "assets/home-cache/buzz-cruzeiro-02.jpg",
    "assets/home-cache/buzz-cruzeiro-03.jpg",
    "assets/home-cache/buzz-cruzeiro-04.jpg",
    "assets/home-cache/news-batelao-local.jpg",
    "assets/home-cache/fallback-cheia.jpg",
    "assets/home-cache/fallback-cotidiano.jpg",
    "assets/home-cache/buzz-via-cruzeiro.jpg",
    "assets/home-cache/buzz-cultura-show.jpg",
  ];
  const esc = (value) =>
    String(value || "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    })[char]);
  const cssEscape = (value) =>
    window.CSS?.escape ? CSS.escape(String(value || "")) : String(value || "").replace(/["\\]/g, "\\$&");
  const cleanPublicAiText = (value, fallback = "Resposta local indisponível. Use um atalho seguro do CZS.") => {
    const text = String(value || "")
      .replace(/<think>[\s\S]*?<\/think>/gi, " ")
      .replace(/<think>[\s\S]*/gi, " ")
      .replace(/<\/think>/gi, " ")
      .replace(/^\s*(assistant|model|ollama|ai|answer|resposta)\s*:\s*/i, "")
      .replace(/\s+/g, " ")
      .trim();
    const normalized = text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    const englishHits = (normalized.match(/\b(the|and|you|your|please|click|open|answer|question|should|would|could|here|there|safe|sources|website|assistant|local news|next step)\b/g) || []).length;
    const portugueseHits = (normalized.match(/\b(que|para|como|uma|um|com|noticia|noticias|servico|servicos|abrir|clique|fonte|vale|jurua|cruzeiro|atendimento|humano|pode|deve|cheffe|redacao|resposta|seguro|proximo|passo|aqui|estou)\b/g) || []).length;
    const unsafe = !text || text.length < 18 || /[\u3040-\u30ff\u3400-\u9fff]/.test(text) || /\b(as an ai|i am|i'm|i cannot|i can|i don't|i do not|sure,|certainly,|hello,|hi,|please|click here|open the|let me|you can|your question|the answer)\b/i.test(text) || (englishHits >= 4 && englishHits > portugueseHits + 1);
    return unsafe ? String(fallback || "Resposta local indisponível. Use um atalho seguro do CZS.") : text.slice(0, 900);
  };

  function safeRead(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function safeWrite(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (_) {
      return false;
    }
  }

  function safeSetItem(key, value) {
    try {
      localStorage.setItem(key, value);
      return true;
    } catch (_) {
      return false;
    }
  }

  function safeGetItem(key) {
    try {
      return localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function compactDateTime(value = new Date()) {
    try {
      return new Intl.DateTimeFormat("pt-BR", {
        dateStyle: "short",
        timeStyle: "short",
      }).format(new Date(value));
    } catch (_) {
      return "agora";
    }
  }

  function whatsappHref(message) {
    return `https://wa.me/${SOCIAL_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  function norteHref(message = "Oi, Norte Ultra Fibra. Vim pelo Catálogo CZS e quero contratar internet.") {
    return `https://wa.me/${NORTE_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  const slugFromHref = (href) => {
    try {
      const url = new URL(href, location.href);
      const hashMatch = url.hash.match(/noticia=([^&]+)/);
      if (hashMatch) return decodeURIComponent(hashMatch[1]);
      if (/noticia\.html$/i.test(url.pathname)) return url.searchParams.get("slug") || "";
    } catch (_) {
      const match = String(href || "").match(/slug=([^&#]+)/);
      if (match) return decodeURIComponent(match[1]);
    }
    return "";
  };

  const hashText = (value = "") => {
    let hash = 0;
    String(value || "").split("").forEach((char) => {
      hash = ((hash << 5) - hash + char.charCodeAt(0)) | 0;
    });
    return Math.abs(hash);
  };

  const realPhotoFor = (story = {}) =>
    REAL_PHOTO_POOL[hashText(story.slug || story.title || story.category || "czs") % REAL_PHOTO_POOL.length];

  const isVideoUrl = (value = "") =>
    /\.(?:mp4|webm|ogg)(?:[?#].*)?$/i.test(String(value || "").trim());

  const normalizeAssetUrl = (value = "") =>
    String(value || "").replace(/^\/assets\//, "assets/");

  const weakImage = (value = "") =>
    !value ||
    isVideoUrl(value) ||
    /(?:^|\/)assets\/(?:home-cache|news-fallbacks)\/|\/news-fallbacks\/|loading_v2\.gif|pixel-art-editorial\.svg|placeholder|spacer|blank|favicon|logo|avatar|gravatar|default|sem-imagem|generica|gen[eé]rica/i.test(String(value));

  const imgFor = (story) => {
    const raw = normalizeAssetUrl(story?.imageUrl || story?.feedImageUrl || story?.sourceImageUrl || "");
    if (weakImage(raw)) return "";
    return raw;
  };

  const CZS_GRAPHIC_MEDIA_PATTERN = /(?:^|[\s/?#._-])(card|arte|banner|post|social|instagram|whatsapp|reel|story|stories|canva|manual|news-manual|noticia-card|card-noticia|feed-card)(?:$|[\s/?#._-])|\.png(?:$|[?#\s])/i;

  function czsHeroMediaFit(story = {}) {
    const image = imgFor(story);
    const text = [
      image,
      story?.imageUrl,
      story?.feedImageUrl,
      story?.sourceImageUrl,
      story?.mediaUrl,
      story?.poster,
      story?.title,
      story?.summary,
      story?.subtitle,
      story?.category,
      story?.sourceName,
      story?.sourceLabel,
    ].filter(Boolean).join(" ");
    return CZS_GRAPHIC_MEDIA_PATTERN.test(text) ? "contain" : "cover";
  }

  function missingStoryVisualMarkup(story = {}) {
    const source = sourceName(story) || "fonte";
    return `<div class="v8-missing-story-photo" role="img" aria-label="Foto em checagem na fonte">
      <b>Foto em checagem</b>
      <span>Abrir fonte: ${esc(source)}</span>
    </div>`;
  }

  function storyImageMarkup(story = {}, loading = "lazy") {
    const src = imgFor(story);
    if (!src) return missingStoryVisualMarkup(story);
    const priority = loading === "eager" ? "high" : "low";
    return `<img src="${esc(src)}" alt="${esc(story?.title || "Notícia CZS")}" loading="${esc(loading)}" decoding="async" referrerpolicy="no-referrer" fetchpriority="${priority}" onerror="(()=>{const hero=this.closest('.v8-live-hero'); if(hero){hero.classList.add('v8-live-hero-text-only'); this.closest('.v8-hero-media')?.remove(); return;} const rail=this.closest('.v8-rail-story'); if(rail){rail.classList.add('v8-rail-story-text-only'); this.remove(); return;} const card=this.closest('.news-card,.v8-continuous-card,.v8-opportunity-card,.v8-archive-card'); if(card){card.remove();} else {this.remove();}})()">`;
  }

  const PROCUREMENT_PATTERN = /\b(licita[cç][aã]o|preg[aã]o|edital|chamada p[úu]blica|concorr[êe]ncia|tomada de pre[cç]os|dispensa|inexigibilidade|cotação|cotacao|credenciamento|registro de pre[cç]o|CP\s*N[º°]?\s*\d+)/i;

  function isProcurementStory(story = {}) {
    return PROCUREMENT_PATTERN.test([
      story.title,
      story.category,
      story.summary,
      story.subtitle,
      story.sourceName,
      story.sourceLabel,
      story.sourceUrl,
    ].filter(Boolean).join(" "));
  }

  function procurementNumber(story = {}) {
    const text = [story.title, story.summary, story.sourceLabel, story.sourceUrl].filter(Boolean).join(" ");
    const found = text.match(/\b(?:CP|PE|PP|TP|DL|IN|EDITAL|PREG[ÃA]O|CONCORR[ÊE]NCIA)\s*N?[º°]?\s*\d{1,4}\/\d{4}\b/i);
    if (found) return found[0].replace(/\s+/g, " ").trim();
    const compact = String(story.title || "").split(/\s+-\s+/)[0]?.trim();
    return compact || "Edital público";
  }

  function procurementSubject(story = {}) {
    const title = String(story.title || "").trim();
    const summary = String(story.summary || story.subtitle || "").trim();
    const richText = [
      story.audioNarrationText,
      story.audioNarrationTranscript,
      story.videoCaptionText,
      Array.isArray(story.body) ? story.body.join(" ") : "",
      story.lede,
    ].filter(Boolean).join(" ");
    const objectFromRichText = richText.match(/Aviso de Licita[cç][aã]o[.:]?\s+(.+?)(?:\s+(?:A informa[cç][aã]o vem|Fonte:|O CZS|Novas informa[cç][oõ]es)|$)/i);
    if (objectFromRichText?.[1] && objectFromRichText[1].trim().length > 10) {
      return objectFromRichText[1].replace(/\s+/g, " ").trim().slice(0, 148);
    }
    const tail = title.split(/\s+-\s+/).slice(1).join(" - ").trim();
    if (tail && !/^aviso de licita[cç][aã]o$/i.test(tail)) return tail;
    if (summary && summary !== title && summary.length > 22) return summary.replace(/\s+/g, " ").slice(0, 148);
    return "Abrir edital para ver objeto, itens, prazo e anexos.";
  }

  function procurementDetailMarkup(story = {}) {
    const source = sourceName(story) || "Fonte oficial";
    return `<ul class="v8-procurement-list" aria-label="Resumo da licitação">
      <li><b>Processo</b><span>${esc(procurementNumber(story))}</span></li>
      <li><b>Órgão</b><span>${esc(source)}</span></li>
      <li><b>Publicado</b><span>${esc(storyDate(story) || story.date || "Atualizado")}</span></li>
      <li><b>Objeto</b><span>${esc(procurementSubject(story))}</span></li>
    </ul>`;
  }

  function firstVideoUrlFrom(value) {
    if (!value) return "";
    if (typeof value === "string") return isVideoUrl(value) ? normalizeAssetUrl(value) : "";
    if (Array.isArray(value)) {
      for (const item of value) {
        const found = firstVideoUrlFrom(item);
        if (found) return found;
      }
      return "";
    }
    if (typeof value === "object") {
      const candidates = [
        value.url,
        value.src,
        value.mp4,
        value.videoUrl,
        value.contentUrl,
        value.file,
      ];
      for (const candidate of candidates) {
        const found = firstVideoUrlFrom(candidate);
        if (found) return found;
      }
    }
    return "";
  }

  function storyVideoUrl(story = {}) {
    return firstVideoUrlFrom([
      story.videoUrl,
      story.video,
      story.media,
      story.mediaUrl,
      story.imageUrl,
      story.feedImageUrl,
      story.sourceImageUrl,
    ]);
  }

  function hasTrustedStoryMedia(story = {}) {
    return Boolean(imgFor(story) || storyVideoUrl(story));
  }

  function videoTypeFor(src = "") {
    if (/\.webm(?:[?#].*)?$/i.test(src)) return "video/webm";
    if (/\.ogg(?:[?#].*)?$/i.test(src)) return "video/ogg";
    return "video/mp4";
  }

  function readVideoFrameCache() {
    const cache = safeRead(VIDEO_FRAME_CACHE_KEY, {});
    return cache && typeof cache === "object" && !Array.isArray(cache) ? cache : {};
  }

  function videoPosterFor(story = {}, videoSrc = storyVideoUrl(story)) {
    const cache = readVideoFrameCache();
    return cache[videoSrc] || imgFor(story);
  }

  function storeVideoFrame(videoSrc, dataUrl) {
    if (!videoSrc || !dataUrl) return;
    const cache = readVideoFrameCache();
    const entries = Object.entries({ [videoSrc]: dataUrl, ...cache }).slice(0, 80);
    safeWrite(VIDEO_FRAME_CACHE_KEY, Object.fromEntries(entries));
  }

  function updateVideoPosterTargets(videoSrc, dataUrl) {
    if (!videoSrc || !dataUrl) return;
    $$(`[data-v8-video-poster-src="${cssEscape(videoSrc)}"]`).forEach((node) => {
      if (node.tagName === "VIDEO") node.poster = dataUrl;
      else if (node.tagName === "IMG") node.src = dataUrl;
      else node.style.backgroundImage = `url("${dataUrl}")`;
      node.dataset.v8PosterReady = "1";
    });
  }

  function canCaptureVideoFrame(videoSrc = "") {
    try {
      const url = new URL(videoSrc, location.href);
      return url.origin === location.origin;
    } catch (_) {
      return false;
    }
  }

  function captureVideoFrame(videoSrc, fallback = "") {
    if (!videoSrc || window.__v8VideoFrameJobs?.has(videoSrc)) return;
    if (!canCaptureVideoFrame(videoSrc)) {
      if (fallback) updateVideoPosterTargets(videoSrc, fallback);
      return;
    }
    window.__v8VideoFrameJobs = window.__v8VideoFrameJobs || new Set();
    window.__v8VideoFrameJobs.add(videoSrc);
    const video = document.createElement("video");
    video.muted = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.crossOrigin = "anonymous";
    video.src = videoSrc;
    const cleanup = () => {
      video.removeAttribute("src");
      video.load();
      window.__v8VideoFrameJobs.delete(videoSrc);
    };
    const fail = () => {
      if (fallback) updateVideoPosterTargets(videoSrc, fallback);
      cleanup();
    };
    video.addEventListener("loadedmetadata", () => {
      const duration = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 4;
      video.currentTime = Math.min(Math.max(duration * 0.22, 0.55), Math.max(duration - 0.2, 0.55), 2.8);
    }, { once: true });
    video.addEventListener("seeked", () => {
      try {
        const width = Math.min(720, video.videoWidth || 720);
        const height = Math.max(1, Math.round(width * ((video.videoHeight || 405) / (video.videoWidth || 720))));
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(video, 0, 0, width, height);
        const frame = canvas.toDataURL("image/jpeg", .72);
        storeVideoFrame(videoSrc, frame);
        updateVideoPosterTargets(videoSrc, frame);
      } catch (_) {
        if (fallback) updateVideoPosterTargets(videoSrc, fallback);
      } finally {
        cleanup();
      }
    }, { once: true });
    video.addEventListener("error", fail, { once: true });
    setTimeout(() => {
      if (window.__v8VideoFrameJobs?.has(videoSrc)) fail();
    }, 4200);
  }

  function refreshVideoFrames(root = document) {
    const cache = readVideoFrameCache();
    $$("[data-v8-video-poster-src]", root).forEach((node) => {
      const videoSrc = node.dataset.v8VideoPosterSrc || "";
      const fallback = node.dataset.v8VideoFallback || "";
      if (!videoSrc) return;
      if (cache[videoSrc]) {
        updateVideoPosterTargets(videoSrc, cache[videoSrc]);
        return;
      }
      if (node.dataset.v8PosterRequested === "1") return;
      node.dataset.v8PosterRequested = "1";
      captureVideoFrame(videoSrc, fallback);
    });
  }

  function storyVisualMarkup(story, loading = "lazy") {
    const videoSrc = storyVideoUrl(story);
    if (videoSrc) {
      const fallback = imgFor(story);
      return `<video controls playsinline preload="metadata" poster="${esc(videoPosterFor(story, videoSrc))}" data-v8-story-video="${esc(story?.slug || "")}" data-v8-video-poster-src="${esc(videoSrc)}" data-v8-video-fallback="${esc(fallback)}">
        <source src="${esc(videoSrc)}" type="${esc(videoTypeFor(videoSrc))}">
        Vídeo indisponível neste navegador.
      </video>`;
    }
    return storyImageMarkup(story, loading);
  }

  function inlineVideoMarkup({ src, poster = "", title = "Vídeo CZS", storySlug = "", fallbackPoster = "", capturePoster = true } = {}) {
    if (!src) return "";
    const posterAttr = poster ? ` poster="${esc(poster)}"` : "";
    const captureAttrs = capturePoster
      ? ` data-v8-video-poster-src="${esc(src)}" data-v8-video-fallback="${esc(fallbackPoster || poster)}"`
      : "";
    return `<video muted playsinline loop preload="metadata"${posterAttr} data-v8-inline-video="${esc(storySlug || src)}"${captureAttrs}>
      <source src="${esc(src)}" type="${esc(videoTypeFor(src))}">
      Vídeo indisponível neste navegador.
    </video>
    <span class="v8-video-pill">Vídeo</span>`;
  }

  function storyFeedMediaMarkup(story = {}, loading = "lazy") {
    const videoSrc = storyVideoUrl(story);
    if (videoSrc) {
      const fallback = imgFor(story);
      return `<div class="v8-card-media v8-card-media-video">
        ${inlineVideoMarkup({
          src: videoSrc,
          poster: videoPosterFor(story, videoSrc),
          title: story.title || "Vídeo CZS",
          storySlug: story.slug || "",
          fallbackPoster: fallback,
          capturePoster: true,
        })}
      </div>`;
    }
    return `<div class="v8-card-media">${storyImageMarkup(story, loading)}</div>`;
  }

  function playlistFeedMediaMarkup(item = {}) {
    return `<div class="v8-card-media v8-card-media-video">
      ${inlineVideoMarkup({
        src: item.src,
        poster: item.poster,
        title: item.title || "TV CZS",
        storySlug: item.storySlug || item.id || "",
        fallbackPoster: item.fallbackPoster || item.poster,
        capturePoster: Boolean(item.capturePoster),
      })}
    </div>`;
  }

  function startInlineVideoPreviews(root = document) {
    const videos = $$("video[data-v8-inline-video]", root);
    if (!videos.length) return;
    videos.forEach((video) => {
      video.muted = true;
      video.playsInline = true;
      video.setAttribute("muted", "");
      video.setAttribute("playsinline", "");
    });
    if (!("IntersectionObserver" in window)) return;
    if (!window.__v8InlineVideoObserver) {
      window.__v8InlineVideoObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (!(video instanceof HTMLVideoElement)) return;
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      }, { rootMargin: "180px 0px", threshold: 0.22 });
    }
    videos.forEach((video) => {
      if (video.dataset.v8InlineObserved === "1") return;
      video.dataset.v8InlineObserved = "1";
      window.__v8InlineVideoObserver.observe(video);
    });
  }

  function ensureStoryViewerOverlay() {
    let overlay = $("#v8StoryViewer");
    if (overlay) return overlay;

    overlay = document.createElement("section");
    overlay.id = "v8StoryViewer";
    overlay.className = "v8-story-viewer";
    overlay.setAttribute("aria-label", "Visualizador de stories CZS");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("role", "dialog");
    overlay.innerHTML = `
      <div class="v8-story-viewer-stage">
        <button class="v8-story-viewer-close" type="button" data-v8-story-close aria-label="Fechar story">x</button>
        <button class="v8-story-viewer-nav prev" type="button" data-v8-story-prev aria-label="Story anterior">&lsaquo;</button>
        <div class="v8-story-viewer-phone">
          <div class="v8-story-progress" aria-hidden="true"><i></i><i></i><i></i></div>
          <video id="v8StoryViewerVideo" controls playsinline preload="metadata">
            <source src="" type="video/mp4">
            Seu navegador não conseguiu carregar este vídeo.
          </video>
          <div class="v8-story-viewer-copy">
            <span id="v8StoryViewerLabel"></span>
            <strong id="v8StoryViewerTitle"></strong>
            <p id="v8StoryViewerText"></p>
            <a id="v8StoryViewerRead" class="small-btn" href="#videos" hidden>Ler matéria</a>
          </div>
        </div>
        <button class="v8-story-viewer-nav next" type="button" data-v8-story-next aria-label="Próximo story">&rsaquo;</button>
      </div>`;
    document.body.appendChild(overlay);

    overlay.addEventListener("click", (event) => {
      if (event.target === overlay || event.target.closest("[data-v8-story-close]")) {
        closeStoryViewer();
        return;
      }
      if (event.target.closest("[data-v8-story-prev]")) {
        updateStoryViewer(storyViewerState.index - 1);
        return;
      }
      if (event.target.closest("[data-v8-story-next]")) {
        updateStoryViewer(storyViewerState.index + 1);
      }
    });
    document.addEventListener("keydown", (event) => {
      if (!overlay.classList.contains("is-open")) return;
      if (event.key === "Escape") closeStoryViewer();
      if (event.key === "ArrowLeft") updateStoryViewer(storyViewerState.index - 1);
      if (event.key === "ArrowRight") updateStoryViewer(storyViewerState.index + 1);
    });

    return overlay;
  }

  function updateStoryViewer(nextIndex = 0) {
    const playlist = storyViewerState.playlist;
    if (!playlist.length) return;
    const index = (nextIndex + playlist.length) % playlist.length;
    const item = playlist[index];
    storyViewerState.index = index;

    const overlay = ensureStoryViewerOverlay();
    const video = $("#v8StoryViewerVideo", overlay);
    const source = video?.querySelector("source");
    const read = $("#v8StoryViewerRead", overlay);
    if (!item || !video || !source) return;

    source.src = item.src;
    source.type = videoTypeFor(item.src);
    video.poster = item.poster || item.fallbackPoster || "";
    video.dataset.v8VideoPosterSrc = item.src;
    video.dataset.v8VideoFallback = item.fallbackPoster || item.poster || "";
    $("#v8StoryViewerLabel", overlay).textContent = item.label || "TV CZS";
    $("#v8StoryViewerTitle", overlay).textContent = item.title || "Story CZS";
    $("#v8StoryViewerText", overlay).textContent = item.text || "";

    if (read) {
      if (item.storySlug) {
        read.hidden = false;
        read.href = v8Url({ slug: item.storySlug });
        read.dataset.v8Slug = item.storySlug;
      } else {
        read.hidden = true;
        read.removeAttribute("data-v8-slug");
      }
    }

    video.load();
    refreshVideoFrames(overlay);
    video.play().catch(() => {});
  }

  function openStoryViewer(item, playlist = []) {
    const list = playlist.length ? playlist : storyViewerState.playlist;
    const index = typeof item === "number" ? item : list.findIndex((entry) => entry.id === item?.id);
    storyViewerState.playlist = list;
    ensureStoryViewerOverlay().classList.add("is-open");
    document.body.classList.add("v8-story-viewer-open");
    updateStoryViewer(index >= 0 ? index : 0);
  }

  function closeStoryViewer() {
    const overlay = $("#v8StoryViewer");
    const video = $("#v8StoryViewerVideo", overlay || document);
    if (video) video.pause();
    overlay?.classList.remove("is-open");
    document.body.classList.remove("v8-story-viewer-open");
  }

  function apiFetchJson(url, options = {}) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), options.timeout || 6500);
    return fetch(url, {
      cache: options.cache || "no-store",
      credentials: "same-origin",
      signal: controller.signal,
      ...options.fetch,
    })
      .then((response) => response.json().then((payload) => ({ ok: response.ok, status: response.status, payload })))
      .finally(() => clearTimeout(timer));
  }

  function apiPostJson(url, body, options = {}) {
    return apiFetchJson(url, {
      ...options,
      fetch: {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(options.headers || {}) },
        body: JSON.stringify(body || {}),
        ...(options.fetch || {}),
      },
    });
  }

  const isUrgent = (story) =>
    /urgente|alerta|cheia|temporal|policia|polícia|acidente|desaparece|pris/i.test(
      [story?.category, story?.title, story?.summary].join(" ")
    );

  const localScore = (story) => {
    const text = [story?.title, story?.subtitle, story?.summary, story?.category, story?.sourceName]
      .join(" ")
      .toLowerCase();
    let score = Number(story?.priority || 0);
    if (/cruzeiro do sul|vale do jurua|juruá|mancio lima|mâncio lima|rodrigues alves|marechal thaumaturgo|porto walter/.test(text)) score += 900;
    if (/acre|rio branco|tarauaca|tarauacá|feijo|feijó/.test(text)) score += 360;
    if (/prefeitura|saude|saúde|educacao|educação|seguranca|segurança|tempo|rio|servico|serviço|vaga|emprego|concurso/.test(text)) score += 220;
    if (isUrgent(story)) score += 500;
    return score;
  };

  const isLevitaLeadStory = (story = {}) => {
    const text = [story?.title, story?.subtitle, story?.summary, story?.sourceName]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return /rom[aá]rio\s+[“"'‘’]?levita/.test(text)
      || (/\blevita\b/.test(text) && /cruzeiro do sul/.test(text));
  };

  const heroScore = (story) => {
    const text = [story?.title, story?.subtitle, story?.summary, story?.category, story?.sourceName]
      .join(" ")
      .toLowerCase();
    let score = localScore(story);
    score += storyFreshnessBoost(story);
    if (isLevitaLeadStory(story)) score += 12000;
    if (/corpus christi|festival|programacao|programação|saude|saúde|educacao|educação|servico|serviço|tempo|rio|cidade|comunidade|obra|agenda|show|cultura|evento|mailza|mailsa|gladson|gladison/.test(text)) score += 340;
    if (storyVideoUrl(story)) score += 260;
    if (hasTrustedStoryMedia(story)) score += 180;
    if (/estupro|homicidio|homicídio|morte|assassin|execucao|execução|roubo|roubad|furto|prisao|prisão|presidio|presídio|presos|detento|superlotacao|superlotação|trafico|tráfico|mandado|foragido|policia|polícia|delegacia|investig/.test(text)) score -= 1500;
    return score;
  };

  const SECURITY_TOPIC_PATTERN = /crime|criminal|policia|polícia|civil|militar|delegacia|assalto|roubo|roubad|furto|prisao|prisão|preso|presos|homicidio|homicídio|morte|assassin|execucao|execução|estupro|violencia|violência|trafico|tráfico|foragido|mandado|arma|fac[cç][aã]o|agredid|agress/i;
  const URGENT_TOPIC_PATTERN = /urgente|alerta|emerg[eê]ncia|risco|grave|interditad|interdi[cç][aã]o|acidente|desaparece|cheia|enchente|temporal|surto|colapso/i;
  const OPPORTUNITY_TOPIC_PATTERN = /oportunidade|vaga|emprego|curso|inscri[cç][aã]o|edital|licita[cç][aã]o|preg[aã]o|concurso|processo seletivo|credenciamento|sebrae|empreendedor|renda|credito|cr[eé]dito/i;
  const ENVIRONMENT_TOPIC_PATTERN = /meio ambiente|ambiental|floresta|flores|jardim|rio|igarap[eé]|serra do moa|serra do divisor|parque nacional|ribeirinh|agro|agricultura|plantio|seca|chuva|queimada|mercurio|merc[uú]rio|[aá]gua|reserva|terra ind[ií]gena/i;
  const LOCAL_TOPIC_PATTERN = /cruzeiro do sul|czs|vale do jurua|vale do juru[aá]|juru[aá]|mancio lima|m[âa]ncio lima|rodrigues alves|porto walter|marechal thaumaturgo|tarauac[aá]|feij[oó]/i;
  const HEALTH_TOPIC_PATTERN = /sa[uú]de|hospital|upa|srag|s[ií]ndrome|dengue|vacina|uti|atendimento m[eé]dico|hemoacre|hemocentro/i;
  const CULTURE_TOPIC_PATTERN = /show|festival|cultura|esporte|futebol|jogo|games|anime|livro|m[uú]sica|influencer|influenciador|jovem|cinema|s[ée]rie|festa/i;

  function storySignalText(story = {}) {
    return [
      story.title,
      story.subtitle,
      story.summary,
      story.category,
      story.sourceName,
      story.sourceLabel,
      story.editorialPriority,
    ].filter(Boolean).join(" ");
  }

  function storyTheme(story = {}) {
    const text = storySignalText(story);
    if (SECURITY_TOPIC_PATTERN.test(text)) return { id: "security", label: "Segurança", tone: "preto" };
    if (URGENT_TOPIC_PATTERN.test(text) || isUrgent(story)) return { id: "urgent", label: "Urgência", tone: "vermelho" };
    if (OPPORTUNITY_TOPIC_PATTERN.test(text) || isOpportunityStory(story) || isProcurementStory(story)) return { id: "opportunity", label: "Oportunidade", tone: "amarelo" };
    if (ENVIRONMENT_TOPIC_PATTERN.test(text)) return { id: "environment", label: "Ambiente", tone: "verde" };
    if (LOCAL_TOPIC_PATTERN.test(text)) return { id: "local", label: "Cruzeiro do Sul", tone: "azul" };
    if (HEALTH_TOPIC_PATTERN.test(text)) return { id: "health", label: "Saúde", tone: "turquesa" };
    if (CULTURE_TOPIC_PATTERN.test(text)) return { id: "culture", label: "Cultura", tone: "roxo" };
    return { id: "neutral", label: "Geral", tone: "azul" };
  }

  function storyPriorityScore(story = {}) {
    const text = storySignalText(story);
    let score = Number(story?.priority || 0);
    if (isLevitaLeadStory(story)) score += 12000;
    if (LOCAL_TOPIC_PATTERN.test(text)) score += 780;
    if (/acre|rio branco|capital|estado/i.test(text)) score += 280;
    if (/prefeitura|sa[uú]de|educa[cç][aã]o|seguran[cç]a|tempo|servi[cç]o|obra|bairro|comunidade|agenda/i.test(text)) score += 230;
    if (URGENT_TOPIC_PATTERN.test(text)) score += 720;
    if (HEALTH_TOPIC_PATTERN.test(text)) score += 360;
    if (OPPORTUNITY_TOPIC_PATTERN.test(text) || isProcurementStory(story)) score += 340;
    if (storyVideoUrl(story)) score += 260;
    if (SECURITY_TOPIC_PATTERN.test(text)) score += LOCAL_TOPIC_PATTERN.test(text) ? 180 : 80;
    score += storyFreshnessBoost(story);
    if (hasTrustedStoryMedia(story)) score += 140;
    if (!hasTrustedStoryMedia(story)) score -= 120;
    return score;
  }

  function storyPriorityTier(story = {}) {
    const score = storyPriorityScore(story);
    if (score >= 1900) return "p1";
    if (score >= 1300) return "p2";
    return "p3";
  }

  function storyCardSize(story = {}, position = 0, forceVideo = false) {
    const theme = storyTheme(story).id;
    if (position === 0 && !forceVideo) return "lead";
    if (position === 1 || position === 2) return "secondary";
    if (forceVideo || storyVideoUrl(story)) return position % 3 === 0 ? "feature-video" : "video";
    if (isProcurementStory(story)) return "compact";
    if (storyPriorityScore(story) >= 1900 && (position === 3 || position === 10)) return "wide";
    if (theme === "security" || theme === "urgent") return "horizontal";
    if (theme === "opportunity") return "compact";
    return position % 11 === 6 ? "wide" : "standard";
  }

  const heroStories = (() => {
    // CZS 2026-11-10 — a capa respeita a selecao editorial curada.
    // Antes ela era escolhida so por pontuacao automatica, e uma noticia
    // nacional (COP31) passava na frente da pauta de Cruzeiro do Sul.
    // CZS_CURRENT_FEATURES ja alimenta o letreiro; agora abre a capa tambem.
    const curated = Array.isArray(window.CZS_CURRENT_FEATURES)
      ? window.CZS_CURRENT_FEATURES
      : [];
    if (curated.length) {
      const curatedResolved = curated
        .map((feature) => bySlug.get(String(feature.slug || "")) || feature)
        .filter((story) => story && (story.title || story.summary));
      if (curatedResolved.length) {
        const seen = new Set(curatedResolved.map((s) => String(s.slug || "")));
        const rest = allStories
          .filter((story) => !seen.has(String(story.slug || "")))
          .filter((story) => isFreshEditorialStory(story, 3))
          .sort((a, b) => heroScore(b) - heroScore(a))
          .slice(0, 8);
        return curatedResolved.concat(rest).slice(0, 8);
      }
    }

    const eligible = allStories
      .filter((story) => story?.title || story?.summary || story?.subtitle)
      .filter((story) => isFreshEditorialStory(story, 10) || isLevitaLeadStory(story));
    const currentWindow = eligible.filter((story) => isFreshEditorialStory(story, 3));
    const pool = currentWindow.length >= 6 ? currentWindow : eligible;
    const curatedTop = pool
      .filter((story) => Number(story?.editorialPriority || story?.priority || 0) >= 890 && hasTrustedStoryMedia(story))
      .sort((a, b) => Number(b?.editorialPriority || b?.priority || 0) - Number(a?.editorialPriority || a?.priority || 0));
    const withMediaPool = pool.filter((story) => hasTrustedStoryMedia(story));
    const fallbackPool = withMediaPool.length >= 5 ? withMediaPool : pool;
    const ranked = fallbackPool
      .slice()
      .sort((a, b) => heroScore(b) - heroScore(a) || storyTimestamp(b) - storyTimestamp(a));
    const mergedHero = [];
    const seenHero = new Set();
    for (const item of [...curatedTop, ...ranked]) {
      const key = String(item?.slug || item?.id || item?.title || "");
      if (!key || seenHero.has(key)) continue;
      seenHero.add(key);
      mergedHero.push(item);
      if (mergedHero.length >= 8) break;
    }
    const videoCandidate = allStories
      .slice()
      .filter((story) => isFreshEditorialStory(story, 3) && storyVideoUrl(story))
      .sort((a, b) => storyPriorityScore(b) - storyPriorityScore(a) || storyTimestamp(b) - storyTimestamp(a))[0];
    if (videoCandidate && !mergedHero.some((story) => story.slug === videoCandidate.slug)) {
      mergedHero.splice(Math.min(2, mergedHero.length), 0, videoCandidate);
    }
    return mergedHero.slice(0, 8);
  })();

  const opportunityStories = allStories
    .filter((story) => isOpportunityStory(story))
    .sort((a, b) => localScore(b) - localScore(a))
    .slice(0, 9);

  const v8Url = (story) => {
    if (story?.newsroomId) return '/editores?publicadas&materia=' + encodeURIComponent(story.newsroomId);
    const url = new URL(location.href);
    url.hash = `noticia=${encodeURIComponent(story?.slug || "")}`;
    return url.toString();
  };

  const toast = (message) => {
    const node = $("#toast");
    if (!node) return;
    node.textContent = message;
    node.classList.add("on");
    clearTimeout(window.__v8ToastTimer);
    window.__v8ToastTimer = setTimeout(() => node.classList.remove("on"), 2400);
  };

  const sourceName = (story) => story?.sourceName || "Fonte informada";
  const storyDate = (story) => {
    const stamp = storyTimestamp(story);
    if (stamp) return archiveDateFormatter.format(new Date(stamp)).replace(".", "");
    return story?.date || "Atualizado";
  };
  const readMin = (story) => {
    const explicit = Number(story?.readMin || 0);
    if (explicit > 0) return explicit;
    const words = articleParagraphs(story).join(" ").split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.min(8, Math.ceil(words / 220)));
  };
  const archiveDateFormatter = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short", year: "numeric" });
  const archiveMonthFormatter = new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric" });

  const normalizeText = (value) => String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

  function storyTimestamp(story) {
    const candidates = [story?.publishedAt, story?.updatedAt, story?.createdAt, story?.capturedAt, story?.date];
    const nowLimit = Date.now() + 5 * 60 * 1000;
    for (const raw of candidates) {
      const parsed = Date.parse(raw || "");
      if (Number.isFinite(parsed) && parsed <= nowLimit) return parsed;
    }
    return 0;
  }

  function storyAgeHours(story) {
    const stamp = storyTimestamp(story);
    if (!stamp) return 9999;
    return Math.max(0, (Date.now() - stamp) / 36e5);
  }

  function isFreshEditorialStory(story = {}, days = 7) {
    const stamp = storyTimestamp(story);
    if (!stamp) return true;
    return Date.now() - stamp <= days * 24 * 36e5;
  }

  function storyFreshnessBoost(story = {}) {
    const age = storyAgeHours(story);
    if (age <= 6) return 1800;
    if (age <= 24) return 1450;
    if (age <= 48) return 1050;
    if (age <= 72) return 720;
    if (age <= 96) return 260;
    if (age <= 168) return -900;
    return -5200;
  }

  function storyDateObject(story) {
    const stamp = storyTimestamp(story);
    return stamp ? new Date(stamp) : null;
  }

  function archiveDateLabel(story) {
    const date = storyDateObject(story);
    return date ? archiveDateFormatter.format(date).replace(".", "") : storyDate(story);
  }

  function archiveMonthKey(story) {
    const date = storyDateObject(story);
    if (!date) return "sem-data";
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
  }

  function archiveMonthLabel(key) {
    if (key === "sem-data") return "Sem data";
    const [year, month] = key.split("-").map(Number);
    return archiveMonthFormatter.format(new Date(year, month - 1, 1));
  }

  function isOpportunityStory(story) {
    const text = [story?.title, story?.subtitle, story?.summary, story?.category, story?.sourceName]
      .join(" ")
      .toLowerCase();
    return /\b(sine|emprego|trabalho|mercado de trabalho|est[aá]gio|estagi[aá]rio|jovem aprendiz|aprendiz|concurso|processo seletivo|seletivo|edital|convoca[cç][aã]o|convoca|contrata[cç][aã]o|contratar|qualifica[cç][aã]o profissional|oportunidade profissional|vagas? de emprego)\b/i.test(text);
  }

  function opportunityLabel(story) {
    const text = [story?.title, story?.subtitle, story?.summary].join(" ").toLowerCase();
    if (/concurso|edital|processo seletivo|seletivo|convoca/i.test(text)) return "Concurso";
    if (/est[aá]gio|estagi[aá]rio|aprendiz/i.test(text)) return "Estágio";
    if (/curso|qualifica[cç][aã]o/i.test(text)) return "Curso";
    return "Vaga";
  }

  const iconSvg = (name) => {
    const icons = {
      home: "<path d=\"M4 11.5 12 5l8 6.5V20h-5v-5H9v5H4z\"/>",
      news: "<path d=\"M5 5h11l3 3v11H5z\"/><path d=\"M8 9h7M8 13h8M8 16h5\"/>",
      pulse: "<path d=\"M4 12h4l2-5 4 10 2-5h4\"/>",
      grid: "<path d=\"M5 5h6v6H5zM13 5h6v6h-6zM5 13h6v6H5zM13 13h6v6h-6z\"/>",
      megaphone: "<path d=\"M5 14h3l9 4V6L8 10H5z\"/><path d=\"M8 14v4\"/>",
      star: "<path d=\"m12 4 2.2 4.7 5.1.7-3.7 3.6.9 5.1-4.5-2.5-4.5 2.5.9-5.1-3.7-3.6 5.1-.7z\"/>",
      archive: "<path d=\"M5 7h14v13H5z\"/><path d=\"M4 4h16v3H4zM9 11h6\"/>",
      chat: "<path d=\"M5 6h14v10H9l-4 4z\"/>",
      play: "<path d=\"M8 5v14l11-7z\"/>",
      bag: "<path d=\"M6 8h12l-1 12H7z\"/><path d=\"M9 8a3 3 0 0 1 6 0\"/>",
      read: "<path d=\"M5 5h6a4 4 0 0 1 4 4v10H9a4 4 0 0 0-4-4z\"/><path d=\"M19 5h-4a4 4 0 0 0-4 4\"/>",
      cheffe: "<path d=\"M12 4v16M4 12h16\"/><path d=\"M7 7h10v10H7z\"/>",
      pool: "<circle cx=\"7.2\" cy=\"16.8\" r=\"2.2\"/><circle cx=\"12\" cy=\"12\" r=\"2.2\"/><circle cx=\"16.8\" cy=\"16.8\" r=\"2.2\"/><path d=\"M5 5l14 14\"/><path d=\"M18 4l-4.2 4.2\"/>",
      trend: "<path d=\"M4 17h16\"/><path d=\"M6 15l4-4 3 3 5-7\"/><path d=\"M15 7h3v3\"/>",
    };
    return `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[name] || icons.news}</svg>`;
  };

  function installBrandIdentity() {
    const brand = $(".brand");
    if (brand && !brand.dataset.v8Brand) {
      brand.dataset.v8Brand = "tabloid";
      brand.setAttribute("aria-label", "Catálogo CZS, jornal do Vale do Juruá");
    }
    const brandImg = brand?.querySelector("img");
    if (brandImg) {
      brandImg.src = BRAND_HORIZONTAL;
      brandImg.alt = "Catálogo CZS - informação que conecta";
    }
    brand?.querySelector(".v8-play-cta")?.remove();

    const topLabel = $(".top-strip div");
    if (topLabel) topLabel.innerHTML = "<b>Vale do Juruá em movimento</b>";

    const topNav = $(".top-strip nav");
    if (topNav && !topNav.dataset.v8QuickLinks) {
      topNav.dataset.v8QuickLinks = "1";
      [
        ["Galeria", "#galeriaFotos"],
        ["TV CZS", "#videos"],
        ["Área jovem", "#areaJovem"],
      ].forEach(([label, href]) => {
        if (topNav.querySelector(`a[href="${href}"]`)) return;
        const link = document.createElement("a");
        link.href = href;
        link.textContent = label;
        topNav.appendChild(link);
      });
    }

    const mainNav = $(".nav");
    if (mainNav && !mainNav.dataset.v8ExtraLinks) {
      mainNav.dataset.v8ExtraLinks = "1";
      [
        ["Galeria", "#galeriaFotos"],
        ["TV CZS", "#videos"],
        ["Jovem", "#areaJovem"],
      ].forEach(([label, href]) => {
        if (mainNav.querySelector(`a[href="${href}"]`)) return;
        const link = document.createElement("a");
        link.href = href;
        link.textContent = label;
        mainNav.appendChild(link);
      });
    }

    const loaderTitle = $(".loader-core h2");
    const loaderText = $(".loader-core p");
    const loaderLogo = $(".loader-logo");
    if (loaderLogo) {
      loaderLogo.classList.add("v8-loader-source-logo");
      loaderLogo.src = BRAND_INTRO;
      loaderLogo.alt = "Catálogo CZS";
      loaderLogo.hidden = false;
      loaderLogo.removeAttribute("aria-hidden");
    }
    const loaderCore = $(".loader-core");
    if (loaderCore && !$(".v8-loader-brand-logo", loaderCore)) {
      const introBrand = document.createElement("img");
      introBrand.className = "v8-loader-brand-logo";
      introBrand.src = BRAND_INTRO;
      introBrand.alt = "Catálogo CZS";
      loaderCore.insertBefore(introBrand, loaderCore.querySelector(".southern-cross") || loaderCore.querySelector("h2") || loaderCore.firstChild);
    }
    if (loaderCore && !$(".v8-loader-video-scene", loaderCore)) {
      const videoScene = document.createElement("div");
      videoScene.className = "v8-loader-video-scene";
      videoScene.setAttribute("aria-label", "Vídeo de abertura do Catálogo CZS");
      videoScene.innerHTML = `
        <video class="v8-loader-video" src="${INTRO_VIDEO}" poster="${INTRO_POSTER}" playsinline webkit-playsinline preload="none"></video>
        <span class="v8-loader-video-mask" aria-hidden="true"></span>
        <button class="v8-loader-video-label" type="button" onclick="var v=this.parentElement.querySelector('video');if(v){v.muted=false;v.volume=1;v.play().catch(function(){})}">Clique para iniciar</button>`;
      const progressTrack = loaderCore.querySelector(".loader-track");
      loaderCore.insertBefore(videoScene, progressTrack || loaderCore.querySelector("h2") || null);
    }
    if (loaderTitle) loaderTitle.textContent = "VALE DO JURUÁ ACORDA";
    if (loaderText) loaderText.textContent = "NOTÍCIAS, SERVIÇOS E ALERTAS ENTRAM EM ÓRBITA.";

    const loader = $("#cinematicLoader");
    if (loader && !$(".v8-star-rush", loader)) {
      const rush = document.createElement("div");
      rush.className = "v8-star-rush";
      rush.setAttribute("aria-hidden", "true");
      rush.innerHTML = Array.from({ length: 42 }, (_, index) => {
        const x = (index * 37) % 101;
        const y = (index * 19) % 101;
        const delay = ((index % 11) * -0.32).toFixed(2);
        const scale = (0.55 + (index % 7) * 0.12).toFixed(2);
        return `<i style="--x:${x}%;--y:${y}%;--d:${delay}s;--s:${scale}"></i>`;
      }).join("");
      loader.appendChild(rush);
    }
    if (loader && !$(".v8-star-swarm", loader)) {
      const swarm = document.createElement("div");
      swarm.className = "v8-star-swarm";
      swarm.setAttribute("aria-hidden", "true");
      swarm.innerHTML = Array.from({ length: 220 }, (_, index) => {
        const angle = (index * 137.508) % 360;
        const radius = 32 + ((index * 29) % 68);
        const x = 50 + Math.cos(angle * Math.PI / 180) * radius;
        const y = 50 + Math.sin(angle * Math.PI / 180) * radius;
        const depth = 0.35 + (index % 9) * 0.11;
        const tz = Math.round(depth * 92);
        const tzFar = Math.round(depth * 220);
        const tzBlast = Math.round(depth * 330);
        const delay = ((index % 37) * -0.055).toFixed(3);
        const hue = index % 17 === 0 ? "gold" : index % 7 === 0 ? "blue" : "white";
        return `<i data-hue="${hue}" style="--x:${x.toFixed(2)}%;--y:${y.toFixed(2)}%;--dx:${(50 - x).toFixed(2)}vw;--dy:${(50 - y).toFixed(2)}vh;--tz:${tz}px;--tz-far:${tzFar}px;--tz-blast:${tzBlast}px;--z:${depth.toFixed(2)};--d:${delay}s"></i>`;
      }).join("");
      loader.prepend(swarm);
    }
    if (loader && !$(".v8-intro-flash", loader)) {
      const flash = document.createElement("div");
      flash.className = "v8-intro-flash";
      flash.setAttribute("aria-hidden", "true");
      loader.appendChild(flash);
    }
    if (loader && !$(".v8-intro-core", loader)) {
      const core = document.createElement("div");
      core.className = "v8-intro-core";
      core.setAttribute("aria-hidden", "true");
      loader.appendChild(core);
    }
    if (loader && !$(".v8-intro-streaks", loader)) {
      const streaks = document.createElement("div");
      streaks.className = "v8-intro-streaks";
      streaks.setAttribute("aria-hidden", "true");
      streaks.innerHTML = Array.from({ length: 28 }, (_, index) => {
        const angle = (index * 29) % 360;
        const dist = 90 + ((index * 17) % 210);
        const delay = ((index % 16) * -.05).toFixed(2);
        const tone = index % 3 === 0 ? "gold" : "blue";
        return `<i data-tone="${tone}" style="--angle:${angle}deg;--dist:${dist}px;--delay:${delay}s"></i>`;
      }).join("");
      loader.appendChild(streaks);
    }
    if (loader && !$(".v8-intro-orbits", loader)) {
      const orbits = document.createElement("div");
      orbits.className = "v8-intro-orbits";
      orbits.setAttribute("aria-hidden", "true");
      orbits.innerHTML = Array.from({ length: 5 }, (_, index) => `<i style="--i:${index};--d:${(index * -.42).toFixed(2)}s"></i>`).join("");
      loader.appendChild(orbits);
    }
    if (loader && !$(".v8-intro-chips", loader)) {
      const chips = document.createElement("div");
      chips.className = "v8-intro-chips";
      chips.setAttribute("aria-hidden", "true");
      [
        ["Notícias", "news"],
        ["Serviços", "grid"],
        ["Galeria", "star"],
        ["TV", "play"],
        ["Jovem", "pulse"],
        ["Pesquisa", "trend"],
      ].forEach(([label, icon], index) => {
        const chip = document.createElement("span");
        chip.style.setProperty("--i", index);
        chip.innerHTML = `${iconSvg(icon)}<b>${esc(label)}</b>`;
        chips.appendChild(chip);
      });
      loader.appendChild(chips);
    }
    if (loader && !$(".v8-loader-welcome", loader)) {
      const welcome = document.createElement("aside");
      welcome.className = "v8-loader-welcome";
      welcome.setAttribute("aria-label", "Boas-vindas da Raiane");
      welcome.innerHTML = `
        <span class="v8-loader-avatar-crop"><img src="${AYLLA_LOADER_POSES[0][0]}" alt="Raiane" data-loader-aylla></span>
        <span class="v8-loader-copy"><b>Raiane</b><span>${esc(AYLLA_LOADER_POSES[0][1])}</span></span>`;
      loader.appendChild(welcome);
    }
    if (loader && !$(".v8-loader-sponsor-bubble", loader)) {
      const sponsor = document.createElement("a");
      sponsor.className = "v8-loader-sponsor-bubble";
      sponsor.href = NORTE_SPONSOR_HREF;
      sponsor.target = "_blank";
      sponsor.rel = "noopener";
      sponsor.setAttribute("aria-label", "Norte Ultra Fibra, patrocinadora oficial do CZS");
      sponsor.innerHTML = `
        <span class="v8-loader-sponsor-label">Patrocinador oficial</span>
        <img src="${NORTE_SPONSOR_LOGO}" alt="Norte Ultra Fibra" loading="eager" decoding="async">`;
      loader.appendChild(sponsor);
    }
    if (loader && !$(".v8-loader-status", loader)) {
      const status = document.createElement("div");
      status.className = "v8-loader-status";
      status.setAttribute("aria-live", "polite");
      status.textContent = "Iniciando órbita editorial.";
      loader.appendChild(status);
    }

    const navMap = [
      ["Início", "home"],
      ["Notícias", "news"],
      ["Últimas", "pulse"],
      ["Serviços", "grid"],
      ["Anuncie", "megaphone"],
      ["Divulgue", "megaphone"],
      ["Cultura & Social", "star"],
      ["Festas & Social", "star"],
      ["Arquivo", "archive"],
      ["Comunidade", "chat"],
      ["Entretenimento", "play"],
      ["Galeria", "star"],
      ["TV CZS", "play"],
      ["Jovem", "pulse"],
      ["Comercial", "bag"],
    ];
    $$(".nav a").forEach((link) => {
      if (link.dataset.v8Iconified) return;
      const text = link.textContent.trim();
      const icon = navMap.find(([label]) => label === text)?.[1];
      if (!icon) return;
      link.dataset.v8Iconified = "1";
      link.innerHTML = `<span class="v8-nav-glyph">${iconSvg(icon)}</span><span>${esc(text)}</span>`;
    });
    // CZS 2026-11-09: o link "Rodape" saiu da nav. Ele ocupava a ultima
    // vaga de uma barra de 14 itens e empurrava JOVEM para fora da tela em
    // telas de 1024-1180px. O acesso ao rodape continua no botao fixo
    // "Ver tudo no rodape", que fica visivel em toda a navegacao.

    const chipIcons = ["pulse", "grid", "read", "star", "archive", "bag", "pulse", "home"];
    $$(".utility-row .chip").forEach((chip, index) => {
      if (chip.dataset.v8Iconified) return;
      chip.dataset.v8Iconified = "1";
      chip.innerHTML = `<span class="v8-chip-glyph">${iconSvg(chipIcons[index] || "news")}</span><span>${esc(chip.textContent.trim())}</span>`;
    });
  }

  function installHeaderNewsCrawl() {
    const row = $(".brandrow");
    if (!row || $(".v8-header-crawl", row)) return;
    // CZS 2026-11-09: o plantao precisa mostrar a selecao editorial atual.
    // allStories e o acervo inteiro ordenado por data, entao o letreiro
    // anunciava manchetes de setembro como se fossem plantao de hoje.
    const currentFeatures = Array.isArray(window.CZS_CURRENT_FEATURES)
      ? window.CZS_CURRENT_FEATURES
      : [];
    const source = (currentFeatures.length
      ? currentFeatures
      : (heroStories.length ? heroStories : allStories)).filter(Boolean).slice(0, 12);
    if (!source.length) return;
    const items = source.map((story) => `
      <a href="${esc(v8Url(story))}" data-v8-slug="${esc(story.slug || "")}">
        <b>${esc(story.category || "Plantão")}</b>
        <span>${esc(story.title || "Notícia do Vale do Juruá")}</span>
      </a>`).join("");
    const crawl = document.createElement("div");
    crawl.className = "v8-header-crawl";
    crawl.setAttribute("aria-label", "Manchetes em movimento");
    crawl.innerHTML = `
      <span class="v8-header-crawl-label">Plantão</span>
      <div class="v8-header-crawl-viewport">
        <div class="v8-header-crawl-track">${items}${items}</div>
      </div>`;
    const search = $(".search", row);
    if (search) {
      row.insertBefore(crawl, search);
    } else {
      row.appendChild(crawl);
    }
    const legacyTrack = $("#tickerTrack");
    if (legacyTrack && legacyTrack.dataset.v8TickerFilled !== "1") {
      legacyTrack.dataset.v8TickerFilled = "1";
      const pool = [...allStories.filter(isUrgent).slice(0, 8), ...source].filter(Boolean);
      const seenSlug = new Set();
      const tickerStories = [];
      for (const st of pool) {
        const key = String(st.slug || st.title || "");
        if (!key || seenSlug.has(key)) continue;
        seenSlug.add(key);
        tickerStories.push(st);
        if (tickerStories.length >= 16) break;
      }
      const legacyItems = tickerStories.map((story) => {
        const urgent = isUrgent(story);
        return `
        <a class="ticker-item ${urgent ? "is-urgent" : ""}" href="${esc(v8Url(story))}" data-v8-slug="${esc(story.slug || "")}">
          <b class="${urgent ? "v8-ticker-urgent" : ""}">${esc(urgent ? "URGENTE" : story.category || "Plantão")}</b>
          <span>${esc(story.title || "Notícia do Vale do Juruá")}</span>
        </a>`;
      }).join("");
      legacyTrack.innerHTML = legacyItems + legacyItems;
    }
    startLegacyTickerMarquee(legacyTrack);
  }

  function startLegacyTickerMarquee(track) {
    if (!track || track.dataset.v8TickerMarquee === "1") return;
    const viewport = track.closest("#breakingTicker") || track.parentElement;
    if (!viewport) return;
    track.dataset.v8TickerMarquee = "1";
    track.style.animation = "none";
    track.style.transform = "none";
    track.style.willChange = "auto";
    viewport.style.overflowX = "hidden";
    let last = 0;
    const pxPerSecond = Math.max(28, Math.min(74, (viewport.clientWidth || 1200) / 34));
    const tick = (time) => {
      const paused = viewport.matches(":hover") || viewport.classList.contains("dragging");
      if (!last) last = time;
      const delta = Math.min(64, time - last);
      last = time;
      const half = Math.max(1, track.scrollWidth / 2);
      if (!paused && half > viewport.clientWidth) {
        const next = viewport.scrollLeft + (delta / 1000) * pxPerSecond;
        viewport.scrollLeft = next >= half ? next - half : next;
      }
      window.requestAnimationFrame(tick);
    };
    window.requestAnimationFrame(tick);
  }

  function decorateBrandMarks() {
    [
      ".brand",
      ".loader-core.cosmic-core",
      ".v8-footer-logo",
    ].forEach((selector) => {
      const mark = $(selector);
      if (!mark || mark.dataset.v8BrandFx) return;
      mark.dataset.v8BrandFx = "1";
      const sparks = document.createElement("span");
      sparks.className = "v8-brand-sparks";
      sparks.setAttribute("aria-hidden", "true");
      sparks.innerHTML = "<i></i><i></i><i></i><i></i>";
      mark.appendChild(sparks);
    });
  }

  function installSideParticles() {
    const sky = $(".tech-sky");
    if (!sky || sky.dataset.v8SideParticles) return;
    sky.dataset.v8SideParticles = "1";
    const river = document.createElement("div");
    river.className = "v8-editorial-riverline";
    river.setAttribute("aria-hidden", "true");
    river.innerHTML = "<i></i><i></i><i></i>";
    sky.appendChild(river);

    const signal = document.createElement("div");
    signal.className = "v8-editorial-signal";
    signal.setAttribute("aria-hidden", "true");
    signal.innerHTML = Array.from({ length: 18 }, (_, index) => {
      const x = 4 + ((index * 23) % 92);
      const y = 10 + ((index * 31) % 78);
      const delay = ((index % 9) * -.42).toFixed(2);
      return `<i style="--x:${x}%;--y:${y}%;--d:${delay}s"></i>`;
    }).join("");
    sky.appendChild(signal);

    const notes = document.createElement("div");
    notes.className = "v8-editorial-ghost-notes";
    notes.setAttribute("aria-hidden", "true");
    ["Plantão local", "Serviços", "Galeria", "TV CZS"].forEach((label, index) => {
      const note = document.createElement("span");
      note.style.setProperty("--i", index);
      note.textContent = label;
      notes.appendChild(note);
    });
    sky.appendChild(notes);
  }

  function installCopyPolish() {
    const copy = [
      ["#searchInput", "placeholder", "Buscar notícia, bairro ou serviço"],
      ["#latestThreeColumns .section-kicker", "text", "Últimas notícias"],
      ["#latestThreeColumns .section-head h2", "text", "O que muda o dia no Vale do Juruá"],
      ["#latestThreeColumns .section-head .btn", "text", "Ver arquivo"],
      ["#wireList", "prevHeading", "Plantão em ordem"],
      ["#feed .section-kicker", "text", "Todas as notícias"],
      ["#feed .section-head h2", "text", "Últimas atualizações"],
      ["#feed .section-head p", "text", ""],
      ["#arquivoArtigoSystem .section-kicker", "text", "Arquivo CZS"],
      ["#arquivoArtigoSystem .panel:first-child h2", "text", "Matérias antigas"],
      ["#arquivoArtigoSystem .panel:first-child p", "text", ""],
      ["#articlePreviewTitle", "text", "Escolha uma notícia"],
      ["#articlePreviewText", "text", ""],
      ["#articlePreviewLink", "text", "Ler"],
      ["#markBadImageBtn", "text", "Enviar para revisão"],
      ['#pubpaidAtalhos .shortcut-card.game b', "text", "Pesquisa eleitoral"],
      ['#pubpaidAtalhos .shortcut-card.game p', "text", "Acesse a pesquisa pronta, acompanhe dados e veja resultados."],
      ['#pubpaidAtalhos .section-kicker', "text", "Pesquisas políticas e dados"],
      ["#servicos .section-kicker", "text", "Serviços para o leitor"],
      ["#servicos .section-head h2", "text", "Serviços úteis"],
      ["#infosGerais .section-kicker", "text", "Mapa do jornal"],
      ["#infosGerais .section-head h2", "text", "Mapa do CZS"],
      ["#videos .section-kicker", "text", "Vídeos e bastidores"],
      ["#videos .section-head h2", "text", "Veja antes de compartilhar"],
      ["#galeriaFotos .section-kicker", "text", "Galeria do Vale"],
      ["#galeriaFotos .section-head h2", "text", "Fotos do Vale"],
      ["#galeriaFotos .section-head p", "text", ""],
      ["#galeriaFotos .btn", "text", "Ver galeria"],
      ["#comunidade .section-kicker", "text", "Pauta do bairro"],
      ["#comunidade h2", "text", "Sua pauta"],
      ["#comunidade p", "text", ""],
      ["#communityText", "placeholder", "Ex.: rua sem iluminação, atendimento de saúde, escola, evento, risco no bairro..."],
      ["#communityBtn", "text", "Enviar pauta"],
      ["#assistantInline .section-kicker", "text", "Atendimento ao leitor"],
      ["#assistantInline h2", "text", "Pergunte ao CZS"],
      ["#assistantInline p", "text", ""],
      ["#newsletter .section-kicker", "text", "Resumo do dia"],
      ["#newsletter h2", "text", "Resumo grátis"],
      ["#newsletter p", "text", ""],
      ["#fundadores .section-kicker", "text", "Apoio local"],
      ["#fundadores h2", "text", "Apoiadores"],
      ["#fundadores p", "text", ""],
      ["#fundadores .btn", "text", "Ver apoiadores"],
      ["#footerMiniStatus", "text", "Mapa, notícias e serviços."],
      ["#fullSiteFooter .section-kicker", "text", "Mapa completo"],
      ["#fullSiteFooter h2", "text", "Tudo do Catálogo CZS"],
      ["#fullSiteFooter .footer-full-head p", "text", ""],
      ["#syncBtn", "text", "Atualizar notícias"],
    ["#syncStatus", "text", `Arquivo CZS: ${allStories.length} notícias • seleção regional em destaque`],
    ];

    copy.forEach(([selector, mode, value]) => {
      const node = $(selector);
      if (!node) return;
      if (mode === "placeholder") node.setAttribute("placeholder", value);
      if (mode === "text") node.textContent = value;
      if (mode === "prevHeading") {
        const heading = node.closest(".panel")?.querySelector("h3");
        if (heading) heading.textContent = value;
      }
    });
    trimRedundantCopy();

    hydrateReaderServices();
  }

  function hydrateReaderServices() {
    const cards = $$("#servicos .service-card");
    if (!cards.length) return;
    const hasJobs = Boolean(opportunityStories.length);
    const services = [
      {
        title: "Atendimento do CZS",
        text: "Abre uma conversa direta para pauta, dúvida, serviço ou correção.",
        href: whatsappHref("Oi, CZS. Preciso de ajuda com uma pauta, serviço ou correção."),
        external: true,
      },
      {
        title: "Saúde e urgência",
        text: "Busca rápida por hospitais, unidades e atendimento em Cruzeiro do Sul.",
        href: "https://www.google.com/maps/search/hospital+Cruzeiro+do+Sul+Acre",
        external: true,
      },
      {
        title: "Tempo, rio e alertas",
        text: "Abre a previsão, chuva, Rio Juruá e alertas que afetam a rotina.",
        href: "#tempo",
      },
      {
        title: "Vagas publicadas",
        text: hasJobs ? "Leva para oportunidades reais encontradas no arquivo do CZS." : "Sem vaga útil publicada por enquanto.",
        href: hasJobs ? "#vagasCzs" : "",
        empty: !hasJobs,
      },
      {
        title: "Pesquisa política",
        text: "Abre a pesquisa Acre 2026, formulário público e parciais visíveis.",
        href: "pesquisa-acre-2026.html",
      },
      {
        title: "Galeria premium",
        text: "Abre registros fotográficos locais, sem misturar notícia aleatória.",
        href: "#galeriaFotos",
      },
      {
        title: "Checagem",
        text: "Abre o helper para enviar boato, print, link, fonte ou correção ao WhatsApp.",
        href: "#checagemCzs",
      },
      {
        title: "Vitrine de produtos",
        text: "Divulgação de produto local com foto, preço, descrição curta e botão para WhatsApp.",
        href: "#monetizacao",
      },
      {
        title: "Loja no WhatsApp",
        text: "Sistema simples de pedidos: catálogo, carrinho manual, mensagem pronta e controle de demanda.",
        href: whatsappHref("Oi, CZS. Quero montar uma loja no WhatsApp com catálogo e pedidos."),
        external: true,
      },
      {
        title: "Site para empresa",
        text: "Página profissional, cardápio, formulário, mapa, Google e atendimento para pequenos negócios.",
        href: whatsappHref("Oi, CZS. Quero criar um site para minha empresa."),
        external: true,
      },
      {
        title: "Sistema para loja",
        text: "Pedidos, estoque simples, agenda, divulgação e automação para vender sem depender só de postagem.",
        href: whatsappHref("Oi, CZS. Quero um sistema para loja ou vendas autônomas."),
        external: true,
      },
    ];
    const grid = cards[0]?.parentElement;
    cards.forEach((card, index) => {
      const item = services[index];
      if (!item) return;
      const title = card.querySelector("b");
      const text = card.querySelector("p");
      const link = card.matches("a") ? card : card.querySelector("a[href]");
      if (title) title.textContent = item.title;
      if (text) text.textContent = item.text;
      card.classList.toggle("is-empty", Boolean(item.empty));
      if (link) {
        if (item.empty) {
          link.removeAttribute("href");
          link.setAttribute("aria-disabled", "true");
          link.dataset.v8EmptyService = item.title;
        } else {
          link.href = item.href;
          link.removeAttribute("aria-disabled");
          delete link.dataset.v8EmptyService;
          if (item.external) {
            link.target = "_blank";
            link.rel = "noopener";
          } else {
            link.removeAttribute("target");
            link.removeAttribute("rel");
          }
        }
      }
    });
    if (grid && !grid.dataset.v8ExtraServices) {
      services.slice(cards.length).forEach((item) => {
        const link = document.createElement("a");
        link.className = "service-card v8-extra-service-card";
        link.href = item.href || "#servicos";
        if (item.external) {
          link.target = "_blank";
          link.rel = "noopener";
        }
        link.innerHTML = `<b>${esc(item.title)}</b><p>${esc(item.text)}</p>`;
        grid.appendChild(link);
      });
      grid.dataset.v8ExtraServices = "1";
    }
  }

  function trimRedundantCopy(root = document) {
    $$(".section-head", root).forEach((head) => {
      if (!head.querySelector(".section-kicker")) return;
      head.querySelectorAll("h2, p").forEach((node) => {
        node.hidden = true;
        node.setAttribute("aria-hidden", "true");
      });
    });
    const selectors = [
      ".section-head p",
      ".footer-full-head p",
      "#articlePreviewText",
      "#assistantInline p",
      "#newsletter p",
      "#fundadores p",
      "#comunidade p",
      "#arquivoArtigoSystem .panel:first-child p",
    ];
    selectors.forEach((selector) => {
      $$(selector, root).forEach((node) => {
        if (!node.textContent.trim()) {
          node.hidden = true;
          node.setAttribute("aria-hidden", "true");
          return;
        }
        const text = node.textContent.trim();
        if (/^(role para|as imagens entram|use para|not[ií]cias, servi[cç]os|no fim da leitura|acompanhe hist[oó]rico|clique em uma mat[eé]ria|envie um problema)/i.test(text)) {
          node.hidden = true;
          node.setAttribute("aria-hidden", "true");
        }
      });
    });
  }

  function installReader() {
    if ($("#v8Reader")) return;
    const reader = document.createElement("section");
    reader.id = "v8Reader";
    reader.className = "v8-reader";
    reader.setAttribute("aria-label", "Leitor V8 de matéria");
    reader.innerHTML = `
      <article class="v8-reader-shell" role="dialog" aria-modal="true">
        <div class="v8-reader-top">
          <button type="button" id="v8ReaderClose">Voltar ao jornal</button>
          <div class="v8-reader-actions">
            <button type="button" id="v8ReaderShare">Compartilhar</button>
            <button type="button" id="v8ReaderReport">Enviar para revisão</button>
            <a id="v8ReaderSource" href="#feed" target="_blank" rel="noopener">Fonte original</a>
          </div>
        </div>
        <section class="v8-reader-hero">
          <div class="v8-reader-copy">
            <span class="badge" id="v8ReaderCategory">Notícia</span>
            <h1 id="v8ReaderTitle"></h1>
            <p id="v8ReaderSubtitle"></p>
            <div class="meta" id="v8ReaderMeta"></div>
          </div>
        </section>
        <section class="v8-reader-context">
          <div class="v8-reader-media">
            <div class="v8-reader-media-frame" id="v8ReaderMedia"></div>
          </div>
          <aside class="v8-reader-info">
            <div class="v8-editorial-blocks" id="v8ReaderBlocks"></div>
          </aside>
        </section>
        <section class="v8-reader-body">
          <article class="v8-reader-article" id="v8ReaderArticle"></article>
          <aside class="v8-reader-related">
            <br>
            <h3>Continue no mesmo assunto</h3>
            <div class="v8-related-list" id="v8ReaderRelated"></div>
          </aside>
        </section>
        <section class="v8-reader-ad-grid" aria-label="Áreas de divulgação">
          ${renderReaderSponsorAd(0, true)}
          ${renderReaderSponsorAd(1, false)}
          <a class="v8-reader-ad" href="#newsletter">
            <span>Resumo grátis</span>
            <b>Leitor recebe notícias e oportunidades sem sair do CZS.</b>
          </a>
        </section>
      </article>`;
    document.body.appendChild(reader);

    $("#v8ReaderClose").addEventListener("click", closeReader);
    reader.addEventListener("click", (event) => {
      if (event.target === reader) closeReader();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && reader.classList.contains("is-open")) closeReader();
    });
  }

  function pageTurn(direction = "open", onMidpoint) {
    const old = $("#v8PageTurn");
    if (old) old.remove();
    const layer = document.createElement("div");
    layer.id = "v8PageTurn";
    layer.className = `v8-page-turn v8-page-turn--${direction}`;
    layer.setAttribute("aria-hidden", "true");
    layer.innerHTML = "<span></span><i></i><b></b>";
    document.body.appendChild(layer);
    document.body.classList.add("v8-page-is-turning");
    window.setTimeout(() => {
      layer.classList.add("is-midpoint");
      if (typeof onMidpoint === "function") onMidpoint();
    }, 520);
    window.setTimeout(() => {
      layer.classList.add("is-leaving");
      document.body.classList.remove("v8-page-is-turning");
    }, 1080);
    window.setTimeout(() => layer.remove(), 1320);
  }

  function articleParagraphs(story) {
    const body = Array.isArray(story?.body)
      ? story.body.filter(Boolean)
      : String(story?.fullText || story?.content || story?.articleBody || "")
        .split(/\n{2,}/)
        .filter(Boolean);
    if (body.length) {
      const cleaned = body
        .map((text, index) => cleanReaderParagraph(story, text, index))
        .filter((text) => text && !genericReaderParagraph(text));
      if (cleaned.length) return cleaned;
    }
    return fallbackReaderParagraphs(story);
  }

  function renderReaderArticle(story) {
    const paragraphs = articleParagraphs(story);
    if (!paragraphs.length) return "";
    return paragraphs.map((p) => `<p>${esc(p)}</p>`).join("");
  }

  function genericReaderParagraph(text) {
    return /novas atualizações oficiais|cruzar com outras fontes regionais|redação automática|ampliar a chamada além|bloqueou o resumo importado|publicou em .+?:|o czs mant[eé]m a fonte original|novas informa[cç][oõ]es entram|texto completo ainda n[aã]o foi captado/i.test(String(text || ""));
  }

  function fallbackReaderParagraphs(story = {}) {
    const title = cleanReaderParagraph(story, story?.title || "", 0);
    const summary = cleanReaderParagraph(
      story,
      story?.lede || story?.summary || story?.subtitle || story?.description || "",
      1
    );
    const paragraphs = [];
    if (summary && !genericReaderParagraph(summary) && normalizeText(summary) !== normalizeText(title)) {
      paragraphs.push(summary);
    } else if (title) {
      paragraphs.push(`${title.replace(/[.!?]*$/, "")}.`);
    }
    paragraphs.push(
      `Fonte: ${sourceName(story)}. O CZS preserva o link original para conferência e atualiza a matéria quando a fonte publica novos detalhes.`
    );
    return paragraphs.filter(Boolean);
  }

  function cleanReaderParagraph(story, text, index) {
    let value = String(text || "").trim();
    if (index === 0) {
      value = value.replace(
        /^(.+?) registrou em (.+?): (.+?)\. A leitura do CZS parte desse fato confirmado e evita ampliar a chamada alem do que a fonte publicou\.$/i,
        "$3."
      );
    }
    return value
      .replace(/^Segundo\s+[^,]+,\s+em\s+[^:]+:\s*/i, "")
      .replace(/^Impacto pratico:/i, "Por que importa:")
      .replace(/^O que seguir:/i, "Acompanhe:")
      .replace(/Para quem acompanha a rotina local, a prioridade e saber se o assunto muda servico, deslocamento, seguranca, agenda ou decisao publica ainda hoje\.?/gi, "")
      .replace(/Para quem acompanha o Acre, a prioridade e saber se o assunto muda servico, deslocamento, seguranca, agenda ou decisao publica ainda hoje\.?/gi, "")
      .replace(/Para quem acompanha o Vale do Jurua, a prioridade e saber se o assunto muda servico, deslocamento, seguranca, agenda ou decisao publica ainda hoje\.?/gi, "")
      .replace(/A redação manteve o link da fonte original e bloqueou o resumo importado até que uma versão em português esteja pronta\.?/gi, "")
      .replace(/\balem\b/g, "além")
      .replace(/\bpratico\b/g, "prático")
      .replace(/\batualizacoes\b/g, "atualizações")
      .replace(/\bdisponiveis\b/g, "disponíveis")
      .replace(/\bservico\b/g, "serviço")
      .replace(/\bseguranca\b/g, "segurança")
      .replace(/\bdecisao publica\b/g, "decisão pública")
      .replace(/\bconfirmacao\b/g, "confirmação")
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  function localImpact(story) {
    const text = [story?.title, story?.summary, story?.category].join(" ").toLowerCase();
    if (/prefeitura|servico|serviço|saude|saúde|educacao|educação|prazo|atendimento/.test(text)) {
      return "Pode afetar atendimento, calendário, serviço público ou decisão prática do morador.";
    }
    if (/tempo|chuva|rio|cheia|friagem|alerta/.test(text)) {
      return "Ajuda o leitor a planejar deslocamento, segurança, saúde e rotina da família.";
    }
    if (/emprego|vaga|concurso|inscri/.test(text)) {
      return "Pode abrir oportunidade ou prazo importante para trabalhadores e estudantes.";
    }
    if (/policia|polícia|acidente|pris|seguranca|segurança/.test(text)) {
      return "Ajuda a entender risco, circulação, segurança no bairro e próximos desdobramentos.";
    }
    return "Mostra o que muda para o leitor e o que acompanhar agora.";
  }

  function openReader(input, push = true) {
    const slug = typeof input === "string" ? input : input?.slug;
    if (typeof window.openCzsDossierModal === "function" && slug) {
      window.openCzsDossierModal(slug);
      return;
    }
    const story = bySlug.get(String(slug || "")) || input || allStories[0];
    if (!story) return;
    if (typeof window.openCzsDossierModal === "function" && story.slug) {
      window.openCzsDossierModal(story.slug, story);
      return;
    }
    installReader();
    const reader = $("#v8Reader");
    reader.dataset.slug = story.slug || "";
    $("#v8ReaderCategory").textContent = isUrgent(story) ? "Urgente" : story.category || "Notícia";
    $("#v8ReaderTitle").textContent = story.title || "Matéria do Catálogo CZS";
    $("#v8ReaderSubtitle").textContent = "";
    $("#v8ReaderSubtitle").hidden = true;
    $("#v8ReaderMeta").innerHTML = `
      <span>${esc(sourceName(story))}</span>
      <span>${esc(storyDate(story))}</span>
      <span>${readMin(story)} min de leitura</span>`;
    const reportButton = $("#v8ReaderReport");
    if (reportButton) {
      const sent = isReviewSent(story.slug || "");
      reportButton.textContent = sent ? "Enviado" : "Enviar para revisão";
      reportButton.classList.toggle("is-review-sent", sent);
      reportButton.setAttribute("aria-pressed", sent ? "true" : "false");
    }
    const media = $("#v8ReaderMedia");
    if (media) media.innerHTML = storyVisualMarkup(story, "eager");
    $("#v8ReaderSource").href = story.sourceUrl || LIVE;
    $("#v8ReaderArticle").innerHTML = renderReaderArticle(story);
    if ((!Array.isArray(story.body) || story.body.length < 2) && story.slug && /^https?:/i.test(location.protocol)) {
      const targetSlug = story.slug;
      fetch(`/api/articles/${encodeURIComponent(targetSlug)}/dossier`)
        .then((res) => (res.ok ? res.json() : null))
        .then((payload) => {
          const readerNode = $("#v8Reader");
          if (!payload?.ok || !readerNode || readerNode.dataset.slug !== targetSlug) return;
          const fetchedBody =
            (Array.isArray(payload.article?.body) && payload.article.body.length >= 2 && payload.article.body) ||
            (Array.isArray(payload.dossier?.development) && payload.dossier.development.length >= 2 && payload.dossier.development) ||
            (Array.isArray(payload.dossier?.body) && payload.dossier.body.length >= 2 && payload.dossier.body);
          if (fetchedBody) {
            story.body = fetchedBody;
            const artEl = $("#v8ReaderArticle");
            if (artEl) artEl.innerHTML = renderReaderArticle(story);
          }
        })
        .catch(() => {});
    }
    $("#v8ReaderBlocks").innerHTML = [
      ["O fato", story.title || "Matéria selecionada"],
      ["Impacto local", localImpact(story)],
      ["O que acompanhar", "Novas atualizações, confirmação de fonte, efeitos no bairro e próximos prazos."],
      ["Fonte", `${sourceName(story)}. Link original preservado.`],
    ].map(([title, text]) => `<div class="v8-editorial-card"><b>${esc(title)}</b><p>${esc(text)}</p></div>`).join("");
    const related = allStories
      .filter((item) => item.slug !== story.slug && (item.categoryKey === story.categoryKey || item.category === story.category))
      .slice(0, 2);
    $("#v8ReaderRelated").innerHTML = related.map((item) => `
      <a class="v8-related-card" href="${esc(v8Url(item))}" data-v8-slug="${esc(item.slug)}">
        <b>${esc(item.title)}</b>
        <p>${esc(item.category || "Notícia")} • ${esc(storyDate(item))}</p>
      </a>`).join("");
    $("#v8ReaderShare").onclick = () => shareStory(story);
    $("#v8ReaderReport").onclick = () => queueCheffeAction(story, "review");
    reader.classList.remove("is-closing");
    pageTurn("open", () => {
      document.body.classList.add("v8-reader-open");
      reader.classList.add("is-open");
      reader.scrollTop = 0;
    });
    if (push) history.pushState({ v8Reader: true, slug: story.slug }, "", v8Url(story));
  }

  function closeReader() {
    const reader = $("#v8Reader");
    if (reader?.classList.contains("is-open")) {
      reader.classList.add("is-closing");
      pageTurn("back", () => {
        reader.classList.remove("is-open", "is-closing");
        document.body.classList.remove("v8-reader-open");
      });
    } else {
      document.body.classList.remove("v8-reader-open");
    }
    if (location.hash.startsWith("#noticia=")) history.pushState({}, "", location.pathname + location.search);
  }

  function shareStory(story) {
    const url = v8Url(story);
    openSharePanel(story, url);
  }

  function openSharePanel(story, url = v8Url(story)) {
    const title = story?.title || "Notícia do Catálogo CZS";
    const text = `${title} - ${url}`;
    navigator.clipboard?.writeText(text);
    $("#v8SharePanel")?.remove();
    const panel = document.createElement("aside");
    panel.id = "v8SharePanel";
    panel.className = "v8-share-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Compartilhar notícia");
    panel.innerHTML = `
      <button class="v8-share-close" type="button" aria-label="Fechar compartilhamento">×</button>
      <b>Compartilhar notícia</b>
      <p>${esc(title)}</p>
      <div class="v8-share-actions">
        <a class="wa" href="https://wa.me/?text=${encodeURIComponent(text)}" target="_blank" rel="noopener">WhatsApp</a>
        <a class="ig" href="${SOCIAL_INSTAGRAM}" target="_blank" rel="noopener" data-v8-share-instagram>Instagram</a>
        <button type="button" data-v8-share-copy>Copiar link</button>
      </div>`;
    document.body.appendChild(panel);
    const close = () => panel.remove();
    panel.querySelector(".v8-share-close")?.addEventListener("click", close);
    panel.querySelector("[data-v8-share-copy]")?.addEventListener("click", () => {
      navigator.clipboard?.writeText(text);
      toast("Chamada copiada.");
    });
    panel.querySelector("[data-v8-share-instagram]")?.addEventListener("click", () => {
      navigator.clipboard?.writeText(text);
      toast("Chamada copiada para colar no Instagram.");
    });
    setTimeout(() => panel.classList.add("is-on"), 30);
    setTimeout(() => {
      if (document.body.contains(panel)) panel.remove();
    }, 16000);
  }

  function remapLegacyLinks(root = document) {
    const routes = [
      [/\/arquivo\.html/i, "#arquivoArtigoSystem"],
      [/\/catalogo-servicos\.html/i, "#servicos"],
      [/\/galeria\.html/i, "#galeriaFotos"],
      [/\/divulgue\.html/i, "#monetizacao"],
    ];

    $$("a[href]", root).forEach((anchor) => {
      const href = anchor.getAttribute("href") || "";
      const slug = slugFromHref(href);
      if (slug) {
        anchor.dataset.v8Slug = slug;
        anchor.href = v8Url({ slug });
        return;
      }
      if (/\/privacidade\.html/i.test(href)) {
        anchor.dataset.v8Remapped = "true";
        anchor.href = "/legal.html#privacidade";
        return;
      }
      if (/\/termos\.html/i.test(href)) {
        anchor.dataset.v8Remapped = "true";
        anchor.href = "/legal.html#termos";
        return;
      }
      const routeTarget = href.includes(LIVE) ? href : new URL(href, location.href).pathname;
      const matched = routes.find(([pattern]) => pattern.test(routeTarget));
      if (matched) {
        anchor.dataset.v8Remapped = "true";
        anchor.href = matched[1];
      }
    });
  }

  function installClickRouter() {
    document.addEventListener("click", (event) => {
      const heroCheffe = event.target.closest("[data-v8-cheffe]");
      if (heroCheffe) {
        const story = bySlug.get(heroCheffe.dataset.v8Cheffe || "");
        if (story) {
          event.preventDefault();
          event.stopImmediatePropagation();
          queueCheffeAction(story, "review");
          return;
        }
      }

      if (event.target.closest("[data-v8-hero-next], [data-v8-hero-prev], [data-v8-dot], [data-v8-read]")) {
        return;
      }

      const review = event.target.closest("[data-v8-review]");
      if (review) {
        const story = bySlug.get(review.dataset.v8Review || "") || storyFromElement(review);
        if (story) {
          event.preventDefault();
          event.stopImmediatePropagation();
          queueCheffeAction(story, "review");
          return;
        }
      }

      const videoJump = event.target.closest("[data-v8-video-jump]");
      if (videoJump) {
        event.preventDefault();
        event.stopImmediatePropagation();
        const videoId = videoJump.dataset.v8VideoJump || "";
        document.querySelector("#videos")?.scrollIntoView({ behavior: "smooth", block: "start" });
        const target = videoId ? document.querySelector(`[data-v8-video="${cssEscape(videoId)}"]`) : null;
        setTimeout(() => target?.click(), 420);
        return;
      }

      const videoShare = event.target.closest("[data-v8-video-share]");
      if (videoShare) {
        event.preventDefault();
        event.stopImmediatePropagation();
        const url = `${location.origin}${location.pathname}#videos`;
        const text = "TV CZS: vídeos reunidos do Vale do Juruá.";
        if (navigator.share) navigator.share({ title: "TV CZS", text, url }).catch(() => {});
        else navigator.clipboard?.writeText(url).then(() => toast("Link da TV CZS copiado"));
        return;
      }

      const videoReport = event.target.closest("[data-v8-video-report]");
      if (videoReport) {
        event.preventDefault();
        event.stopImmediatePropagation();
        queueCheffeAction({
          title: "Revisar card de vídeo do feed",
          sourceName: "TV CZS",
          category: "Vídeo",
          slug: "",
        }, "review");
        toast("Vídeo enviado para revisão");
        return;
      }

      const slugTarget = event.target.closest("[data-v8-slug]");
      if (slugTarget) {
        const story = bySlug.get(slugTarget.dataset.v8Slug);
        if (story) {
          event.preventDefault();
          openReader(story);
          return;
        }
      }

      const anchor = event.target.closest("a[href]");
      const slug = anchor ? slugFromHref(anchor.getAttribute("href") || anchor.href) : "";
      if (slug && bySlug.has(slug)) {
        event.preventDefault();
        openReader(slug);
        return;
      }

      const share = event.target.closest(".shareBtn");
      if (share) {
        const card = share.closest(".news-card");
        const cardSlug = share.dataset.v8Share
          || share.closest("[data-v8-slug]")?.dataset.v8Slug
          || (card ? slugFromHref(card.querySelector("a[href]")?.href || "") : "");
        if (cardSlug && bySlug.has(cardSlug)) {
          event.preventDefault();
          event.stopImmediatePropagation();
          shareStory(bySlug.get(cardSlug));
        }
      }

      const report = event.target.closest(".reportBtn");
      if (report) {
        const card = report.closest(".news-card");
        const cardSlug = card ? slugFromHref(card.querySelector("a[href]")?.href || "") : "";
        if (cardSlug && bySlug.has(cardSlug)) {
          event.preventDefault();
          event.stopImmediatePropagation();
          queueCheffeAction(bySlug.get(cardSlug), "review");
        }
      }
    }, true);
  }

  function installGlobalReviewButtons(root = document) {
    const cardSelectors = [
      ".v8-opportunity-card",
      ".v8-related-card",
    ];
    cardSelectors.forEach((selector) => {
      $$(selector, root).forEach((card) => {
        if (card.dataset.v8ReviewReady === "1") return;
        if (card.closest(".v8-continuous-scroll")) return;
        const actions = card.querySelector(".actions");
        if (!actions) return;
        const story = storyFromElement(card);
        if (!story?.slug) return;
        card.dataset.v8ReviewReady = "1";
        const button = document.createElement("button");
        button.type = "button";
        button.className = `small-btn ghost v8-review-mini ${isReviewSent(story.slug) ? "is-review-sent" : ""}`;
        button.dataset.v8Review = story.slug;
        button.textContent = isReviewSent(story.slug) ? "Enviado" : "Revisão";
        button.setAttribute("aria-label", `Enviar ${story.title || "matéria"} para revisão`);
        actions.appendChild(button);
      });
    });
  }

  function renderHero() {
    const lead = $("#leadStory");
    const rail = $("#heroSide");
    if (!lead || !rail || !heroStories.length) return;
    let index = 0;
    let paused = false;
    let touchStart = 0;

    lead.classList.add("v8-live-hero");
    rail.classList.add("v8-hero-rail");
    rail.innerHTML = heroStories.slice(1, 6).map((story, i) => railCard(story, i + 1)).join("");
    renderSponsorSideRail();

    const paint = (nextIndex) => {
      index = (nextIndex + heroStories.length) % heroStories.length;
      const story = heroStories[index];
      const hasHeroMedia = Boolean(storyVideoUrl(story) || imgFor(story));
      const mediaFit = czsHeroMediaFit(story);
      lead.dataset.v8Slug = story.slug || "";
      lead.dataset.czsMediaFit = mediaFit;
      lead.classList.toggle("v8-live-hero-text-only", !hasHeroMedia);
      lead.innerHTML = `
        <div class="v8-hero-copy">
          <div class="v8-hero-edition"><span>Capa ao vivo</span><span>${index + 1}/${heroStories.length}</span></div>
          <span class="badge ${isUrgent(story) ? "urgent" : ""}">${esc(isUrgent(story) ? "Urgente" : story.category || "Notícia")}</span>
          <h1>${esc(story.title)}</h1>
          <p>${esc(story.subtitle || story.summary || "Acompanhe a atualização principal do CZS.")}</p>
          <div class="v8-impact-line"><b>Impacto para o leitor</b><p>${esc(localImpact(story))}</p></div>
          <div class="meta"><span>${esc(sourceName(story))}</span><span>${esc(storyDate(story))}</span><span>${readMin(story)} min</span></div>
          <div class="v8-hero-tools" aria-label="Ações rápidas da manchete">
            <span>${iconSvg("news")} manchete</span>
            <span>${iconSvg("pulse")} atualização</span>
            <span>${iconSvg("cheffe")} revisão</span>
          </div>
          <div class="v8-hero-controls">
            <button class="v8-icon-btn" type="button" data-v8-hero-prev aria-label="Notícia anterior">
              <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true"><path d="M15 18 9 12l6-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
            <button class="btn ghost shareBtn" type="button" data-v8-share="${esc(story.slug)}">Compartilhar</button>
            <button class="btn" type="button" data-v8-read="${esc(story.slug)}">Ler</button>
            <button class="btn ghost ${isReviewSent(story.slug) ? "is-review-sent" : ""}" type="button" data-v8-cheffe="${esc(story.slug)}">${isReviewSent(story.slug) ? "Enviado" : "Informar erro"}</button>
            <button class="v8-icon-btn" type="button" data-v8-hero-next aria-label="Próxima notícia">
              <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true"><path d="m9 18 6-6-6-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
            <div class="v8-hero-dots">${heroStories.slice(0, 5).map((_, i) => `<button class="v8-hero-dot ${i === Math.min(index, 4) ? "is-active" : ""}" type="button" data-v8-dot="${i}" aria-label="Abrir destaque ${i + 1}"></button>`).join("")}</div>
          </div>
        </div>
        ${hasHeroMedia ? `<div class="v8-hero-media">
          <div class="v8-hero-media-frame czs-media-${esc(mediaFit)}">${storyVisualMarkup(story, "eager")}</div>
        </div>` : ""}`;
      $$(".v8-rail-story", rail).forEach((node) => node.classList.toggle("is-active", node.dataset.v8Slug === story.slug));
    };

    const next = () => paint(index + 1);
    const prev = () => paint(index - 1);
    paint(0);
    window.addEventListener('czs-newsroom-articles', (event) => {
      const articles = Array.isArray(event.detail) ? event.detail : [];
      const converted = articles.map((article) => ({
        newsroomId: String(article.id), slug: 'redacao-' + article.id,
        title: article.title, summary: String(article.content || '').replace(/\s+/g, ' ').trim().slice(0, 180),
        category: article.category || 'Notícias', sourceName: 'Redação CZS',
        publishedAt: article.published || article.created,
        imageUrl: article.hasMedia && String(article.mediaType || '').startsWith('image/') ? '/api/editores/midia/' + encodeURIComponent(article.id) : '',
        newsroomLevel: Number(article.level || 0)
      }));
      converted.forEach((story) => { if (!bySlug.has(story.slug)) { bySlug.set(story.slug, story); allStories.unshift(story); } });
      const headlines = converted.filter((story) => story.newsroomLevel >= 2 && hasTrustedStoryMedia(story) && isFreshEditorialStory(story, 7));
      const highlights = converted.filter((story) => story.newsroomLevel === 1 && hasTrustedStoryMedia(story) && isFreshEditorialStory(story, 7));
      const featured = [...headlines, ...highlights];
      if (featured.length) {
        if (headlines.length) heroStories.unshift(...headlines, ...highlights);
        else heroStories.splice(1, 0, ...highlights);
        rail.innerHTML = heroStories.slice(1, 6).map((story, i) => railCard(story, i + 1)).join('');
        renderSponsorSideRail();
        paint(0);
      }
      const ordinary = converted.filter((story) => story.newsroomLevel === 0);
      const grid = document.querySelector('#feedGrid');
      if (grid && ordinary.length) grid.insertAdjacentHTML('afterbegin', ordinary.map((story, i) => renderContinuousStoryCard(story, i)).join(''));
    }, { once: true });
    lead.addEventListener("click", (event) => {
      if (event.target.closest("[data-v8-hero-next]")) next();
      if (event.target.closest("[data-v8-hero-prev]")) prev();
      const dot = event.target.closest("[data-v8-dot]");
      if (dot) paint(Number(dot.dataset.v8Dot || 0));
      const read = event.target.closest("[data-v8-read]");
      if (read) {
        event.preventDefault();
        event.stopPropagation();
        openReader(read.dataset.v8Read);
        return;
      }
      const cheffe = event.target.closest("[data-v8-cheffe]");
      if (cheffe) {
        event.preventDefault();
        event.stopPropagation();
        queueCheffeAction(bySlug.get(cheffe.dataset.v8Cheffe), "review");
        return;
      }
    });
    rail.addEventListener("click", (event) => {
      const item = event.target.closest(".v8-rail-story");
      if (!item) return;
      event.preventDefault();
      const idx = heroStories.findIndex((story) => story.slug === item.dataset.v8Slug);
      if (idx >= 0) paint(idx);
    });
    lead.addEventListener("pointerenter", () => { paused = true; });
    lead.addEventListener("pointerleave", () => { paused = false; });
    lead.addEventListener("touchstart", (event) => { touchStart = event.touches[0].clientX; }, { passive: true });
    lead.addEventListener("touchend", (event) => {
      const delta = event.changedTouches[0].clientX - touchStart;
      if (Math.abs(delta) > 44) delta < 0 ? next() : prev();
    }, { passive: true });
    clearInterval(window.__v8HeroTimer);
    window.__v8HeroTimer = setInterval(() => {
      if (!paused) next();
    }, 6500);
  }

  function renderNorteNativeAfterHero() {
    $("#v8NorteAfterHero")?.remove();
  }

  function renderSponsorSideRail() {
    const rail = $("#heroSide");
    if (!rail || $("#v8SponsorSideRail", rail)) return;
    const ad = NORTE_SPONSOR_ADS.find((item) =>
      item?.placements?.includes("side") && /^(rail|compact)$/i.test(String(item.format || ""))
    );
    if (!ad) return;
    rail.insertAdjacentHTML("beforeend", `
      <a class="v8-sponsor-side-card" id="v8SponsorSideRail" href="${NORTE_SPONSOR_HREF}" target="_blank" rel="noopener" aria-label="Contratar Norte Ultra Fibra pelo WhatsApp" data-v8-ad-id="${esc(ad.id)}" data-v8-ad-format="${esc(ad.format)}">
        <span>Patrocinador</span>
        <figure>${sponsorImageMarkup(ad)}</figure>
      </a>`);
  }

  function railMediaMarkup(story) {
    const videoSrc = storyVideoUrl(story);
    if (!videoSrc) {
      const imageSrc = imgFor(story);
      if (!imageSrc) return "";
      return `<img src="${esc(imageSrc)}" alt="${esc(story.title)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" fetchpriority="low" onerror="this.closest('.v8-rail-story')?.classList.add('v8-rail-story-text-only'); this.remove();">`;
    }
    const poster = videoPosterFor(story, videoSrc);
    return poster ? `<img src="${esc(poster)}" alt="${esc(story.title)}" loading="lazy" decoding="async" fetchpriority="low" data-v8-video-poster-src="${esc(videoSrc)}" data-v8-video-fallback="${esc(imgFor(story))}">` : `<video muted playsinline preload="metadata" aria-label="${esc(story.title)}"><source src="${esc(videoSrc)}" type="${esc(videoTypeFor(videoSrc))}"></video>`;
  }

  function railCard(story) {
    const media = railMediaMarkup(story);
    const mediaFit = czsHeroMediaFit(story);
    return `
      <a class="v8-rail-story czs-media-${esc(mediaFit)} ${media ? "" : "v8-rail-story-text-only"}" href="${esc(v8Url(story))}" data-v8-slug="${esc(story.slug)}" data-czs-media-fit="${esc(mediaFit)}">
        ${media}
        <span><b>${esc(story.title)}</b><small>${esc(story.category || "Notícia")} • ${esc(storyDate(story))}</small></span>
      </a>`;
  }

  function reviewedStories() {
    const value = safeRead(REVIEWED_STORIES_KEY, {});
    return value && typeof value === "object" && !Array.isArray(value) ? value : {};
  }

  function isReviewSent(slug = "") {
    return Boolean(slug && reviewedStories()[slug]);
  }

  function markReviewSent(slug = "", action = {}) {
    if (!slug) return;
    const next = {
      ...reviewedStories(),
      [slug]: {
        at: new Date().toISOString(),
        actionId: action.id || "",
        title: action.title || "",
      },
    };
    safeWrite(REVIEWED_STORIES_KEY, next);
    $$(`[data-v8-cheffe="${cssEscape(slug)}"], [data-v8-review="${cssEscape(slug)}"]`).forEach((button) => {
      button.classList.add("is-review-sent");
      button.textContent = "Enviado";
      button.setAttribute("aria-pressed", "true");
    });
    const reader = $("#v8Reader");
    const readerButton = $("#v8ReaderReport");
    if (reader?.dataset.slug === slug && readerButton) {
      readerButton.classList.add("is-review-sent");
      readerButton.textContent = "Enviado";
      readerButton.setAttribute("aria-pressed", "true");
    }
  }

  function patchStoredCheffeAction(actionId, patch = {}) {
    const list = safeRead(CHEFFE_ACTIONS_KEY, []);
    const next = list.map((item) => item.id === actionId ? { ...item, ...patch } : item);
    safeWrite(CHEFFE_ACTIONS_KEY, next);
    renderCheffeCommand();
  }

  async function loadCheffeBackendState() {
    try {
      const result = await apiFetchJson(API.cheffe);
      const payload = result.payload || {};
      if (!result.ok) throw new Error(payload.error || `HTTP ${result.status}`);
      cheffeBackendState = {
        status: "online",
        label: payload.active ? "Backend Cheffe ativo" : "Backend Cheffe conectado",
        detail: payload.lastInstruction || `${payload.sessions || 0} sessões registradas`,
      };
    } catch (error) {
      cheffeBackendState = {
        status: "local",
        label: "Fila local",
        detail: error?.message || "sem resposta do servidor",
      };
    }
    renderCheffeCommand();
  }

  async function syncCheffeAction(action, story = {}) {
    const typeMap = {
      review: ["revisao", "Revisão editorial"],
      triage: ["triagem", "Triagem editorial"],
      correction: ["erro", "Correção"],
      photo: ["foto", "Foto"],
      source: ["fonte", "Fonte"],
    };
    const mapped = typeMap[action.type];
    if (!mapped) return;
    try {
      const result = await apiPostJson(API.editorialCorrections, {
        type: mapped[0],
        typeLabel: mapped[1],
        title: story?.title || action.title,
        slug: story?.slug || action.slug || "",
        sourceUrl: story?.sourceUrl || "",
        imageUrl: story?.imageUrl || story?.feedImageUrl || story?.sourceImageUrl || "",
        articleUrl: action.slug ? `noticia.html?slug=${action.slug}` : location.href,
        note: action.status,
        priority: action.type === "correction" ? "media" : "alta",
      });
      const payload = result.payload || {};
      if (!result.ok || !payload.ok) throw new Error(payload.error || `HTTP ${result.status}`);
      patchStoredCheffeAction(action.id, {
        remoteStatus: "synced",
        remoteLabel: "backend registrado",
        remoteId: payload.correction?.id || "",
      });
      toast("Cheffe registrada no backend");
    } catch (error) {
      patchStoredCheffeAction(action.id, {
        remoteStatus: "local",
        remoteLabel: "fila local",
        remoteError: error?.message || "",
      });
    }
  }

  function queueCheffeAction(story, type) {
    if (!story) story = heroStories[0] || allStories[0];
    const labels = {
      triage: "Triagem editorial aberta",
      review: "Enviado para revisão",
      photo: "Foto enviada para revisão",
      correction: "Correção registrada",
      social: "Captação social preparada",
      source: "Fonte marcada para checagem",
      service: "Serviço marcado para organização",
      commercial: "Comercial marcado para atendimento",
      community: "Pauta comunitária aberta",
      newsletter: "Lead do resumo registrado",
      pubpaid: "PubPaid conectado à fila",
      archive: "Arquivo marcado para filtragem",
    };
    const action = {
      id: `${Date.now()}-${Math.random().toString(16).slice(2, 8)}`,
      at: new Date().toISOString(),
      type,
      title: story?.title || "Matéria selecionada",
      source: sourceName(story),
      slug: story?.slug || "",
      office: type,
      status: labels[type] || "Ação registrada",
      remoteStatus: ["review", "triage", "correction", "photo", "source"].includes(type) ? "pending" : "local",
      remoteLabel: ["review", "triage", "correction", "photo", "source"].includes(type) ? "enviando ao backend" : "fila local",
    };
    const list = safeRead(CHEFFE_ACTIONS_KEY, []);
    list.unshift(action);
    safeWrite(CHEFFE_ACTIONS_KEY, list.slice(0, 48));
    renderCheffeCommand();
    const section = $("#cheffeCallEditor");
    section?.classList.add("v8-highlight-pulse");
    setTimeout(() => section?.classList.remove("v8-highlight-pulse"), 1200);
    const status = $("#cheffeStatus");
    if (status) status.textContent = `${action.status}: ${action.title}`;
    toast(action.status);
    if (story?.slug && (type === "review" || type === "triage" || type === "correction")) {
      markReviewSent(story.slug, action);
    }
    syncCheffeAction(action, story);
  }

  function renderCheffeCommand() {
    // Cheffe Call e Escritorios removidos em 2026-11-09.
    return;
    /* eslint-disable no-unreachable */
    const section = $("#cheffeCallEditor");
    if (!section) return;
    section.classList.remove("v8-cheffe-command");
    section.classList.add("v8-reader-offices", "v8-autonomous-agents-gateway");
    section.innerHTML = `
      <div class="panel pad v8-offices-workspace v8-agent-gateway" id="czsAgentesRemovidos">
        <div class="v8-offices-placeholder" role="status">
          <div>
            <span>Cheffe Call</span>
            <h2>Escritórios dos agentes</h2>
            <p>Ambiente em reformulação.</p>
          </div>
          <b>Em breve</b>
        </div>
      </div>`;
    if (!section.dataset.v8CheffeBound) {
      section.addEventListener("click", onCheffeClick);
      section.addEventListener("submit", onCheffeSubmit);
      section.dataset.v8CheffeBound = "true";
    }
  }

  function getAutonomousAgentPreviews() {
    // Escritorios removidos em 2026-11-09.
    return [];
    /* eslint-disable no-unreachable */
    return [
      {
        id: "escritorio-raiane",
        title: "Escritório Raiane",
        label: "Atendimento",
        text: "guia o leitor para notícia, serviço, mapa do site e ajuda rápida.",
        img: "assets/aylla/rayl-v2-clean/rayl-v2-wave-full.png",
        bg: "/assets/cheffe-call-office-bg.jpg",
        href: "#assistantInline",
      },
      {
        id: "escritorio-nerd",
        title: "Escritório Nerd",
        label: "Cheffe Call",
        text: "mostra a sala dos agentes, tecnologia, revisão e organização do projeto.",
        img: "",
        bg: "/assets/cheffe-call-nerd-straight-seats-ai.png",
        href: "#infosGerais",
      },
      {
        id: "cheffe-call-auditorio",
        title: "Cheffe Call Auditório",
        label: "Variação",
        text: "variação ampla com 200 lugares para reuniões e operações coordenadas.",
        img: "",
        bg: "/assets/cheffe-call-200-seats-ai.png",
        href: "#infosGerais",
      },
      {
        id: "cheffe-call-reuniao",
        title: "Cheffe Call Reunião",
        label: "Variação",
        text: "sala visual para alinhar pauta, revisar informações e decidir próximos passos.",
        img: "",
        bg: "/assets/cheffe-call-meeting-theater-ai.png",
        href: "#infosGerais",
      },
      {
        id: "cheffe-call-palco-sul",
        title: "Cheffe Call Palco Sul",
        label: "Variação",
        text: "cenário de apresentação para missões, relatórios e acompanhamento dos agentes.",
        img: "",
        bg: "/assets/cheffe-call-south-stage-theater-ai.png",
        href: "#infosGerais",
      },
      {
        id: "escritorio-pubpaid",
        title: "Escritório PubPaid",
        label: "Jogos",
        text: "abre PubPaid, sinuca, lobby, torneios e área jovem.",
        img: "assets/pubpaid/sprite-candidates/hyperreal-main-options-v1/rafa_dealer_master_front_96x144_alpha.png",
        bg: "/assets/pubpaid/lobby/pubpaid-lobby-bg-v1.png",
        href: "pubpaid.html",
      },
      {
        id: "escritorio-comunidade",
        title: "Escritório Comunidade",
        label: "Bairros",
        text: "recebe pauta de bairro, fotos, relatos e pedidos verificáveis.",
        img: "assets/pubpaid/sprite-candidates/hyperreal-main-options-v1/caio_pix_master_front_96x144_alpha.png",
        bg: "/assets/home-cache/footer-cruzeiro-bg.jpg",
        href: "#comunidade",
      },
      {
        id: "escritorio-visual",
        title: "Escritório Visual",
        label: "Galeria",
        text: "leva para fotos premium, TV CZS e registros do Vale do Juruá.",
        img: "assets/aylla/rayl-v2-clean/rayl-v2-present-full.png",
        bg: "/assets/home-cache/rio-jurua-panorama.jpg",
        href: "#galeriaFotos",
      },
    ];
  }

  function agentGatewayCard(agent) {
    return `
      <article class="v8-agent-public-card is-coming-soon" id="${esc(agent.id)}" aria-disabled="true" style="--agent-bg:url('${esc(agent.bg)}')">
        <span class="v8-agent-label">${esc(agent.label || "Agente")}</span>
        <span class="v8-agent-coming">Em breve</span>
        ${agent.img ? `<span class="v8-agent-sprite"><img src="${esc(agent.img)}" alt="${esc(agent.title)}" loading="lazy" decoding="async" fetchpriority="low"></span>` : ""}
        <b>${esc(agent.title)}</b>
        <p>${esc(agent.text)}</p>
      </article>`;
  }

  function commandCard(story) {
    return `
      <article class="v8-command-card" data-v8-command-card="${esc(story.slug)}">
        ${storyImageMarkup(story)}
        <div>
          <span class="v8-task-status">${esc(isUrgent(story) ? "alta prioridade" : story.category || "notícia")}</span>
          <h3>${esc(story.title)}</h3>
          <p>${esc(localImpact(story))}</p>
          <div class="actions">
            <button class="small-btn" data-v8-command="triage">Priorizar</button>
            <button class="small-btn" data-v8-command="photo">Revisar foto</button>
            <button class="small-btn" data-v8-command="source">Checar fonte</button>
            <button class="small-btn" data-v8-command="social">Gerar chamada</button>
            <button class="small-btn" data-v8-open="${esc(story.slug)}">Ler</button>
          </div>
        </div>
      </article>`;
  }

  function getOfficeDefinitions() {
    const weakPhotos = allStories.filter((story) => weakImage(story.imageUrl || story.feedImageUrl || story.sourceImageUrl)).length;
    const urgent = allStories.filter(isUrgent).length;
    const opportunities = opportunityStories.length;
    const sourceCount = new Set(allStories.map(sourceName)).size;
    return [
      { id: "redacao", title: "Redação", text: "prioridade, impacto local e manchete", metric: `${urgent} urgentes`, action: "Priorizar", href: "#feed", type: "triage", prompt: "Priorize a capa do CZS com foco no Vale do Juruá e diga o que deve subir primeiro." },
      { id: "checagem", title: "Checagem", text: "fonte, data, contexto e risco", metric: `${sourceCount} fontes`, action: "Checar", href: "#arquivoArtigoSystem", type: "source", prompt: "Revise riscos de fonte, data e contexto. Diga o que precisa de confirmação antes de publicar." },
      { id: "foto", title: "Imagens", text: "foto real, vídeo com frame e corte limpo", metric: `${weakPhotos} revisar`, action: "Revisar", href: "#galeriaFotos", type: "photo", prompt: "Analise a fila de imagens, vídeos e galeria. Sugira cortes seguros e quais fotos precisam trocar." },
      { id: "servico", title: "Serviços", text: "telefone, agenda, mapa e utilidade", metric: "guia local", action: "Organizar", href: "#servicos", type: "service", prompt: "Organize serviços úteis do dia para Cruzeiro do Sul: saúde, clima, energia, agenda e prazos." },
      { id: "comercial", title: "Comercial", text: "anúncio, formatos e atendimento", metric: "ads", action: "Abrir", href: "#monetizacao", type: "commercial", prompt: "Monte uma leitura comercial simples: formatos que vendem hoje e próximos contatos." },
      { id: "comunidade", title: "Comunidade", text: "pauta de bairro e colaboração", metric: "pautas", action: "Receber", href: "#comunidade", type: "community", prompt: "Transforme relatos de bairro em fila de pauta verificável, com cuidado para não publicar acusação sem checagem." },
      { id: "pesquisa", title: "Pesquisa e dados", text: "política, opinião e resultados", metric: "ativo", action: "Ver dados", href: "#pubpaidAtalhos", type: "archive", prompt: "Organize pesquisa eleitoral, resultados e dados de opinião sem misturar com entretenimento." },
      { id: "arquivo", title: "Arquivo", text: "mês, semana, dia, fonte e busca", metric: `${DATA.archiveTotal || allStories.length} notícias`, action: "Filtrar", href: "#arquivoArtigoSystem", type: "archive", prompt: "Diga como usar o arquivo para encontrar histórico por fonte, mês e assunto sem confundir o leitor." },
    ];
  }

  function officeCard(def) {
    let active = "";
    try {
      active = localStorage.getItem(`czs-v8-office-${def.id}`) ? " is-active" : "";
    } catch (_) {
      active = "";
    }
    return `
      <article class="v8-office-card${active}" data-office="${esc(def.id)}">
        <span class="v8-task-status">${esc(active ? "ativo" : def.metric)}</span>
        <h3>${esc(def.title)}</h3>
        <p>${esc(def.text)}</p>
        <small>${esc(def.prompt)}</small>
        <div class="actions">
          <button class="small-btn" data-v8-office-run="${esc(def.id)}">${esc(def.action)}</button>
          <button class="small-btn ghost" data-v8-office-ask="${esc(def.id)}">IA local</button>
          <a class="small-btn ghost" href="${esc(def.href)}">Abrir</a>
        </div>
      </article>`;
  }

  function setOfficeAiPrompt(def) {
    if (!def) return;
    const select = $("#v8OfficeSelect");
    const input = $("#v8OfficePrompt");
    if (select) select.value = def.id;
    if (input) input.value = def.prompt || "";
  }

  async function askOfficeAI(officeId, message) {
    const answer = $("#v8OfficeAiAnswer");
    const def = getOfficeDefinitions().find((item) => item.id === officeId) || getOfficeDefinitions()[0];
    if (!def || !message) return;
    if (answer) answer.textContent = `Consultando IA local para ${def.title}...`;
    try {
      const result = await apiPostJson(API.officeAI, {
        officeKey: def.id,
        officeLabel: def.title,
        message,
        context: {
          totalStories: allStories.length,
          archiveTotal: DATA.archiveTotal || allStories.length,
          urgentCount: allStories.filter(isUrgent).length,
          sourceCount: new Set(allStories.map(sourceName)).size,
        },
      }, { timeout: 28000 });
      const payload = result.payload || {};
      if (!result.ok || !payload.ok) throw new Error(payload.error || `HTTP ${result.status}`);
      if (answer) answer.innerHTML = `<b>${esc(payload.ai?.status === "online" ? "IA local respondeu em português" : "Fallback local")}</b><span>${esc(cleanPublicAiText(payload.answer, "Fluxo seguro: registre na Cheffe Call, confirme fonte e execute só depois da revisão."))}</span>`;
      return payload;
    } catch (error) {
      if (answer) answer.innerHTML = `<b>IA local offline</b><span>${esc(error?.message || "Resposta local indisponível.")}</span>`;
      return null;
    }
  }

  async function askCheffeAI(message) {
    const answer = $("#v8CheffeAiAnswer");
    if (!message) return;
    if (answer) answer.textContent = "Consultando a RAIane...";
    try {
      const result = await apiPostJson(API.cheffePublicAI, {
        message,
        sourcePage: location.pathname + location.search,
      }, { timeout: 28000 });
      const payload = result.payload || {};
      if (!result.ok || !payload.ok) throw new Error(payload.error || `HTTP ${result.status}`);
      if (answer) answer.innerHTML = `<b>${esc(payload.ai?.status === "online" ? "RAIane respondeu em português" : "Resposta editorial disponível")}</b><span>${esc(cleanPublicAiText(payload.answer, "Posso ajudar a encontrar notícias, vídeos, serviços e contatos do CZS."))}</span>`;
      return payload;
    } catch (error) {
      if (answer) answer.innerHTML = `<b>IA local offline</b><span>${esc(error?.message || "Resposta local indisponível.")}</span>`;
      return null;
    }
  }

  function onCheffeSubmit(event) {
    const officeForm = event.target.closest("[data-v8-office-ai-form]");
    if (officeForm) {
      event.preventDefault();
      const data = new FormData(officeForm);
      askOfficeAI(String(data.get("office") || "redacao"), String(data.get("message") || "").trim());
      return;
    }
    const cheffeForm = event.target.closest("[data-v8-cheffe-ai-form]");
    if (cheffeForm) {
      event.preventDefault();
      const data = new FormData(cheffeForm);
      askCheffeAI(String(data.get("message") || "").trim());
    }
  }

  function onCheffeClick(event) {
    const exportQueue = event.target.closest("[data-v8-cheffe-export]");
    if (exportQueue) {
      const stored = safeRead(CHEFFE_ACTIONS_KEY, []);
      const text = stored.length
        ? stored.map((item, index) => `${index + 1}. ${item.status} | ${item.title} | ${item.source || item.type || "CZS"} | ${compactDateTime(item.at)}`).join("\n")
        : "Registro público sem itens.";
      navigator.clipboard?.writeText(text);
      const status = $("#cheffeStatus");
      if (status) status.textContent = `${stored.length} item(ns) copiados para a área de transferência.`;
      toast("Fila copiada");
      return;
    }
    const clearQueue = event.target.closest("[data-v8-cheffe-clear]");
    if (clearQueue) {
      safeWrite(CHEFFE_ACTIONS_KEY, []);
      renderCheffeCommand();
      toast("Fila limpa");
      return;
    }
    const copyItem = event.target.closest("[data-v8-cheffe-copy]");
    if (copyItem) {
      const item = safeRead(CHEFFE_ACTIONS_KEY, []).find((entry) => entry.id === copyItem.dataset.v8CheffeCopy);
      if (item) {
        navigator.clipboard?.writeText(`${item.status}: ${item.title} (${item.source || item.type || "CZS"})`);
        toast("Item copiado");
      }
      return;
    }
    const doneItem = event.target.closest("[data-v8-cheffe-done]");
    if (doneItem) {
      const next = safeRead(CHEFFE_ACTIONS_KEY, []).filter((entry) => entry.id !== doneItem.dataset.v8CheffeDone);
      safeWrite(CHEFFE_ACTIONS_KEY, next);
      renderCheffeCommand();
      toast("Item concluído");
      return;
    }
    const command = event.target.closest("[data-v8-command]");
    if (command) {
      const card = command.closest("[data-v8-command-card]");
      queueCheffeAction(bySlug.get(card?.dataset.v8CommandCard || ""), command.dataset.v8Command);
      return;
    }
    const open = event.target.closest("[data-v8-open]");
    if (open) {
      openReader(open.dataset.v8Open);
      return;
    }
    const office = event.target.closest("[data-v8-office-run]");
    if (office) {
      const def = getOfficeDefinitions().find((item) => item.id === office.dataset.v8OfficeRun);
      safeSetItem(`czs-v8-office-${office.dataset.v8OfficeRun}`, new Date().toISOString());
      queueCheffeAction(heroStories[0] || allStories[0], def?.type || "triage");
      renderCheffeCommand();
      setOfficeAiPrompt(def);
      $("#cheffeStatus").textContent = `${def?.title || "Escritório"} acionado e marcado na fila local.`;
      toast(`${def?.title || "Escritório"} acionado`);
      askOfficeAI(def?.id || "redacao", def?.prompt || "Organize este escritório.");
      if (def?.href) $(def.href)?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    const officeAsk = event.target.closest("[data-v8-office-ask]");
    if (officeAsk) {
      const def = getOfficeDefinitions().find((item) => item.id === officeAsk.dataset.v8OfficeAsk);
      setOfficeAiPrompt(def);
      askOfficeAI(def?.id || "redacao", def?.prompt || "Organize este escritório.");
    }
  }

  function renderSystemMap() {
    const target = $("#infosGerais");
    if (!target) return;
    target.classList.add("v8-system-map");
    target.innerHTML = `
      <div class="section-head">
        <div>
          <div class="section-kicker">Mapa do jornal</div>
          <h2>Tudo do jornal agora tem lugar</h2>
        </div>
      </div>
      <div class="v8-system-grid">
        ${systemCard("Notícias", "Feed vivo, hero interativo e leitor V8.", "#feed")}
        ${systemCard("Arquivo", "Histórico por assunto com leitura no mesmo padrão do V8.", "#arquivoArtigoSystem")}
        ${systemCard("Vagas", "Matérias de emprego, concurso e oportunidade com fonte publicada.", "#vagasCzs")}
        ${systemCard("Tempo agora", "Previsão, chuva, rio e alertas em uma seção própria.", "#tempo")}
        ${systemCard("Serviços para o leitor", "Telefones, prazos, agenda e orientação útil.", "#servicos")}
        ${systemCard("Comunidade", "Pauta de bairro e denúncia verificável.", "#comunidade")}
        ${systemCard("Fotos", "Galeria sem cortes agressivos.", "#galeriaFotos")}
        ${systemCard("Vídeos", "Notícias em vídeo, fonte e contexto visual.", "#videos")}
        ${systemCard("Comercial", "Anúncio e apoio local dentro do mesmo desenho.", "#monetizacao")}
      </div>`;
  }

  function renderOpportunityCategory() {
    $$('a[href="#empregos"]').forEach((link) => link.setAttribute("href", "#vagasCzs"));

    const serviceCard = $("#empregos");
    if (serviceCard) {
      serviceCard.setAttribute("href", "#vagasCzs");
      const title = serviceCard.querySelector("b");
      const text = serviceCard.querySelector("p");
      if (title) title.textContent = "Vagas publicadas";
      if (text) text.textContent = "Emprego, concurso, estágio e curso quando a fonte publicar.";
    }

    const visualOpportunityStories = opportunityStories;

    if (!visualOpportunityStories.length) {
      $$('a[href="#vagasCzs"]').forEach((link) => link.remove());
      $("#vagasCzs")?.remove();
      return;
    }

    let section = $("#vagasCzs");
    if (!section) {
      section = document.createElement("section");
      section.id = "vagasCzs";
      section.className = "section v8-opportunities";
      const anchor = $("#servicos") || $("#feed") || $("#infosGerais");
      anchor?.parentElement?.insertBefore(section, anchor);
    }
    section.innerHTML = `
      <div class="section-head">
        <div><div class="section-kicker">Vagas e oportunidades</div></div>
        <a class="small-btn" href="#feed">Ver todas</a>
      </div>
      <div class="v8-opportunity-grid">
        ${visualOpportunityStories.map((story) => `
          <article class="v8-opportunity-card">
            <a href="${esc(v8Url(story))}" data-v8-slug="${esc(story.slug || "")}">
              ${storyImageMarkup(story)}
              <span class="badge">${esc(opportunityLabel(story))}</span>
              <b>${esc(story.title)}</b>
              <small>${esc(sourceName(story))} • ${esc(storyDate(story))}</small>
            </a>
          </article>`).join("")}
      </div>`;

    const utilityRow = $(".utility-row");
    if (utilityRow && !$('a[href="#vagasCzs"]', utilityRow)) {
      const chip = document.createElement("a");
      chip.className = "chip";
      chip.href = "#vagasCzs";
      chip.innerHTML = `<span class="v8-chip-glyph">${iconSvg("bag")}</span><span>Vagas</span>`;
      utilityRow.appendChild(chip);
    }
  }

  function systemCard(title, text, href, variant = "") {
    return `<a class="v8-system-card ${esc(variant)}" href="${href}"><b>${esc(title)}</b><p>${esc(text)}</p></a>`;
  }

  function installCzsNavigationContract() {
    const aliasTarget = (id, target) => {
      if (document.getElementById(id)) return;
      const node = typeof target === "function" ? target() : $(target);
      if (!node) return;
      const alias = document.createElement("span");
      alias.id = id;
      alias.className = "v8-anchor-alias";
      alias.setAttribute("aria-hidden", "true");
      node.parentElement?.insertBefore(alias, node);
    };

    aliasTarget("vagasCzs", "#empregos");
    aliasTarget("concursosCzs", () => $$("#servicos .service-card").find((card) => /concursos/i.test(card.textContent)) || $("#servicos"));
    aliasTarget("catalogo-telefonico", () => $$("#servicos .service-card").find((card) => /catálogo telefônico/i.test(card.textContent)) || $("#servicos"));
    aliasTarget("participacao-comunitaria", "#comunidade");
    aliasTarget("social", "#comunidade");
    aliasTarget("checagemCzs", "#v8EditorialHelper");
    aliasTarget("correcaoEditorialCzs", "#v8EditorialHelper");

    $$("a[href='#empregos']").forEach((link) => { link.href = "#vagasCzs"; });
    $$("a[href='#agenda']").forEach((link) => { link.href = "#agenda"; });
    $$("a[href='#servicos']").forEach((link) => {
      if (/catálogo telefônico/i.test(link.textContent)) link.href = "#catalogo-telefonico";
      if (/concursos/i.test(link.textContent)) link.href = "#concursosCzs";
    });
    $$('a[href*="privacidade.html"]').forEach((link) => { link.href = "/legal.html#privacidade"; });
    $$('a[href*="termos.html"]').forEach((link) => { link.href = "/legal.html#termos"; });

    ["footerJumpTop", "footerJumpInline", "footerJumpBtn", "footerJumpFeed", "czsFooterGateButton"].forEach((id) => {
      const control = document.getElementById(id);
      if (control) control.remove();
    });
    document.querySelector(".v8-footer-cheffe-dock")?.remove();
  }

  function renderTempoAgoraSection() {
    const oldSideCard = $("#tempo");
    if (oldSideCard && oldSideCard.closest("#latestThreeColumns")) {
      oldSideCard.id = "tempoResumo";
      oldSideCard.querySelector("strong")?.setAttribute("aria-label", "Resumo de tempo");
    }

    let section = $("#tempo");
    if (!section) {
      section = document.createElement("section");
      section.id = "tempo";
      section.className = "section v8-tempo-agora";
      const anchor = $("#servicos") || $("#infosGerais") || $("#feed");
      if (anchor?.parentElement) {
        anchor.parentElement.insertBefore(section, anchor);
      } else {
        document.querySelector("main")?.appendChild(section);
      }
    }

    const weatherStories = allStories
      .filter((story) => /tempo|chuva|rio|juru[aá]|cheia|enchente|friagem|alerta|defesa civil|energia|tr[âa]nsito/i.test(
        [story?.title, story?.summary, story?.category, sourceName(story)].join(" ")
      ))
      .slice(0, 3);
    const forecastHref = "https://www.google.com/search?q=previs%C3%A3o+do+tempo+Cruzeiro+do+Sul+Acre+Rio+Juru%C3%A1";
    const riverHref = "https://www.google.com/search?q=Rio+Juru%C3%A1+n%C3%ADvel+Cruzeiro+do+Sul+Acre";
    const alertHref = "https://www.google.com/search?q=alertas+Defesa+Civil+Cruzeiro+do+Sul+Acre";

    section.innerHTML = `
      <div class="section-head">
        <div>
          <div class="section-kicker">Tempo agora</div>
          <h2>Previsão, Rio Juruá e alertas úteis</h2>
          <p>Área rápida para o leitor checar clima, chuva, nível do rio e avisos que mexem com a rotina em Cruzeiro do Sul.</p>
        </div>
        <a class="btn ghost" href="${forecastHref}" target="_blank" rel="noopener">Abrir previsão completa</a>
      </div>
      <div class="v8-tempo-grid">
        <a class="v8-tempo-card is-primary" href="${forecastHref}" target="_blank" rel="noopener">
          <span>Previsão</span>
          <b>Tempo em Cruzeiro do Sul</b>
          <p>Consulta externa atualizada para chuva, calor e próximos dias.</p>
        </a>
        <a class="v8-tempo-card" href="${riverHref}" target="_blank" rel="noopener">
          <span>Rio</span>
          <b>Rio Juruá</b>
          <p>Atalho para nível, cheia, vazante e boletins de acompanhamento.</p>
        </a>
        <a class="v8-tempo-card" href="${alertHref}" target="_blank" rel="noopener">
          <span>Alertas</span>
          <b>Defesa Civil e serviços</b>
          <p>Busca rápida por avisos de chuva, trânsito, energia e risco local.</p>
        </a>
      </div>
      <div class="v8-tempo-news" aria-label="Notícias relacionadas ao tempo">
        ${weatherStories.length ? weatherStories.map((story) => `
          <a href="${esc(v8Url(story))}" data-v8-slug="${esc(story.slug || "")}">
            <small>${esc(story.category || "Alerta")}</small>
            <b>${esc(story.title)}</b>
            <span>${esc(sourceName(story))} • ${esc(storyDate(story))}</span>
          </a>`).join("") : `
          <p>Quando houver notícia local sobre chuva, rio, energia ou alerta, ela entra aqui automaticamente.</p>`}
      </div>`;

    $$('a[href="#tempo"]').forEach((link) => {
      link.setAttribute("aria-label", `${link.textContent.trim() || "Tempo agora"}: abrir previsão e alertas`);
    });
  }

  function ensurePortalAnchorAliases() {
    const aliases = [
      { id: "social", target: "#comunidade" },
      { id: "checagemCzs", target: "#v8EditorialHelper" },
      { id: "correcaoEditorialCzs", target: "#v8EditorialHelper" },
    ];
    aliases.forEach(({ id, target }) => {
      if (document.getElementById(id)) return;
      const alias = document.createElement("span");
      alias.id = id;
      alias.className = "v8-anchor-alias";
      alias.setAttribute("aria-hidden", "true");
      const targetNode = $(target) || document.body;
      if (targetNode?.parentElement) {
        targetNode.parentElement.insertBefore(alias, targetNode);
      } else {
        document.body.appendChild(alias);
      }
    });
  }

  function videoContextStories() {
    const source = archiveSourceStories.length ? archiveSourceStories : allStories;
    return source
      .filter((story) => /v[ií]deo|youtube|tv|ao vivo|bastidor|futebol|show|cultura|esporte/i.test(
        [story?.title, story?.summary, story?.subtitle, story?.category, sourceName(story)].join(" ")
      ))
      .slice(0, 6);
  }

  function videoSourceDirectoryItems() {
    const sourceStories = (archiveSourceStories.length ? archiveSourceStories : allStories)
      .filter((story) => storyVideoUrl(story) || /v[ií]deo|youtube|tv|ao vivo|reels|story|bastidor/i.test(
        [story?.title, story?.summary, story?.sourceUrl, sourceName(story)].join(" ")
      ))
      .map((story) => ({
        label: sourceName(story) || "Fonte monitorada",
        type: storyVideoUrl(story) ? "Vídeo captado" : "Fonte com pauta visual",
        href: story.sourceUrl || LIVE,
        region: story.category || "Notícia",
      }));
    const merged = [...sourceStories, ...V8_VIDEO_SOURCE_DIRECTORY];
    const seen = new Set();
    return merged.filter((item) => {
      const key = normalizeText(`${item.label} ${item.href}`);
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    }).slice(0, 24);
  }

  function videoPlaylistItems() {
    const seen = new Set();
    const storyVideos = allStories
      .map((story) => {
        const src = storyVideoUrl(story);
        if (!src || seen.has(src)) return null;
        seen.add(src);
        return {
          id: `story-${story.slug || hashText(story.title || src)}`,
          title: story.title || "Vídeo do CZS",
          label: story.category || "Notícia",
          src,
          poster: videoPosterFor(story, src),
          fallbackPoster: imgFor(story),
          capturePoster: true,
          text: story.summary || story.subtitle || `Vídeo vinculado a ${sourceName(story)}.`,
          storySlug: story.slug || "",
        };
      })
      .filter(Boolean);
    V8_VIDEO_PLAYLIST.forEach((item) => seen.add(item.src));
    const localVideos = V8_VIDEO_PLAYLIST.map((item) => ({
      ...item,
      fallbackPoster: item.poster,
      poster: readVideoFrameCache()[item.src] || item.poster,
      capturePoster: false,
    }));
    return [...storyVideos, ...localVideos].slice(0, 8);
  }

  function videoPlaylistPreviewMarkup(item = {}) {
    const poster = String(item.poster || "");
    if (poster) {
      const posterCapture = item.capturePoster
        ? `data-v8-video-poster-src="${esc(item.src)}" data-v8-video-fallback="${esc(item.fallbackPoster || poster)}"`
        : "";
      return `<img src="${esc(poster)}" alt="" loading="lazy" decoding="async" fetchpriority="low" ${posterCapture}>`;
    }
    return `<video muted playsinline preload="metadata" aria-label="${esc(item.title || "Vídeo CZS")}"><source src="${esc(item.src)}" type="${esc(videoTypeFor(item.src))}"></video>`;
  }

  function renderRealVideoHub() {
    const section = $("#videos");
    if (!section) return;
    const playlist = videoPlaylistItems();
    const active = playlist[0];
    if (!active) return;
    storyViewerState.playlist = playlist;
    const context = videoContextStories();
    const monitoredSources = videoSourceDirectoryItems();
    section.classList.add("v8-real-video-hub", "v8-story-video-hub");
    section.innerHTML = `
      <div class="section-head">
        <div>
          <div class="section-kicker">TV CZS Notícias</div>
          <h2>Vídeos de notícia em formato de story</h2>
          <p>A TV vertical captura vídeos publicados nas matérias e organiza cortes de notícia, cultura, eventos e serviço do Vale.</p>
        </div>
        <a class="btn ghost" href="#arquivoArtigoSystem">Buscar vídeos</a>
      </div>
      <div class="v8-story-bubbles" aria-label="Stories em vídeo do CZS">
        ${playlist.map((item, index) => `
          <button class="v8-story-bubble ${index === 0 ? "is-active" : ""}" type="button" data-v8-story-open="${esc(item.id)}">
            <span>${videoPlaylistPreviewMarkup(item)}</span>
            <b>${esc(item.label || "TV CZS")}</b>
          </button>`).join("")}
      </div>
      <div class="v8-video-shell v8-story-shell">
        <div class="v8-story-phone" aria-label="TV CZS em formato vertical">
          <div class="v8-story-progress" aria-hidden="true"><i></i><i></i><i></i></div>
          <video id="v8MainVideo" controls playsinline preload="metadata" poster="${esc(active.poster)}" ${active.capturePoster ? `data-v8-video-poster-src="${esc(active.src)}" data-v8-video-fallback="${esc(active.fallbackPoster || active.poster)}"` : ""}>
            <source src="${esc(active.src)}" type="${esc(videoTypeFor(active.src))}">
            Seu navegador não conseguiu carregar este vídeo.
          </video>
          <div class="v8-video-now">
            <span id="v8VideoLabel">${esc(active.label)}</span>
            <strong id="v8VideoTitle">${esc(active.title)}</strong>
            <p id="v8VideoText">${esc(active.text)}</p>
          </div>
        </div>
        <div class="v8-video-playlist v8-story-playlist" aria-label="Playlist de stories do CZS">
          <div class="v8-story-capture-note"><b>Captação</b><span>Varre as fontes monitoradas, canais, TVs e matérias com vídeo; acervo local fica só como apoio.</span></div>
          ${playlist.map((item, index) => `
            <button class="v8-video-item ${index === 0 ? "is-active" : ""}" type="button" data-v8-video="${esc(item.id)}">
              ${videoPlaylistPreviewMarkup(item)}
              <span><small>${esc(item.label)}</small><b>${esc(item.title)}</b></span>
            </button>`).join("")}
        </div>
      </div>
      <div class="v8-video-source-board" aria-label="Fontes de vídeo monitoradas">
        <div>
          <b>Fontes de vídeo em captação</b>
          <span>Canais, TVs e portais que entram na fila da TV CZS para vídeo, story e conferência visual.</span>
        </div>
        <div class="v8-video-source-grid">
          ${monitoredSources.map((source) => `
            <a href="${esc(source.href || "#videos")}" target="_blank" rel="noopener">
              <small>${esc(source.type || "Fonte")}</small>
              <b>${esc(source.label || "Fonte monitorada")}</b>
              <span>${esc(source.region || "CZS")}</span>
            </a>`).join("")}
        </div>
      </div>
      <div class="v8-video-context">
        ${context.map((story) => `
          <article class="v8-editorial-card">
            <a class="v8-context-title-link" href="${esc(v8Url(story))}" data-v8-slug="${esc(story.slug)}">${esc(story.title)}</a>
            <p>${esc(story.summary || story.subtitle || "Matéria com contexto visual para conferência editorial.")}</p>
            <div class="actions">
              <a class="small-btn" href="${esc(v8Url(story))}" data-v8-slug="${esc(story.slug)}">Ler</a>
              <a class="small-btn ghost" href="${esc(story.sourceUrl || LIVE)}" target="_blank" rel="noopener">Abrir fonte</a>
            </div>
          </article>`).join("") || "<article class=\"v8-editorial-card\"><b>Sem matéria com vídeo no snapshot</b><p>O player acima continua disponível com os arquivos locais do projeto.</p></article>"}
      </div>`;
    section.addEventListener("click", (event) => {
      const storyButton = event.target.closest("[data-v8-story-open]");
      if (storyButton) {
        const item = playlist.find((entry) => entry.id === storyButton.dataset.v8StoryOpen);
        if (item) {
          $$(".v8-story-bubble", section).forEach((node) => node.classList.toggle("is-active", node === storyButton));
          openStoryViewer(item, playlist);
        }
        return;
      }
      const button = event.target.closest("[data-v8-video]");
      if (!button) return;
      const item = playlist.find((entry) => entry.id === button.dataset.v8Video);
      const video = $("#v8MainVideo");
      const source = video?.querySelector("source");
      if (!item || !video || !source) return;
      $$(".v8-video-item", section).forEach((node) => node.classList.toggle("is-active", node === button));
      source.src = item.src;
      source.type = videoTypeFor(item.src);
      video.poster = item.poster;
      video.dataset.v8VideoPosterSrc = item.src;
      video.dataset.v8VideoFallback = item.fallbackPoster || item.poster;
      $("#v8VideoLabel").textContent = item.label;
      $("#v8VideoTitle").textContent = item.title;
      $("#v8VideoText").textContent = item.text;
      video.load();
      refreshVideoFrames(section);
      video.play().catch(() => toast("Vídeo carregado. Aperte play para assistir."));
    }, { once: false });
    refreshVideoFrames(section);
  }

  function renderYoungArea() {
    let section = $("#areaJovem");
    if (section?.dataset.v8YoungReady === "1") return;
    const anchor = $("#videos") || $("#galeriaFotos") || $("#servicos");
    if (!section && !anchor?.parentElement) return;
    const cards = [
      {
        title: "Jogos e PubPaid",
        text: "Sinuca, ranking, desafios, torneios e experiências de jogo para a comunidade jovem.",
        image: "assets/home-cache/buzz-via-cruzeiro.jpg",
        href: "pubpaid.html",
        label: "Games",
      },
      {
        title: "Anime, mangá e cultura geek",
        text: "Espaço para animes, HQs, cosplay, comunidades nerds e encontros de fãs do Vale.",
        image: "assets/home-cache/fallback-educacao.jpg",
        href: "#areaJovem",
        label: "Geek",
      },
      {
        title: "Livros, HQs e estudo",
        text: "Indicações, clubes de leitura, vestibular, ENEM e histórias para quem quer evoluir.",
        image: "assets/home-cache/buzz-cruzeiro-02.jpg",
        href: "#areaJovem",
        label: "Livros",
      },
      {
        title: "Shows, ídolos e influenciadores",
        text: "Agenda jovem, artistas, criadores locais, marcas, drops e bastidores de eventos.",
        image: "assets/home-cache/buzz-cultura-show.jpg",
        href: "#videos",
        label: "Pop",
      },
    ];
    if (!section) {
      section = document.createElement("section");
      section.id = "areaJovem";
      anchor.parentElement.insertBefore(section, anchor.nextElementSibling);
    }
    section.className = "section v8-young-zone";
    section.dataset.v8YoungReady = "1";
    section.innerHTML = `
      <div class="section-head">
        <div>
          <div class="section-kicker">Área jovem</div>
          <h2>Jogos, animes, livros, shows e cultura pop</h2>
          <p>Um corredor de entretenimento para marcas, fãs, influenciadores e jovens do Vale, sem misturar notícia aleatória.</p>
        </div>
        <a class="btn ghost" href="#videos">Abrir TV CZS</a>
      </div>
      <div class="v8-young-grid">
        ${cards.map((card, index) => `
          <a class="v8-young-card ${index === 0 ? "is-featured" : ""}" href="${esc(card.href)}">
            <img src="${esc(card.image)}" alt="${esc(card.title)}" loading="lazy" decoding="async" fetchpriority="low">
            <span>${esc(card.label)}</span>
            <b>${esc(card.title)}</b>
            <p>${esc(card.text)}</p>
          </a>`).join("")}
      </div>
      <div class="v8-young-agenda">
        <b>Agenda rápida</b>
        <span>Shows do Acre</span>
        <span>Animes e HQs</span>
        <span>Livros e ENEM</span>
        <span>Sinuca e PubPaid</span>
        <span>Influenciadores</span>
      </div>`;
  }

  function galleryItems() {
    return [
      {
        title: "Rio Juruá ao amanhecer",
        text: "Bruma, água baixa e horizonte do Juruá em Cruzeiro do Sul.",
        src: "assets/home-cache/rio-jurua-panorama.jpg",
        href: "https://commons.wikimedia.org/wiki/File:Rio_Jurua,_Cruzeiro_do_Sul,_Acre.jpg",
        sourceLabel: "Wikimedia Commons",
        kind: "foto",
      },
      {
        title: "Feira e abastecimento",
        text: "Produtos, mercado e rotina de compra de quem vive o dia a dia do Vale.",
        src: "assets/home-cache/fallback-cheia.jpg",
        href: "#comunidade",
        sourceLabel: "Acervo CZS",
        kind: "foto",
      },
      {
        title: "Sala de capacitação",
        text: "Educação, oficinas e encontros que movimentam a comunidade local.",
        src: "assets/home-cache/fallback-cotidiano.jpg",
        href: "#comunidade",
        sourceLabel: "Acervo CZS",
        kind: "foto",
      },
      {
        title: "Via Cruzeiro",
        text: "Deslocamento, bicicleta e rotina urbana nas vias do Vale.",
        src: "assets/home-cache/buzz-via-cruzeiro.jpg",
        href: "#feed",
        sourceLabel: "Acervo CZS",
        kind: "foto",
      },
      {
        title: "Reunião comunitária",
        text: "Encontro local, liderança de bairro e decisões do cotidiano regional.",
        src: "assets/home-cache/news-batelao-local.jpg",
        href: "#comunidade",
        sourceLabel: "Acervo CZS",
        kind: "foto",
      },
      {
        title: "Nascer do sol no mirante",
        text: "Luz baixa, serra e floresta: imagem para abrir em tela cheia.",
        src: "assets/home-cache/footer-cruzeiro-bg.jpg",
        href: "https://commons.wikimedia.org/wiki/File:Nascer_do_sol_mirante.jpg",
        sourceLabel: "Wikimedia Commons",
        kind: "foto",
      },
      {
        title: "Esporte de bairro",
        text: "Brincadeira, juventude e vida comunitária nas áreas abertas do Vale.",
        src: "assets/home-cache/buzz-cruzeiro-03.jpg",
        href: "#comunidade",
        sourceLabel: "Acervo CZS",
        kind: "video",
      },
      {
        title: "Buscar vídeos do Vale",
        text: "Atalho para garimpar vídeos de Serra do Moa, Juruá, ribeirinhos e Cruzeiro do Sul.",
        src: "assets/home-cache/rio-jurua-panorama.jpg",
        href: "https://www.youtube.com/results?search_query=Vale+do+Juru%C3%A1+Cruzeiro+do+Sul+Serra+do+Moa",
        sourceLabel: "YouTube",
        kind: "video",
      },
    ];
  }

  function renderPremiumGallery() {
    const section = $("#galeriaFotos");
    if (!section) return;
    const items = galleryItems();
    let index = 0;
    section.classList.add("v8-premium-gallery");
    const anchor = $("#videos") || $("#servicos") || $("#latestThreeColumns");
    if (anchor?.parentElement && anchor.nextElementSibling !== section) {
      anchor.parentElement.insertBefore(section, anchor.nextElementSibling);
    }
    section.innerHTML = `
      <div class="section-head">
        <div>
          <div class="section-kicker">Galeria do Juruá</div>
          <h2>Fotos e vídeos cinematográficos do Vale</h2>
          <p>Rio Juruá, Serra do Moa, Serra do Divisor, ribeirinhos, cachoeiras e rotas visuais. Galeria não é feed de notícia.</p>
        </div>
        <button class="btn ghost" type="button" data-v8-gallery-open="0">Ver galeria</button>
      </div>
      <div class="v8-gallery-map-card">
        <div>
          <b>Mapa visual</b>
          <span>Rio Juruá, cultura, pessoas, eventos, paisagens e registros do cotidiano.</span>
        </div>
        <a class="small-btn ghost" href="https://www.google.com/maps/search/Cruzeiro+do+Sul+Acre+pontos+turisticos" target="_blank" rel="noopener">Abrir mapa</a>
      </div>
      <div class="v8-gallery-grid">
        ${items.map((item, itemIndex) => `
          <button class="v8-gallery-tile" type="button" data-v8-gallery-open="${itemIndex}">
            <img src="${esc(item.src)}" alt="${esc(item.title)}" loading="lazy" decoding="async" fetchpriority="low">
            <span><i>${esc(item.kind === "video" ? "Vídeo" : "Foto")}</i><b>${esc(item.title)}</b><small>${esc(item.text)}</small></span>
          </button>`).join("")}
      </div>
      <div class="v8-gallery-lightbox" id="v8GalleryLightbox" hidden role="dialog" aria-modal="true" aria-label="Galeria premium do CZS">
        <button class="v8-gallery-close" type="button" data-v8-gallery-close aria-label="Fechar galeria">×</button>
        <button class="v8-gallery-nav prev" type="button" data-v8-gallery-prev aria-label="Foto anterior">‹</button>
        <figure>
          <img id="v8GalleryImage" alt="">
          <figcaption>
            <b id="v8GalleryTitle"></b>
            <span id="v8GalleryText"></span>
            <a id="v8GalleryLink" class="small-btn" href="#galeriaFotos" target="_blank" rel="noopener">Abrir fonte</a>
          </figcaption>
        </figure>
        <button class="v8-gallery-nav next" type="button" data-v8-gallery-next aria-label="Próxima foto">›</button>
      </div>`;

    const paint = () => {
      const item = items[index] || items[0];
      const lightbox = $("#v8GalleryLightbox");
      if (!item || !lightbox) return;
      $("#v8GalleryImage").src = item.src;
      $("#v8GalleryImage").alt = item.title;
      $("#v8GalleryTitle").textContent = item.title;
      $("#v8GalleryText").textContent = item.text;
      const link = $("#v8GalleryLink");
      link.href = item.href || "#galeriaFotos";
      link.hidden = !item.href;
      lightbox.hidden = false;
      lightbox.classList.add("is-open");
      document.body.classList.add("v8-gallery-open");
    };

    const close = () => {
      const lightbox = $("#v8GalleryLightbox");
      lightbox?.classList.remove("is-open");
      document.body.classList.remove("v8-gallery-open");
      setTimeout(() => {
        if (lightbox && !lightbox.classList.contains("is-open")) lightbox.hidden = true;
      }, 160);
    };

    section.onclick = (event) => {
      const open = event.target.closest("[data-v8-gallery-open]");
      if (open) {
        index = Number(open.dataset.v8GalleryOpen || 0);
        paint();
        return;
      }
      if (event.target.closest("[data-v8-gallery-close]")) {
        close();
        return;
      }
      if (event.target.closest("[data-v8-gallery-prev]")) {
        index = (index - 1 + items.length) % items.length;
        paint();
        return;
      }
      if (event.target.closest("[data-v8-gallery-next]")) {
        index = (index + 1) % items.length;
        paint();
      }
    };
  }

  function archiveStories() {
    const now = Date.now();
    const weekAgo = now - 7 * 24 * 60 * 60 * 1000;
    const dayAgo = now - 24 * 60 * 60 * 1000;
    const monthAgo = now - 31 * 24 * 60 * 60 * 1000;
    const yearAgo = now - 365 * 24 * 60 * 60 * 1000;
    const query = normalizeText(archiveState.query);
    return allStories
      .filter((story) => {
        const stamp = storyTimestamp(story);
        if (archiveState.period === "day" && (!stamp || stamp < dayAgo)) return false;
        if (archiveState.period === "week" && (!stamp || stamp < weekAgo)) return false;
        if (archiveState.period === "month" && (!stamp || stamp < monthAgo)) return false;
        if (archiveState.period === "year" && (!stamp || stamp < yearAgo)) return false;
        if (archiveState.category !== "all" && normalizeText(story.category) !== archiveState.category) return false;
        if (archiveState.source !== "all" && normalizeText(sourceName(story)) !== archiveState.source) return false;
        if (archiveState.folder !== "all" && archiveMonthKey(story) !== archiveState.folder) return false;
        if (query) {
          const haystack = normalizeText([story.title, story.subtitle, story.summary, story.body, story.category, sourceName(story)].join(" "));
          if (!haystack.includes(query)) return false;
        }
        return true;
      })
      .sort((a, b) => storyTimestamp(b) - storyTimestamp(a));
  }

  function renderArchiveExplorer() {
    const section = $("#arquivoArtigoSystem");
    if (!section) return;
    section.classList.add("v8-archive-explorer");
    const source = archiveSourceStories.length ? archiveSourceStories : allStories;
    const categories = Array.from(new Set(source.map((story) => story.category).filter(Boolean)))
      .sort((a, b) => a.localeCompare(b, "pt-BR"));
    const sources = Array.from(new Set(source.map(sourceName).filter(Boolean)))
      .sort((a, b) => a.localeCompare(b, "pt-BR"));
    const months = Array.from(new Set(source.map(archiveMonthKey))).filter(Boolean)
      .sort((a, b) => b.localeCompare(a))
      .slice(0, 18);
    const total = archiveSourceMeta.total || DATA.archiveTotal || source.length;
    section.innerHTML = `
      <div class="section-head v8-archive-head">
        <div>
          <div class="section-kicker">Arquivo CZS</div>
          <h2>${esc(total)} notícias organizadas</h2>
          <p class="v8-source-status">${esc(archiveSourceMeta.label)}</p>
        </div>
        <div class="actions">
          <button class="btn ghost" type="button" data-archive-reset>Limpar filtros</button>
          <a class="btn" href="${LIVE}/arquivo.html" target="_blank" rel="noopener">Abrir online</a>
        </div>
      </div>
      <div class="v8-archive-tools">
        <label class="v8-archive-search">
          <span>Buscar</span>
          <input type="search" data-archive-search value="${esc(archiveState.query)}" placeholder="bairro, fonte, assunto ou data">
        </label>
        <label>
          <span>Periodo</span>
          <select data-archive-period>
            ${archiveOption("all", "Tudo", archiveState.period)}
            ${archiveOption("day", "24 horas", archiveState.period)}
            ${archiveOption("week", "7 dias", archiveState.period)}
            ${archiveOption("month", "30 dias", archiveState.period)}
            ${archiveOption("year", "12 meses", archiveState.period)}
          </select>
        </label>
        <label>
          <span>Categoria</span>
          <select data-archive-category>
            ${archiveOption("all", "Todas", archiveState.category)}
            ${categories.map((item) => archiveOption(normalizeText(item), item, archiveState.category)).join("")}
          </select>
        </label>
        <label>
          <span>Fonte</span>
          <select data-archive-source>
            ${archiveOption("all", "Todas", archiveState.source)}
            ${sources.slice(0, 40).map((item) => archiveOption(normalizeText(item), item, archiveState.source)).join("")}
          </select>
        </label>
      </div>
      <div class="v8-archive-folders" aria-label="Pastas do arquivo">
        <button type="button" class="${archiveState.folder === "all" ? "is-active" : ""}" data-archive-folder="all">Tudo</button>
        ${months.map((month) => `<button type="button" class="${archiveState.folder === month ? "is-active" : ""}" data-archive-folder="${esc(month)}">${esc(archiveMonthLabel(month))}</button>`).join("")}
      </div>
      <div class="v8-archive-count" id="v8ArchiveCount"></div>
      <div class="v8-archive-list" id="v8ArchiveList"></div>
      <div class="actions v8-archive-more"><button class="btn ghost" type="button" data-archive-more>Carregar mais</button></div>`;
    bindArchiveExplorer(section);
    paintArchiveResults();
  }

  function archiveOption(value, label, selected) {
    return `<option value="${esc(value)}" ${value === selected ? "selected" : ""}>${esc(label)}</option>`;
  }

  function bindArchiveExplorer(section) {
    if (section.dataset.v8ArchiveBound) return;
    section.dataset.v8ArchiveBound = "true";
    section.addEventListener("input", (event) => {
      if (!event.target.matches("[data-archive-search]")) return;
      archiveState.query = event.target.value;
      archiveState.limit = ARCHIVE_PAGE_STEP;
      paintArchiveResults();
    });
    section.addEventListener("change", (event) => {
      if (event.target.matches("[data-archive-period]")) archiveState.period = event.target.value;
      if (event.target.matches("[data-archive-category]")) archiveState.category = event.target.value;
      if (event.target.matches("[data-archive-source]")) archiveState.source = event.target.value;
      archiveState.limit = ARCHIVE_PAGE_STEP;
      paintArchiveResults();
    });
    section.addEventListener("click", (event) => {
      const folder = event.target.closest("[data-archive-folder]");
      if (folder) {
        archiveState.folder = folder.dataset.archiveFolder;
        archiveState.limit = ARCHIVE_PAGE_STEP;
        renderArchiveExplorer();
        return;
      }
      if (event.target.closest("[data-archive-more]")) {
        archiveState.limit += ARCHIVE_PAGE_STEP;
        paintArchiveResults();
        return;
      }
      if (event.target.closest("[data-archive-reset]")) {
        Object.assign(archiveState, { query: "", period: "all", category: "all", source: "all", folder: "all", limit: ARCHIVE_PAGE_STEP });
        renderArchiveExplorer();
      }
    });
  }

  function paintArchiveResults() {
    const list = $("#v8ArchiveList");
    const count = $("#v8ArchiveCount");
    const more = $("[data-archive-more]");
    if (!list || !count) return;
    const filtered = archiveStories();
    count.textContent = `${filtered.length} resultado${filtered.length === 1 ? "" : "s"} no filtro atual`;
    list.innerHTML = filtered.slice(0, archiveState.limit).map(archiveCard).join("") ||
      `<article class="v8-archive-empty"><b>Nada encontrado</b><p>Tente outro termo, periodo, fonte ou pasta.</p></article>`;
    if (more) more.hidden = filtered.length <= archiveState.limit;
  }

  function archiveCard(story) {
    return `
      <article class="v8-archive-card">
        <a href="${esc(v8Url(story))}" data-v8-slug="${esc(story.slug)}">
          ${storyImageMarkup(story)}
          <span>
            <small>${esc(story.category || "Notícia")} • ${esc(sourceName(story))} • ${esc(archiveDateLabel(story))}</small>
            <b>${esc(story.title)}</b>
          </span>
        </a>
      </article>`;
  }

  async function loadArchiveEndpoint() {
    try {
      archiveSourceMeta = { ...archiveSourceMeta, label: "Carregando endpoint do arquivo..." };
      renderArchiveExplorer();
      const result = await apiFetchJson(API.archive);
      const payload = result.payload || {};
      const items = Array.isArray(payload.items) ? payload.items.filter(Boolean) : [];
      if (!result.ok || !items.length) throw new Error(payload.error || `HTTP ${result.status}`);
      archiveSourceStories = items;
      archiveSourceStories.forEach((story) => {
        if (story?.slug) bySlug.set(String(story.slug), story);
      });
      archiveSourceMeta = {
        status: "endpoint",
        label: "Endpoint online sincronizado",
        total: payload.archiveTotal || payload.total || items.length,
      };
      renderArchiveExplorer();
    } catch (error) {
      archiveSourceMeta = {
        status: "snapshot",
        label: "Snapshot local usado porque o endpoint não respondeu",
        total: DATA.archiveTotal || archiveSourceStories.length || allStories.length,
        error: error?.message || "",
      };
      renderArchiveExplorer();
    }
  }

  function requestArchiveEndpoint(reason = "idle") {
    if (archiveEndpointLoadPromise) return archiveEndpointLoadPromise;
    const load = () => loadArchiveEndpoint(reason);
    archiveEndpointLoadPromise = new Promise((resolve) => {
      if (typeof window.requestIdleCallback === "function") {
        window.requestIdleCallback(() => resolve(load()), { timeout: 6500 });
        return;
      }
      window.setTimeout(() => resolve(load()), 5200);
    });
    return archiveEndpointLoadPromise;
  }

  function photoDeskStories() {
    const approved = safeRead("czs-v8-photo-approvals", {});
    return allStories
      .filter((story) => {
        if (!story?.slug || approved[story.slug]) return false;
        const raw = story.imageUrl || story.feedImageUrl || story.sourceImageUrl || "";
        const visual = imgFor(story);
        return !raw
          || weakImage(raw)
          || weakImage(visual)
          || /assets\/home-cache\/(fallback|buzz-|news-batelao|rio-jurua|footer-cruzeiro)/i.test(visual);
      })
      .slice(0, 8);
  }

  function isCheffeAdminMode() {
    const params = new URLSearchParams(location.search || "");
    return params.get("cheffeAdmin") === "1" || safeRead("czs-v8-cheffe-admin", false) === true;
  }

  function renderCheffePhotoDesk() {
    // CZS 2026-11-09: painel de fotos da Cheffe removido junto com a Cheffe Call.
    return;
    /* eslint-disable no-unreachable */
    let section = $("#cheffePhotoDesk");
    const anchor = $("#cheffeCallEditor") || $("#arquivoArtigoSystem") || $("#galeriaFotos");
    if (!anchor?.parentElement) return;
    if (!section) {
      section = document.createElement("section");
      section.id = "cheffePhotoDesk";
      anchor.parentElement.insertBefore(section, anchor);
    }
    section.className = "section v8-photo-desk";
    if (!isCheffeAdminMode()) {
      section.innerHTML = `
        <div class="v8-photo-desk-locked">
          <div>
            <div class="section-kicker">Edição restrita</div>
            <h2>Fotos e enquadramento</h2>
            <p>Esta mesa abre pendências de matéria, foto incerta e aprovação editorial. A fila interna só aparece para admin/super admin.</p>
          </div>
          <div class="v8-photo-desk-lock-actions">
            <a class="btn" target="_blank" rel="noopener" href="${whatsappHref("Oi, CZS. Preciso de acesso de admin/super admin para Fotos e Enquadramento.")}">Solicitar acesso</a>
          </div>
        </div>`;
      return;
    }
    const items = photoDeskStories();
    section.innerHTML = `
      <div class="section-head">
        <div>
          <div class="section-kicker">Cheffe Call</div>
          <h2>Pendências de foto e enquadramento</h2>
          <p>Primeira cena do editor: matérias com foto fraca, genérica ou incerta entram aqui antes de virar problema público.</p>
        </div>
      </div>
      ${items.length ? `
        <div class="v8-photo-desk-grid">
          ${items.map((story) => `
            <article class="v8-photo-desk-card" data-v8-photo-card="${esc(story.slug)}">
              ${storyImageMarkup(story)}
              <div>
                <span>${esc(sourceName(story))} • ${esc(archiveDateLabel(story))}</span>
                <h3>${esc(story.title)}</h3>
                <p>${esc((story.subtitle || story.summary || localImpact(story)).slice(0, 145))}</p>
                <div class="actions">
                  <button class="small-btn" type="button" data-v8-open="${esc(story.slug)}">Abrir matéria</button>
                  <button class="small-btn ghost" type="button" data-v8-photo-approve="${esc(story.slug)}">Foto aprovada</button>
                  <a class="small-btn ghost" target="_blank" rel="noopener" data-v8-photo-whatsapp="${esc(story.slug)}" href="${whatsappHref(`Oi, CZS. Revisar foto/enquadramento desta matéria: ${story.title} - ${v8Url(story)}`)}">Enviar ao WhatsApp</a>
                </div>
              </div>
            </article>`).join("")}
        </div>` : `
        <div class="v8-empty-public-state">
          <b>Sem pendência de foto por enquanto.</b>
          <span>Quando uma matéria usar foto genérica, fallback ou enquadramento duvidoso, ela aparece aqui.</span>
        </div>`}
    `;
    if (!section.dataset.v8PhotoDeskBound) {
      section.addEventListener("click", (event) => {
        const open = event.target.closest("[data-v8-open]");
        if (open) {
          const story = bySlug.get(open.dataset.v8Open || "");
          if (story) {
            event.preventDefault();
            openReader(story);
          }
          return;
        }
        const approve = event.target.closest("[data-v8-photo-approve]");
        if (approve) {
          event.preventDefault();
          const slug = approve.dataset.v8PhotoApprove || "";
          const approvals = safeRead("czs-v8-photo-approvals", {});
          approvals[slug] = new Date().toISOString();
          safeWrite("czs-v8-photo-approvals", approvals);
          toast("Foto marcada como aprovada");
          renderCheffePhotoDesk();
          return;
        }
        const whatsapp = event.target.closest("[data-v8-photo-whatsapp]");
        if (whatsapp) {
          const story = bySlug.get(whatsapp.dataset.v8PhotoWhatsapp || "");
          if (story) queueCheffeAction(story, "photo");
        }
      });
      section.dataset.v8PhotoDeskBound = "1";
    }
  }

  function installEditorialHelpers() {
    if (!$("#v8EditorialHelper")) {
      const modal = document.createElement("section");
      modal.id = "v8EditorialHelper";
      modal.className = "v8-editorial-helper";
      modal.hidden = true;
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-label", "Helper editorial do CZS");
      modal.innerHTML = `
        <div class="v8-editorial-helper-backdrop" data-v8-helper-close></div>
        <article class="v8-editorial-helper-panel">
          <button class="v8-helper-close" type="button" data-v8-helper-close aria-label="Fechar helper">×</button>
          <span class="section-kicker" id="v8HelperKicker">Redação CZS</span>
          <h2 id="v8HelperTitle"></h2>
          <p id="v8HelperIntro"></p>
          <div class="v8-helper-options" id="v8HelperOptions"></div>
          <textarea id="v8HelperText" rows="4" placeholder="Cole link, print, nome, data ou descreva o problema..."></textarea>
          <div class="v8-helper-actions">
            <a class="btn" id="v8HelperWhatsApp" target="_blank" rel="noopener" href="${SOCIAL_WHATSAPP}">Enviar no WhatsApp</a>
            <button class="btn ghost" type="button" data-v8-helper-close>Fechar</button>
          </div>
        </article>`;
      document.body.appendChild(modal);
      modal.addEventListener("click", (event) => {
        if (event.target.closest("[data-v8-helper-close]")) closeEditorialHelper();
        const option = event.target.closest("[data-v8-helper-option]");
        if (option) {
          $$("#v8HelperOptions button").forEach((button) => button.classList.toggle("is-active", button === option));
          updateEditorialHelperLink();
        }
      });
      $("#v8HelperText")?.addEventListener("input", updateEditorialHelperLink);
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeEditorialHelper();
      });
    }
    if (document.body.dataset.v8EditorialHelpersBound === "1") return;
    document.addEventListener("click", (event) => {
      const empty = event.target.closest("[data-v8-empty-service]");
      if (empty) {
        event.preventDefault();
        toast(`${empty.dataset.v8EmptyService}: sem nada útil por enquanto`);
        return;
      }
      const anchor = event.target.closest("a[href]");
      const href = anchor?.getAttribute("href") || "";
      if (href === "#checagemCzs" || href === "#correcaoEditorialCzs") {
        event.preventDefault();
        openEditorialHelper(href === "#checagemCzs" ? "check" : "correction");
      }
    }, true);
    document.body.dataset.v8EditorialHelpersBound = "1";
  }

  function openEditorialHelper(mode) {
    const modal = $("#v8EditorialHelper");
    if (!modal) return;
    const config = mode === "correction"
      ? {
        kicker: "Correções editoriais",
        title: "O que precisa ser corrigido?",
        intro: "Escolha o tipo de correção, acrescente o detalhe e envie direto para o WhatsApp da redação.",
        options: ["Erro de nome", "Erro de data", "Foto errada", "Fonte faltando", "Atualização de matéria"],
        prefix: "Oi, CZS. Quero informar uma correção editorial",
      }
      : {
        kicker: "Checagem CZS",
        title: "O que posso checar?",
        intro: "Envie boato, print, link, vídeo, fonte ou dúvida para a redação conferir antes de publicar.",
        options: ["Fonte e link da notícia", "Data ou horário", "Foto ou vídeo", "Boato de bairro", "Correção de texto"],
        prefix: "Oi, CZS. Quero checar uma informação",
      };
    modal.dataset.mode = mode;
    $("#v8HelperKicker").textContent = config.kicker;
    $("#v8HelperTitle").textContent = config.title;
    $("#v8HelperIntro").textContent = config.intro;
    $("#v8HelperOptions").innerHTML = config.options
      .map((option, index) => `<button class="${index === 0 ? "is-active" : ""}" type="button" data-v8-helper-option="${esc(option)}">${esc(option)}</button>`)
      .join("");
    const text = $("#v8HelperText");
    if (text) text.value = "";
    modal.hidden = false;
    modal.classList.add("is-open");
    document.body.classList.add("v8-helper-open");
    updateEditorialHelperLink(config.prefix);
  }

  function updateEditorialHelperLink(prefixOverride = "") {
    const modal = $("#v8EditorialHelper");
    if (!modal) return;
    const mode = modal.dataset.mode;
    const prefix = prefixOverride || (mode === "correction" ? "Oi, CZS. Quero informar uma correção editorial" : "Oi, CZS. Quero checar uma informação");
    const selected = $("#v8HelperOptions .is-active")?.textContent?.trim() || "Informação";
    const detail = $("#v8HelperText")?.value?.trim() || "Vou enviar os detalhes por aqui.";
    const link = $("#v8HelperWhatsApp");
    if (link) link.href = whatsappHref(`${prefix}: ${selected}. ${detail}`);
  }

  function closeEditorialHelper() {
    const modal = $("#v8EditorialHelper");
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.hidden = true;
    document.body.classList.remove("v8-helper-open");
  }

  function renderNewsFooter() {
    const footer = $("#fullSiteFooter");
    if (!footer) return;
    footer.classList.add("v8-news-footer");
    footer.innerHTML = `
      <div class="v8-footer-topline" aria-hidden="true"></div>
      <div class="v8-footer-brandline">
        <a class="v8-footer-logo" href="#topo" aria-label="Voltar ao topo do Catálogo CZS">
          <img src="${BRAND_HORIZONTAL}" alt="Catálogo CZS" loading="lazy" decoding="async" fetchpriority="low">
          <strong>Informação que conecta</strong>
        </a>
        <nav class="v8-footer-social" aria-label="Atalhos sociais e recursos do CZS">
          <a class="ig" href="${SOCIAL_INSTAGRAM}" target="_blank" rel="noopener" aria-label="Instagram do Catálogo CZS"><b>Instagram</b><small>Bastidores e posts</small></a>
          <a class="wa" href="${SOCIAL_WHATSAPP}" target="_blank" rel="noopener" aria-label="WhatsApp do Catálogo CZS"><b>WhatsApp</b><small>Atendimento direto</small></a>
          <a class="mail" href="mailto:${SOCIAL_EMAIL}" aria-label="Enviar e-mail para o Catálogo CZS"><b>E-mail</b><small>Propostas e pautas</small></a>
          <a class="ads" href="#monetizacao" aria-label="Anunciar no Catálogo CZS"><b>Anunciar</b><small>Planos para empresas</small></a>
          <a class="game" href="pubpaid.html" aria-label="Conhecer o PubPaid"><b>PubPaid</b><small>Jogos e campanhas</small></a>
        </nav>
      </div>
      <div class="v8-footer-grid">
        ${footerColumn("Notícias", [
          ["Últimas notícias", "#feed"],
          ["Plantão", "#ticker"],
          ["Início", "#topo"],
          ["Arquivo completo", "arquivo.html"],
          ["Fontes monitoradas", "fontes-monitoradas.html"],
          ["Leitor de matéria", "noticia.html"],
          ["Vídeos", "#videos"],
          ["Galeria de fotos", "galeria.html"],
        ])}
        ${footerColumn("Serviços úteis", [
          ["Catálogo de serviços", "catalogo-servicos.html"],
          ["Tempo e alertas", "#tempo"],
          ["Catálogo telefônico", "#catalogo-telefonico"],
          ["Vagas de emprego", "#vagasCzs"],
          ["Concursos", "#concursosCzs"],
          ["Agenda cultural", "#agenda"],
          ["Pauta do bairro", "#comunidade"],
          ["Remoção de conteúdo", "remocao.html"],
        ])}
        ${footerColumn("Comunidade e cultura", [
          ["Projetos e plataformas", "projetos.html"],
          ["Estudantes", "estudantes.html"],
          ["Infantil", "infantil.html"],
          ["Animes", "animes.html"],
          ["Esttiles", "esttiles.html"],
          ["Games", "games.html"],
          ["Palavras da Rosa", "palavras-da-rosa.html"],
          ["Book Raiane", "bookray/"],
        ])}
        ${footerColumn("Anuncie e comercial", [
          ["Divulgue sua empresa", "divulgue.html"],
          ["Publicidade local", "#monetizacao"],
          ["Vendas", "vendas.html"],
          ["Seja fundador", "#fundadores"],
          ["Newsletter grátis", "#newsletter"],
          ["PubPaid", "pubpaid.html"],
          ["Aplicativo Android", "lancamento-app.html"],
        ])}
        ${footerColumn("Institucional", [
          ["Legal", "legal.html"],
          ["Política de Privacidade", "legal.html#privacidade"],
          ["Termos de Uso", "legal.html#termos"],
          ["Candidato", "candidato.html"],
          ["Pesquisa Acre 2026", "pesquisa-acre-2026.html"],
          ["Manutenção", "maintenance.html"],
          ["Voltar ao topo", "#topo"],
        ])}
      </div>
      <div class="v8-footer-bottom">
        <span>Catálogo Cruzeiro do Sul • Vale do Juruá • Acre</span>
        <span>Mapa completo: use o botão "Ver tudo no rodapé" para voltar a este índice.</span>
      </div>`;

    const compact = $("#footerCompact");
    if (compact) {
      compact.innerHTML = `
        <div class="footer-brand-mini v8-footer-mini-brand"><span><img src="${BRAND_ICON}" alt=""></span><div><strong>Catálogo CZS</strong><p id="footerMiniStatus">Leitura contínua</p></div></div>
        <div class="quick-links"><a href="#feed">Notícias</a><a href="#servicos">Serviços</a><a href="#pubpaidAtalhos">Pesquisa</a><a href="#monetizacao">Anunciar</a></div>`;
    }
    normalizeInternalLinks(footer);
  }

  function footerColumn(title, links) {
    return `
      <section class="v8-footer-col">
        <h3>${esc(title)}</h3>
        ${links.map(([label, href]) => `<a href="${esc(href)}">${esc(label)}</a>`).join("")}
      </section>`;
  }

  function normalizeInternalLinks(root = document) {
    $$("a[href]", root).forEach((anchor) => {
      const href = anchor.getAttribute("href") || "";
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("https://wa.me/")) return;
      try {
        const url = new URL(href, location.href);
        if (url.origin !== LIVE) return;
        const path = url.pathname.replace(/^\/+/, "");
        anchor.href = `${path || "index.html"}${url.search}${url.hash}`;
      } catch (_) {
        // Keep the original href when it cannot be parsed.
      }
    });
  }

  function bindComingSoonSocials(root = document) {
    $$("[data-social-soon]", root).forEach((link) => {
      if (link.dataset.socialBound) return;
      link.dataset.socialBound = "1";
      link.addEventListener("click", (event) => {
        event.preventDefault();
        toast(`${link.dataset.socialSoon} em breve.`);
      });
    });
  }

  function renderResearchAndSupport() {
    const research = $("#pubpaidAtalhos");
    if (research) {
      research.classList.add("v8-research-data");
      research.innerHTML = `
        <div class="section-head">
          <div>
            <div class="section-kicker">Pesquisas políticas e dados</div>
            <h2>Pesquisa, resultado e opinião pública</h2>
            <p>Atalhos para a pesquisa eleitoral pronta, resultados, dados de opinião e leitura rápida do cenário.</p>
          </div>
        </div>
        <div class="shortcut-grid v8-research-grid">
          <a class="shortcut-card survey" href="pesquisa-acre-2026.html">
            <span class="shortcut-icon">PE</span>
            <b>Abrir pesquisa Acre 2026</b>
            <p>Leva para a página real da pesquisa publicada no site.</p>
          </a>
          <a class="shortcut-card results" href="pesquisa-acre-2026.html#acrePollForm">
            <span class="shortcut-icon">V</span>
            <b>Responder agora</b>
            <p>Abre direto no formulário de voto/opinião da pesquisa.</p>
          </a>
          <a class="shortcut-card data" href="pesquisa-acre-2026.html#voteBars">
            <span class="shortcut-icon">D</span>
            <b>Ver parciais</b>
            <p>Mostra barras, totais e leitura rápida quando houver votos locais.</p>
          </a>
          <a class="shortcut-card newsletter" href="pesquisa-acre-2026.html#summaryTotal">
            <span class="shortcut-icon">F</span>
            <b>Ficha da pesquisa</b>
            <p>Mostra total, leitura pública e contexto sem abrir área administrativa.</p>
          </a>
        </div>`;
    }

    const newsletter = $("#newsletter");
    if (newsletter) {
      newsletter.classList.add("v8-newsletter-daily");
      newsletter.innerHTML = `
        <div class="adbox v8-newsletter-box">
          <div>
            <div class="section-kicker">Newsletter</div>
            <h2>Resumo da semana no e-mail</h2>
            <p>Um resumo semanal com manchetes, serviços, alertas e acompanhamentos para quem se cadastrar. Ainda está em construção; o cadastro entra na lista de teste.</p>
          </div>
          <form class="search" id="newsletterForm">
            <input type="email" placeholder="Seu e-mail" aria-label="Seu e-mail para receber o resumo do dia">
            <button type="submit">Entrar na lista</button>
          </form>
          <div class="v8-social-login-row" aria-label="Entradas sociais opcionais">
            <button type="button" data-social-soon="Login com Google">Google</button>
            <button type="button" data-social-soon="Login com Facebook">Facebook</button>
          </div>
        </div>`;
      bindComingSoonSocials(newsletter);
    }

    const support = $("#fundadores");
    if (support) {
      support.classList.add("v8-local-support");
      support.innerHTML = `
        <div class="section-head">
          <div>
            <div class="section-kicker">Patrocinador oficial</div>
            <h2>Norte Ultra Fibra</h2>
            <p>Parceira atual do CZS, com contratação e suporte direto para o leitor.</p>
          </div>
          <a class="btn ghost" href="${NORTE_SPONSOR_HREF}" target="_blank" rel="noopener">WhatsApp Norte</a>
        </div>
        <article class="v8-support-card is-norte v8-support-single">
          <a class="v8-support-logo" href="${NORTE_SPONSOR_HREF}" target="_blank" rel="noopener" aria-label="Abrir atendimento da Norte Ultra Fibra no WhatsApp">
            <img src="${NORTE_SPONSOR_LOGO}" alt="Norte Ultra Fibra" loading="lazy" decoding="async">
          </a>
          <div>
            <a class="v8-support-title-link" href="${NORTE_SPONSOR_HREF}" target="_blank" rel="noopener">Norte Ultra Fibra</a>
            <p>Fibra óptica, Wi-Fi incluso, atendimento local e suporte para clientes.</p>
            <div class="actions">
              <a class="small-btn v8-norte-contract" href="${NORTE_SPONSOR_HREF}" target="_blank" rel="noopener">Contratar internet</a>
              <a class="small-btn ghost" href="${NORTE_SPONSOR_HREF}" target="_blank" rel="noopener">Suporte no WhatsApp</a>
            </div>
          </div>
        </article>`;
    }
  }

  function renderFinalResources() {
    if ($("#czsFinalResources")) return;
    const footer = $("#fullSiteFooter");
    if (!footer?.parentElement) return;

    const points = [
      ["Rio Juruá", "Vista do rio, porto, cheia, vazante e rotina ribeirinha.", "assets/home-cache/rio-jurua-panorama.jpg"],
      ["Centro de Cruzeiro", "Comércio, serviços, igrejas, praça e circulação diária.", "assets/home-cache/footer-cruzeiro-bg.jpg"],
      ["Entrada de Cruzeiro", "Portal, chegada à cidade e circulação diária de quem passa pelo Vale.", "assets/home-cache/buzz-cruzeiro-01.jpg"],
      ["Mercado e abastecimento", "Movimento de compra, produtos locais e economia regional.", "assets/home-cache/buzz-cruzeiro-02.jpg"],
      ["Serra do Divisor", "Natureza, turismo e fronteira amazônica do Acre.", "assets/home-cache/buzz-cruzeiro-04.jpg"],
      ["Agenda cultural", "Festas, shows, esporte, escolas e eventos de bairro.", "assets/home-cache/buzz-cultura-show.jpg"],
    ];
    const adTypes = [
      ["Topo premium", "970x250", "abre o jornal"],
      ["Retângulo editorial", "300x250", "dentro da leitura"],
      ["Mobile fixo", "320x100", "serviço rápido"],
      ["Card patrocinado", "1:1", "feed e social"],
      ["Newsletter", "600x220", "resumo do dia"],
      ["Vídeo vertical", "9:16", "stories e reels"],
    ];
    const section = document.createElement("section");
    section.id = "czsFinalResources";
    section.className = "section v8-final-resources";
    section.innerHTML = `
      <div class="section-head">
        <div><div class="section-kicker">Cruzeiro do Sul</div></div>
        <a class="small-btn" href="https://www.google.com/maps/search/?api=1&query=Cruzeiro%20do%20Sul%2C%20Acre%2C%20Brasil" target="_blank" rel="noopener">Abrir no Maps</a>
      </div>
      <div class="v8-city-grid">
        <div class="v8-tourism-grid">
          ${points.map(([title, text, img]) => `
            <article class="v8-tour-card">
              <img src="${esc(img)}" alt="${esc(title)}" loading="lazy" decoding="async" fetchpriority="low" onerror="this.onerror=null;this.src='${esc(realPhotoFor({ title }))}'">
              <div>
                <b>${esc(title)}</b>
                <p>${esc(text)}</p>
              </div>
            </article>`).join("")}
        </div>
        <aside class="v8-map-panel">
          <iframe title="Mapa de Cruzeiro do Sul no Google Maps" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Cruzeiro%20do%20Sul%2C%20Acre%2C%20Brasil&output=embed"></iframe>
          <div class="v8-resource-links">
            <a href="#servicos">Serviços úteis</a>
            <a href="#agenda">Agenda</a>
            <a href="#comunidade">Enviar ponto</a>
            <a href="#monetizacao">Anunciar</a>
          </div>
        </aside>
      </div>
      <div class="section-head v8-ad-head">
        <div><div class="section-kicker">Mídia CZS</div></div>
      </div>
      <div id="czsAdsShowcase" class="v8-ads-showcase">
        ${adTypes.map(([title, size, use]) => `
          <article class="v8-ad-spec">
            <div class="v8-ad-mock" aria-hidden="true"><span>${esc(size)}</span></div>
            <b>${esc(title)}</b>
            <p>${esc(use)}</p>
            <a class="small-btn" href="${whatsappHref(`Oi, CZS. Quero saber sobre o formato ${title} ${size}.`)}" target="_blank" rel="noopener">Solicitar formato</a>
          </article>`).join("")}
      </div>`;
    footer.parentElement.insertBefore(section, footer);
  }

  function balancedPriorityStories(stories = []) {
    const buckets = stories.reduce((acc, story) => {
      const theme = storyTheme(story).id;
      if (!acc.has(theme)) acc.set(theme, []);
      acc.get(theme).push(story);
      return acc;
    }, new Map());
    buckets.forEach((items) => items.sort((a, b) => storyPriorityScore(b) - storyPriorityScore(a) || storyTimestamp(b) - storyTimestamp(a)));
    const result = [];
    const total = stories.length;

    while (result.length < total) {
      const recent = result.slice(-2).map((story) => storyTheme(story).id);
      const sameRecent = recent.length === 2 && recent[0] === recent[1] ? recent[0] : "";
      const securityShare = result.length
        ? result.filter((story) => storyTheme(story).id === "security").length / result.length
        : 0;
      let candidates = Array.from(buckets.entries())
        .filter(([, items]) => items.length)
        .map(([theme, items]) => {
          const story = items[0];
          let score = storyPriorityScore(story);
          if (theme === sameRecent) score -= 2400;
          if (theme === "security" && securityShare > 0.42) score -= 1600;
          if (theme === "neutral") score -= 120;
          return { theme, story, score };
        })
        .sort((a, b) => b.score - a.score);
      if (!candidates.length) break;
      if (sameRecent) {
        const different = candidates.filter((item) => item.theme !== sameRecent);
        if (different.length) candidates = different;
      }
      if (securityShare > 0.48) {
        const nonSecurity = candidates.filter((item) => item.theme !== "security");
        if (nonSecurity.length) candidates = nonSecurity;
      }
      const selected = candidates[0];
      result.push(buckets.get(selected.theme).shift());
    }

    return result;
  }

  function dynamicFeedEntries(stories = [], limit = 72) {
    const playlist = videoPlaylistItems().filter((item) => item?.src);
    const promotedVideoSlugs = new Set(playlist.map((item) => item.storySlug).filter(Boolean));
    const regularStories = stories.filter((story) => !promotedVideoSlugs.has(story.slug));
    const entries = [];
    let videoIndex = 0;
    let storyCount = 0;
    let nextSponsorAt = 3;
    const pushVideo = () => {
      while (videoIndex < playlist.length) {
        const item = playlist[videoIndex++];
        if (item.storySlug && bySlug.has(item.storySlug)) {
          const story = bySlug.get(item.storySlug);
          if (entries.some((entry) => entry.story?.slug === story.slug)) continue;
          entries.push({ type: "story", story, forceVideo: true });
          return true;
        }
        if (entries.some((entry) => entry.video?.src === item.src)) continue;
        entries.push({ type: "video", video: item });
        return true;
      }
      return false;
    };

    regularStories.forEach((story) => {
      if (entries.length >= limit) return;
      entries.push({ type: "story", story });
      storyCount += 1;
      if (storyCount === nextSponsorAt && entries.length < limit) {
        const adIndex = entries.filter((entry) => entry.type === "sponsor").length;
        entries.push({ type: "sponsor", position: storyCount, adIndex });
        nextSponsorAt += 10;
      }
      const interval = entries.length < 12 ? 4 : 6;
      if (storyCount % interval === 0 && entries.length < limit) pushVideo();
    });

    while (entries.length < Math.min(limit, stories.length + playlist.length) && pushVideo()) {}
    return entries.slice(0, limit);
  }

  function renderContinuousStoryCard(story, position = 0, forceVideo = false) {
    const procurement = isProcurementStory(story);
    const theme = storyTheme(story);
    const size = storyCardSize(story, position, forceVideo);
    const tier = storyPriorityTier(story);
    const videoSrc = storyVideoUrl(story);
    const hasVisual = Boolean(videoSrc || imgFor(story));
    return `
      <article class="news-card v8-continuous-card v8-theme-${esc(theme.id)} v8-size-${esc(size)} v8-priority-${esc(tier)}${procurement ? " is-procurement-card" : ""}${videoSrc ? " has-inline-video" : ""}${hasVisual ? "" : " is-text-only-card"}" data-v8-slug="${esc(story.slug)}" data-v8-theme="${esc(theme.id)}" data-v8-size="${esc(size)}" data-v8-priority="${esc(tier)}">
        <a href="${esc(v8Url(story))}" data-v8-slug="${esc(story.slug)}">
          ${storyFeedMediaMarkup(story)}
          <div class="v8-card-copy">
            <span class="badge">${esc(story.category || sourceName(story))}</span>
            <h3>${esc(story.title)}</h3>
            ${procurement ? procurementDetailMarkup(story) : `<p>${esc(story.summary || story.subtitle || localImpact(story))}</p>`}
            <small>${esc(sourceName(story))} • ${esc(storyDate(story))} • ${readMin(story)} min</small>
          </div>
        </a>
        <div class="actions">
          <button class="small-btn ghost shareBtn" type="button">Compartilhar</button>
          <a class="small-btn" href="${esc(v8Url(story))}" data-v8-slug="${esc(story.slug)}">Ler</a>
          <button class="small-btn ghost reportBtn" type="button">Informar erro</button>
        </div>
      </article>`;
  }

  function renderContinuousVideoCard(item = {}, position = 0) {
    const size = position % 2 === 0 ? "feature-video" : "video";
    return `
      <article class="news-card v8-continuous-card v8-theme-video v8-size-${esc(size)} has-inline-video v8-feed-video-card" data-v8-video-card="${esc(item.id || item.src)}" data-v8-theme="video" data-v8-size="${esc(size)}" data-v8-priority="video">
        <a href="#videos" data-v8-video-jump="${esc(item.id || item.src)}">
          ${playlistFeedMediaMarkup(item)}
          <div class="v8-card-copy">
            <span class="badge">${esc(item.label || "TV CZS")}</span>
            <h3>${esc(item.title || "Vídeo do CZS")}</h3>
            <p>${esc(item.text || "Vídeo reunido na TV CZS para dar ritmo visual ao feed.")}</p>
            <small>TV CZS • vídeo • acervo monitorado</small>
          </div>
        </a>
        <div class="actions">
          <button class="small-btn ghost" type="button" data-v8-video-share="${esc(item.id || item.src)}">Compartilhar</button>
          <a class="small-btn" href="#videos" data-v8-video-jump="${esc(item.id || item.src)}">Ler</a>
          <button class="small-btn ghost" type="button" data-v8-video-report="${esc(item.id || item.src)}">Informar erro</button>
        </div>
      </article>`;
  }

  function renderContinuousSponsorCard(entry = {}, position = 0) {
    const ad = sponsorAdFor("feed", entry.adIndex || position);
    return `
      <article class="news-card v8-continuous-card v8-organic-sponsor v8-native-sponsor v8-size-ad" data-v8-sponsor="norte-ultra-fibra" data-v8-after-stories="${esc(entry.position || position)}" data-v8-ad-id="${esc(ad.id)}" data-v8-ad-format="${esc(ad.format)}">
        <a class="v8-organic-sponsor-media" href="${NORTE_SPONSOR_HREF}" target="_blank" rel="noopener" aria-label="Contratar internet Norte Ultra Fibra pelo WhatsApp">
          ${sponsorImageMarkup(ad)}
        </a>
        <div class="v8-organic-sponsor-copy">
          <span class="badge">Patrocinado</span>
          <h3>Norte Ultra Fibra</h3>
          <small>Internet local no Juruá • WhatsApp (68) 99209-6037</small>
          <div class="actions">
            <a class="small-btn" href="${NORTE_SPONSOR_HREF}" target="_blank" rel="noopener">Contratar internet</a>
            <a class="small-btn ghost" href="${NORTE_SPONSOR_HREF}" target="_blank" rel="noopener">Falar no WhatsApp</a>
          </div>
        </div>
      </article>`;
  }

  function renderContinuousEntry(entry, position = 0) {
    if (entry?.type === "sponsor") return renderContinuousSponsorCard(entry, position);
    if (entry?.type === "video") return renderContinuousVideoCard(entry.video, position);
    return renderContinuousStoryCard(entry.story, position, Boolean(entry?.forceVideo));
  }

  function czsFlowEngine() {
    return window.CZSFlowEngine || {
      classifyStory(story = {}) {
        const text = storySignalText(story);
        const local = /cruzeiro do sul|vale do jurua|vale do juru[aá]|juru[aá]|mancio lima|m[âa]ncio lima|rodrigues alves|porto walter|marechal thaumaturgo/i.test(text);
        const rioBranco = /rio branco|aleac|governo do acre|capital/i.test(text);
        const purus = /purus|sena madureira|manoel urbano|santa rosa/i.test(text);
        const brasil = /brasil|nacional|governo federal|pol[ií]cia federal|pf\b|inss|receita federal/i.test(text);
        const police = /pol[ií]cia|pris[aã]o|crime|roubo|furto|opera[cç][aã]o|mandado|tr[aá]fico/i.test(text);
        const region = local ? "Vale do Juruá" : rioBranco ? "Rio Branco" : purus ? "Vale do Purus" : brasil ? "Brasil" : "Geral orgânico";
        const regionId = local ? "vale-jurua" : rioBranco ? "rio-branco" : purus ? "vale-purus" : brasil ? "brasil" : "geral";
        const subsection = police
          ? (regionId === "rio-branco" ? "Polícia de Rio Branco" : regionId === "brasil" ? "Polícia do Brasil" : regionId === "vale-purus" ? "Polícia do Purus" : "Polícia do Juruá")
          : `Geral de ${region}`;
        return { regionId, region, regionShort: region, topic: police ? "police" : "general", subsection, organic: regionId === "geral", weight: 0 };
      },
      buildCzsFlowEntries(stories = [], options = {}) {
        return stories.slice(0, options.limit || 72).map((story) => ({ type: "story", story, flow: this.classifyStory(story) }));
      },
    };
  }

  function renderCzsFlowRegionHeader(entry = {}) {
    return `
      <article class="czs-flow-region-header" data-czs-flow-region="${esc(entry.regionId || "geral")}">
        <span>CZS Flow</span>
        <h3>${esc(entry.region || "Geral orgânico")}</h3>
        <p>Região com subeditorias próprias: polícia, política, serviço, comunidade, vídeos e contexto.</p>
      </article>`;
  }

  function renderCzsFlowSponsor(entry = {}, position = 0) {
    const ad = sponsorAdFor("feed", entry.adIndex || position);
    return `
      <article class="czs-flow-card czs-flow-sponsor" data-czs-flow-type="sponsor" data-v8-ad-id="${esc(ad.id)}">
        <a class="czs-flow-sponsor-media" href="${NORTE_SPONSOR_HREF}" target="_blank" rel="noopener">
          ${sponsorImageMarkup(ad)}
        </a>
        <div class="czs-flow-copy">
          <span class="czs-flow-kicker">Patrocinador no fluxo</span>
          <h3>Norte Ultra Fibra</h3>
          <p>Internet local entrando como anúncio nativo, sem virar notícia e sem quebrar a leitura.</p>
          <div class="actions">
            <a class="small-btn" href="${NORTE_SPONSOR_HREF}" target="_blank" rel="noopener">Contratar</a>
            <a class="small-btn ghost" href="divulgue.html">Anunciar aqui</a>
          </div>
        </div>
      </article>`;
  }

  function renderCzsFlowStory(entry = {}, position = 0) {
    const story = entry.story || {};
    const flow = entry.flow || story.flow || czsFlowEngine().classifyStory(story);
    const videoSrc = storyVideoUrl(story);
    const organic = entry.type === "organic" || flow.organic;
    const viral = entry.type === "viral" || flow.topic === "viral";
    const rss = entry.type === "rss";
    const size = position === 0 || position % 17 === 0 ? "feature" : videoSrc ? "video" : organic ? "organic" : "standard";
    return `
      <article class="news-card czs-flow-card czs-flow-${esc(flow.regionId)} czs-flow-topic-${esc(flow.topic)} czs-flow-size-${esc(size)}${organic ? " is-organic-insert" : ""}${viral ? " is-viral-insert" : ""}${rss ? " is-rss-fallback" : ""}${videoSrc ? " has-inline-video" : ""}" data-v8-slug="${esc(story.slug || "")}" data-czs-flow-region="${esc(flow.regionId)}" data-czs-flow-subsection="${esc(flow.subsection)}" data-czs-flow-type="${esc(entry.type || "story")}">
        <a href="${esc(v8Url(story))}" data-v8-slug="${esc(story.slug || "")}">
          ${storyFeedMediaMarkup(story)}
          <div class="czs-flow-copy">
            <div class="czs-flow-taxonomy">
              <span>${esc(flow.region)}</span>
              <b>${esc(flow.subsection)}</b>
            </div>
            <h3>${esc(story.title || "Notícia CZS")}</h3>
            <p>${esc(story.summary || story.subtitle || localImpact(story))}</p>
            <small>${rss ? "RSS aberto" : viral ? "@catalogo_czs_ • potencial viral" : esc(sourceName(story))} • ${esc(storyDate(story))} • ${readMin(story)} min</small>
          </div>
        </a>
        <div class="actions">
          <button class="small-btn ghost shareBtn" type="button" data-url="${esc(v8Url(story))}">Compartilhar</button>
          <a class="small-btn" href="${esc(v8Url(story))}" data-v8-slug="${esc(story.slug || "")}">Ler</a>
          ${viral ? `<a class="small-btn ghost" href="${SOCIAL_INSTAGRAM}" target="_blank" rel="noopener">Ver Instagram</a>` : ""}
          <button class="small-btn ghost reportBtn" type="button">Informar erro</button>
        </div>
      </article>`;
  }

  function renderCzsFlowEntry(entry, position = 0) {
    if (entry?.type === "region-header") return renderCzsFlowRegionHeader(entry);
    if (entry?.type === "sponsor") return renderCzsFlowSponsor(entry, position);
    return renderCzsFlowStory(entry, position);
  }

  function installCzsRegionalFlow() {
    if ($("#czsRegionalFlow")) return;
    const legacyFeed = $("#feed");
    if (!legacyFeed?.parentElement) return;
    const protectedHeroSlugs = new Set(heroStories.slice(0, 4).map((story) => story.slug).filter(Boolean));
    let storiesForFlow = allStories
      .filter((story) => story?.slug && bySlug.has(story.slug))
      .filter((story) => !protectedHeroSlugs.has(story.slug))
      .sort((a, b) => storyPriorityScore(b) - storyPriorityScore(a) || storyTimestamp(b) - storyTimestamp(a))
      .slice(0, 160);
    if (storiesForFlow.length < 12) {
      storiesForFlow = allStories
        .filter((story) => story?.slug && bySlug.has(story.slug))
        .filter((story) => !protectedHeroSlugs.has(story.slug))
        .filter((story) => story?.title || story?.summary || story?.subtitle)
        .sort((a, b) => storyPriorityScore(b) - storyPriorityScore(a) || storyTimestamp(b) - storyTimestamp(a))
        .slice(0, 160);
    }
    let entries = czsFlowEngine().buildCzsFlowEntries(storiesForFlow, {
      limit: 112,
      blockSize: 4,
      sponsorEvery: 8,
    });
    if (!entries.length) return;

    legacyFeed.id = "feedLegacy";
    legacyFeed.hidden = true;
    legacyFeed.setAttribute("aria-hidden", "true");

    const section = document.createElement("section");
    section.id = "feed";
    section.className = "section czs-flow-section";
    section.innerHTML = `
      <div class="section-head czs-flow-head">
        <div class="section-kicker">CZS Flow</div>
        <nav class="czs-flow-nav" aria-label="Ordem editorial do fluxo">
          <span>Destaques</span><span>Cruzeiro</span><span>Juruá</span><span>Rio Branco</span><span>Purus</span><span>Brasil</span><span>Geral</span>
        </nav>
        <div class="czs-flow-head-actions">
          <a class="small-btn" href="${SOCIAL_INSTAGRAM}" target="_blank" rel="noopener">Instagram</a>
          <a class="small-btn ghost" href="/downloads/catalogo-czs-android.apk" download>App Android</a>
        </div>
      </div>
      <div class="czs-flow-grid" id="czsFlowGrid"></div>
      <button class="btn ghost czs-flow-more" type="button" data-czs-flow-more>Carregar mais regiões</button>
      <div class="czs-flow-sentinel" id="czsFlowSentinel" aria-hidden="true"></div>`;
    legacyFeed.parentElement.insertBefore(section, legacyFeed);

    const grid = $("#czsFlowGrid", section);
    const more = $("[data-czs-flow-more]", section);
    const batchSize = 20;
    let index = 0;
    let rssOffset = 0;
    const paint = () => {
      let slice = entries.slice(index, index + batchSize);
      index += slice.length;
      if (!slice.length) {
        const rssBuilder = czsFlowEngine().buildRssFallbackEntries;
        slice = typeof rssBuilder === "function"
          ? rssBuilder(storiesForFlow, { offset: rssOffset, limit: batchSize })
          : [];
        rssOffset += slice.length;
      }
      if (!slice.length) return;
      grid.insertAdjacentHTML("beforeend", slice.map((entry, itemIndex) => renderCzsFlowEntry(entry, index - slice.length + itemIndex)).join(""));
      refreshVideoFrames(grid);
      startInlineVideoPreviews(grid);
      bindDynamicFlowActions(grid);
      window.__czsFlowAudit = {
        version: "20260717-czs-flow-v9",
        total: entries.length,
        loaded: index,
        rssLoaded: rssOffset,
        regions: entries.reduce((acc, entry) => {
          const key = entry.regionId || entry.flow?.regionId || entry.story?.flow?.regionId || entry.story?.category || entry.type;
          acc[key] = (acc[key] || 0) + 1;
          return acc;
        }, {}),
        hasSponsor: entries.some((entry) => entry.type === "sponsor"),
        hasOrganic: entries.some((entry) => entry.type === "organic"),
        hasViral: entries.some((entry) => entry.type === "viral"),
        exampleSubsections: entries.map((entry) => entry.flow?.subsection || entry.story?.flow?.subsection).filter(Boolean).slice(0, 12),
      };
      if (index >= entries.length) {
        more.textContent = "Carregar RSS aberto";
        $("#czsFlowSentinel", section).textContent = "RSS aberto pronto para continuar. Para ver o rodapé, use o botão fixo Rodapé.";
      }
    };

    window.__czsLoadAllRegionalFlow = () => {
      let guard = 0;
      while (index < entries.length && guard < 100) {
        paint();
        guard += 1;
      }
      if (index >= entries.length && guard < 100) paint();
    };
    more?.addEventListener("click", paint);
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver((observed) => {
        if (observed.some((item) => item.isIntersecting)) paint();
      }, { rootMargin: "520px 0px" });
      observer.observe($("#czsFlowSentinel", section));
    }
    paint();
  }

  function bindDynamicFlowActions(root = document) {
    $$(".czs-flow-card .shareBtn", root).forEach((button) => {
      if (button.dataset.czsBound === "1") return;
      button.dataset.czsBound = "1";
      button.addEventListener("click", (event) => {
        event.preventDefault();
        navigator.clipboard?.writeText(button.dataset.url || location.href);
        toast("Link copiado");
      });
    });
    $$(".czs-flow-card .reportBtn", root).forEach((button) => {
      if (button.dataset.czsBound === "1") return;
      button.dataset.czsBound = "1";
      button.addEventListener("click", (event) => {
        event.preventDefault();
        toast("Aviso enviado para a redação");
      });
    });
  }

  function installFooterOnlyByButtonGate() {
    document.body.classList.add("czs-footer-gated");
    document.body.classList.remove("czs-footer-unlocked");
    const footer = $("#fullSiteFooter");
    footer?.classList.remove("revealed");
    const legacyButton = $("#footerJumpFloat");
    if (legacyButton) {
      legacyButton.hidden = true;
      legacyButton.setAttribute("aria-hidden", "true");
      legacyButton.classList.remove("czs-footer-gate-button");
    }
    let button = $("#czsFooterGateButton");
    if (!button) {
      button = document.createElement("button");
      button.id = "czsFooterGateButton";
      button.type = "button";
      document.body.appendChild(button);
    }
    button.hidden = false;
    button.removeAttribute("aria-hidden");
    button.className = "footer-jump-float czs-footer-gate-button czs-footer-gate-primary";
    button.classList.add("czs-footer-gate-button");
    button.innerHTML = `<span>Rodapé</span>`;
    button.title = "O CZS é um site de scroll infinito: o rodapé completo só aparece por este botão.";
    button.setAttribute("aria-label", "Abrir rodapé completo do site de scroll infinito. O final da página só aparece por este botão.");
    const unlock = (event) => {
      event?.preventDefault?.();
      event?.stopImmediatePropagation?.();
      document.body.classList.add("czs-footer-unlocked");
      footer?.classList.add("revealed");
      setTimeout(() => footer?.scrollIntoView({ behavior: "smooth", block: "start" }), 30);
      window.__czsFooterGateAudit = { unlocked: true, mode: "button-only", at: new Date().toISOString() };
    };
    ["czsFooterGateButton", "footerJumpTop", "footerJumpInline", "footerJumpFeed", "footerJumpBtn"].forEach((id) => {
      const node = document.getElementById(id);
      if (!node || node.dataset.czsFooterGateBound === "1") return;
      node.dataset.czsFooterGateBound = "1";
      node.addEventListener("click", unlock, { capture: true });
    });
    button.onclick = unlock;
    window.__czsFooterGateAudit = { unlocked: false, mode: "button-only" };
  }

  function renderContinuousNewsScroll() {
    $("#v8ContinuousScroll")?.remove();
    const footer = $("#fullSiteFooter");
    if (!footer?.parentElement) return;
    const protectedHeroSlugs = new Set(heroStories.slice(0, 3).map((story) => story.slug).filter(Boolean));
    const sourceStories = balancedPriorityStories(allStories
      .filter((story) => story?.slug && bySlug.has(story.slug))
      .filter((story) => !protectedHeroSlugs.has(story.slug))
      .sort((a, b) => storyPriorityScore(b) - storyPriorityScore(a) || storyTimestamp(b) - storyTimestamp(a)));
    // CZS 2026-11-09 — fluxo continuo tipo MSN: o acervo inteiro entra no scroll,
    // carregado em lotes conforme o leitor desce a pagina.
    const source = dynamicFeedEntries(sourceStories, Math.max(600, sourceStories.length));
    if (!source.length) return;
    let index = 0;
    const batchSize = 12;
    const section = document.createElement("section");
    section.id = "v8ContinuousScroll";
    section.className = "section v8-continuous-scroll";
    section.innerHTML = `
      <div class="section-head">
        <div>
          <div class="section-kicker">Mais notícias</div>
          <h2>Continue rolando</h2>
          <p>O acervo completo do CZS carrega conforme você desce: quanto mais rola, mais notícias aparecem. O mapa da página fica no rodapé.</p>
        </div>
      </div>
      <div class="v8-continuous-grid" id="v8ContinuousGrid"></div>
      <button class="btn ghost v8-continuous-more" type="button" data-v8-continuous-more>Carregar mais</button>
      <div class="v8-continuous-sentinel" id="v8ContinuousSentinel" aria-hidden="true"></div>`;
    footer.parentElement.insertBefore(section, footer);
    const grid = $("#v8ContinuousGrid", section);
    const more = $("[data-v8-continuous-more]", section);
    const paint = () => {
      const slice = source.slice(index, index + batchSize);
      index += slice.length;
      grid.insertAdjacentHTML("beforeend", slice.map((entry, itemIndex) => renderContinuousEntry(entry, index - slice.length + itemIndex)).join(""));
      refreshVideoFrames(grid);
      startInlineVideoPreviews(grid);
      window.__czsPriorityAudit = {
        version: V8_BOOT_VERSION,
        total: source.length,
        loaded: index,
        themes: source.reduce((acc, entry) => {
          const key = entry.type === "video" ? "video" : entry.type === "sponsor" ? "sponsor" : storyTheme(entry.story).id;
          acc[key] = (acc[key] || 0) + 1;
          return acc;
        }, {}),
        videos: source.filter((entry) => entry.type === "video" || (entry.story && storyVideoUrl(entry.story))).length,
        rule: "impacto > urgencia > proximidade > interesse > curiosidade",
      };
      if (index >= source.length) {
        more.hidden = true;
        $("#v8ContinuousSentinel", section).textContent = "Rodapé completo abaixo.";
      }
    };
    window.__v8LoadAllContinuousNews = () => {
      let guard = 0;
      while (index < source.length && guard < 100) {
        paint();
        guard += 1;
      }
    };
    more?.addEventListener("click", paint);
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) paint();
        if (index >= source.length) observer.disconnect();
      }, { rootMargin: "520px 0px" });
      observer.observe($("#v8ContinuousSentinel", section));
    }
    paint();
  }

  function renderSponsorFooterPromo() {
    $("#v8SponsorFooterPromo")?.remove();
    const footer = $("#fullSiteFooter");
    if (!footer?.parentElement) return;
    const ad = sponsorAdFor("footer", 0);
    footer.insertAdjacentHTML("beforebegin", `
      <section class="section v8-sponsor-footer-promo" id="v8SponsorFooterPromo" aria-label="Promoção Norte Ultra Fibra" data-v8-ad-id="${esc(ad.id)}" data-v8-ad-format="${esc(ad.format)}">
        <a class="v8-sponsor-footer-media" href="${NORTE_SPONSOR_HREF}" target="_blank" rel="noopener" aria-label="Contratar Norte Ultra Fibra pelo WhatsApp">
          ${sponsorImageMarkup(ad)}
        </a>
        <div class="v8-sponsor-footer-actions">
          <span>Patrocinador oficial</span>
          <b>Norte Ultra Fibra</b>
          <a class="small-btn" href="${NORTE_SPONSOR_HREF}" target="_blank" rel="noopener">Contratar internet</a>
        </div>
      </section>`);
  }

  function positionPublicModulesBeforeContinuous() {
    const footer = $("#fullSiteFooter");
    const agents = $("#cheffeCallEditor");
    if (!footer?.parentElement || !agents) return;
    footer.parentElement.insertBefore(agents, footer);
  }

  function installContextSideRail() {
    if ($("#v8ContextRail")) return;
    const rail = document.createElement("aside");
    rail.id = "v8ContextRail";
    rail.className = "v8-context-rail";
    rail.setAttribute("aria-label", "Informações rápidas do CZS");
    const restore = document.createElement("button");
    restore.id = "v8ContextRailRestore";
    restore.className = "v8-context-restore";
    restore.type = "button";
    restore.innerHTML = `${iconSvg("trend")}<span>Info</span>`;
    restore.setAttribute("aria-label", "Abrir informações rápidas");
    const betCta = document.createElement("a");
    betCta.id = "v8BetRailCTA";
    betCta.className = "v8-bet-cta-float";
    betCta.href = "pubpaid.html";
    betCta.innerHTML = `${iconSvg("pool")}<span>Conhecer PubPaid</span>`;
    betCta.setAttribute("aria-label", "Conhecer o PubPaid");
    rail.innerHTML = `
      <button class="v8-context-close" type="button" aria-label="Fechar informações rápidas">×</button>
      <details open>
        <summary>Hashtags do dia</summary>
        <div class="v8-tag-cloud">
          <a href="#feed">#CruzeiroDoSul</a>
          <a href="#servicos">#ValeDoJuruá</a>
          <a href="#areaJovem">#AgendaDoAcre</a>
          <a href="#videos">#TVCZS</a>
          <a href="#galeriaFotos">#GaleriaCZS</a>
        </div>
      </details>
      <details>
        <summary>Mercado rápido</summary>
        <div class="v8-market-list">
          <span><b>Dólar</b><small>conectar API</small></span>
          <span><b>Ibovespa</b><small>conectar API</small></span>
          <span><b>Bitcoin</b><small>conectar API</small></span>
          <span><b>Ações BR</b><small>fechamento/alertas</small></span>
        </div>
      </details>
      <details>
        <summary>Agenda e jovem</summary>
        <div class="v8-market-list">
          <a href="#areaJovem">Shows do Acre</a>
          <a href="#areaJovem">Animes e games</a>
          <a href="#areaJovem">Filmes e TV</a>
          <a href="pubpaid.html">Conhecer PubPaid</a>
        </div>
      </details>`;
    document.body.appendChild(rail);
    document.body.appendChild(betCta);
    document.body.appendChild(restore);
    const setClosed = (closed) => {
      rail.classList.toggle("is-closed", closed);
      restore.classList.toggle("is-visible", closed);
      safeSetItem("czs-v8-context-rail-closed", closed ? "1" : "0");
    };
    rail.querySelector(".v8-context-close")?.addEventListener("click", () => {
      setClosed(true);
    });
    restore.addEventListener("click", () => setClosed(false));
    setClosed(true);
  }

  function installSalesLanding() {
    if ($("#v8SalesPortal")) return;
    const search = $(".search");
    const footerMapButton = $("#footerJumpTop");
    if (!$("#v8SalesOpenNearSearch")) {
      const button = document.createElement("button");
      button.id = "v8SalesOpenNearSearch";
      button.className = "chip v8-sales-search-btn";
      button.type = "button";
      button.innerHTML = `${iconSvg("bag")}<span>Oportunidade para vc e sua empresa</span>`;
      if (footerMapButton) {
        footerMapButton.insertAdjacentElement("afterend", button);
      } else if (search) {
        search.insertAdjacentElement("afterend", button);
      }
    }

    const portal = document.createElement("section");
    portal.id = "v8SalesPortal";
    portal.className = "v8-sales-portal";
    portal.hidden = true;
    portal.setAttribute("aria-label", "Página comercial do Catálogo CZS");
    portal.innerHTML = `
      <button class="v8-sales-close" type="button" aria-label="Fechar página comercial">×</button>
      <div class="v8-sales-intro">
        <img src="${RAYL_POSES.chatPresent}" alt="Raiane apresentando ofertas do CZS">
        <div>
          <span>Oportunidade para vc e sua empresa</span>
          <h2>O CZS leva sua marca para o Vale do Juruá</h2>
          <p>Notícia, serviço, galeria, TV vertical, pesquisa e atendimento comercial em uma experiência só.</p>
          <button type="button" class="v8-sales-enter">Ver oportunidades</button>
        </div>
      </div>
      <div class="v8-sales-page">
        <header>
          <img src="${BRAND_HORIZONTAL}" alt="Catálogo CZS">
          <div>
            <h2>Oportunidade para vc e sua empresa</h2>
            <p>Presença local, formatos de mídia e próximos passos de venda para marcas do Vale do Juruá.</p>
          </div>
        </header>
        <div class="v8-sales-metrics">
          <article><b>${esc(String(DATA.archiveTotal || allStories.length))}</b><span>notícias no arquivo</span></article>
          <article><b>${esc(String(new Set(allStories.map(sourceName)).size))}</b><span>fontes monitoradas</span></article>
          <article><b>9:16</b><span>TV vertical e stories</span></article>
          <article><b>24h</b><span>presença diária local</span></article>
        </div>
        <div class="v8-sales-offers">
          ${defaultCommercialCampaigns().map((item) => `
            <article>
              <span>${esc(item.size)}</span>
              <b>${esc(item.title)}</b>
              <p>${esc(item.text)}</p>
              <a href="${esc(item.href)}" target="_blank" rel="noopener">Pedir proposta</a>
            </article>`).join("")}
        </div>
        <div class="v8-sales-flow">
          <b>Como vender melhor no CZS</b>
          <span>1. Escolha o formato</span>
          <span>2. Envie foto/texto</span>
          <span>3. Publicamos com card, legenda, TV ou anúncio</span>
          <span>4. A equipe acompanha resultados e ajustes</span>
        </div>
      </div>`;
    document.body.appendChild(portal);
    const open = () => {
      portal.hidden = false;
      portal.classList.add("is-on", "is-intro");
      document.body.classList.add("v8-sales-open");
      setTimeout(() => portal.classList.add("is-ready"), 1450);
    };
    const close = () => {
      portal.classList.remove("is-on", "is-intro", "is-ready");
      document.body.classList.remove("v8-sales-open");
      setTimeout(() => { portal.hidden = true; }, 220);
    };
    $("#v8SalesOpenNearSearch")?.addEventListener("click", open);
    portal.querySelector(".v8-sales-enter")?.addEventListener("click", () => portal.classList.add("is-ready"));
    portal.querySelector(".v8-sales-close")?.addEventListener("click", close);
  }

  function watchMutations() {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === 1) {
            remapLegacyLinks(node);
            sanitizePublicCopy(node);
            installGlobalReviewButtons(node);
            refreshVideoFrames(node);
          }
        });
      });
    });
    observer.observe(document.body, { childList: true, characterData: true, subtree: true });
  }

  function handleHash() {
    const hash = location.hash || "";
    if (hash.startsWith("#noticia=")) {
      const slug = decodeURIComponent(hash.replace("#noticia=", ""));
      if (bySlug.has(slug)) openReader(slug, false);
      return;
    }
    const directTargets = new Set([
      "#galeriaFotos",
      "#videos",
      "#feed",
      "#latestThreeColumns",
      "#areaJovem",
      "#comunidade",
      "#servicos",
      "#monetizacao",
      "#newsletter",
      "#apoioLocal",
      "#arquivoArtigoSystem",
      "#fullSiteFooter",
    ]);
    if (!directTargets.has(hash)) return;
    const feedTargets = new Set(["#feed", "#latestThreeColumns"]);
    const shouldPauseLegacyFeed = !feedTargets.has(hash);
    document.body.dataset.v8HashJumping = shouldPauseLegacyFeed ? "1" : "0";
    const sentinel = $("#feedSentinel");
    if (sentinel) {
      sentinel.style.display = shouldPauseLegacyFeed ? "none" : "";
    }
    const jump = () => {
      const target = $(hash);
      if (target) target.scrollIntoView({ block: "start", behavior: "auto" });
    };
    [80, 420, 1100, 1800].forEach((delay) => setTimeout(jump, delay));
    setTimeout(() => {
      if (document.body.dataset.v8HashJumping === "1") {
        delete document.body.dataset.v8HashJumping;
      }
    }, 2600);
  }

  function enhanceIntroParallax() {
    const loader = $("#cinematicLoader");
    window.addEventListener("pointermove", (event) => {
      const mx = (event.clientX / Math.max(1, window.innerWidth)) - 0.5;
      const my = (event.clientY / Math.max(1, window.innerHeight)) - 0.5;
      if (loader) {
        loader.style.setProperty("--v8-mx", mx.toFixed(3));
        loader.style.setProperty("--v8-my", my.toFixed(3));
        loader.style.setProperty("--v8-mx-px", `${(mx * 28).toFixed(2)}px`);
        loader.style.setProperty("--v8-my-px", `${(my * 22).toFixed(2)}px`);
        loader.style.setProperty("--v8-mx-neg-px", `${(mx * -28).toFixed(2)}px`);
        loader.style.setProperty("--v8-my-neg-px", `${(my * -22).toFixed(2)}px`);
        loader.style.setProperty("--v8-mx-soft-px", `${(mx * 12).toFixed(2)}px`);
        loader.style.setProperty("--v8-my-soft-px", `${(my * 10).toFixed(2)}px`);
      }
      document.body.style.setProperty("--v8-page-mx", mx.toFixed(3));
      document.body.style.setProperty("--v8-page-my", my.toFixed(3));
    }, { passive: true });
    const updateScrollParallax = () => {
      document.body.style.setProperty("--v8-page-parallax", `${Math.min(window.scrollY, 900)}px`);
    };
    window.addEventListener("scroll", updateScrollParallax, { passive: true });
    updateScrollParallax();
  }

  function installDensityToggle() {
    const button = $("#densityBtn");
    if (!button || button.dataset.v8DensityReady === "1") return;
    button.dataset.v8DensityReady = "1";
    button.onclick = null;
    const apply = (mode) => {
      const compact = mode === "compact";
      document.body.classList.toggle("compact", compact);
      button.classList.toggle("is-active", compact);
      button.setAttribute("aria-pressed", compact ? "true" : "false");
      button.innerHTML = `<span class="v8-chip-glyph">${iconSvg(compact ? "home" : "grid")}</span><span>${compact ? "Modo aberto" : "Modo compacto"}</span>`;
    };
    let storedMode = "open";
    try {
      storedMode = localStorage.getItem(DENSITY_MODE_KEY) === "compact" ? "compact" : "open";
    } catch (_) {
      storedMode = "open";
    }
    apply(storedMode);
    button.addEventListener("click", (event) => {
      event.preventDefault();
      const next = document.body.classList.contains("compact") ? "open" : "compact";
      safeSetItem(DENSITY_MODE_KEY, next);
      apply(next);
      toast(next === "compact" ? "Modo compacto ligado" : "Modo aberto ligado");
    });
  }

  function sanitizePublicCopy(root = document.body) {
    const replacements = [
      [/Chefe Call/g, "Cheffe Call"],
      [/Sincronizar online/g, "Atualizar notícias"],
      [/Arquivo online:/g, "Arquivo CZS:"],
      [/amostra carregada:/g, "amostra local:"],
      [/Infinite scroll:/g, "Leitura contínua:"],
      [/Carregar até o rodapé/g, ""],
      [/Ir ao rodapé/g, ""],
      [/Abrir arquivo completo/g, "Ver arquivo"],
      [/Abrir galeria online/g, "Ver galeria"],
      [/Abrir no online/g, "Ler"],
      [/Ler no V8/g, "Ler"],
      [/Ler em 1 minuto/g, "Ler"],
      [/Enviar correção/g, "Enviar para revisão"],
      [/Mais compacto/g, "Modo compacto"],
      [/Festas & Social/g, "Cultura & Social"],
      [/Divulgue/g, "Anuncie"],
      [/Preparar card/g, "Gerar chamada"],
      [/Triar/g, "Priorizar"],
      [/Acionar escritório/g, "Acionar equipe"],
      [/Jogos CZS/g, "Conhecer PubPaid"],
      [/jogos CZS/g, "venha apostar"],
      [/Pesquisa e jogos/g, "Pesquisas políticas e dados"],
      [/pesquisa e jogos/g, "pesquisas políticas e dados"],
      [/Catálogo CZS acompanha sua leitura/g, "Continue pelo CZS"],
      [/\d+\s+de\s+\d+\s+mat[eé]rias carregadas\.\s*O mini rodap[eé]\s+fica no canto enquanto o feed continua\.?/gi, "Mapa, notícias e serviços sempre à mão."],
      [/O mini rodap[eé]\s+fica no canto enquanto o feed continua\.?/gi, "Mapa, notícias e serviços sempre à mão."],
    ];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent || /SCRIPT|STYLE|NOSCRIPT/.test(parent.tagName)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((node) => {
      let text = node.nodeValue;
      replacements.forEach(([pattern, value]) => {
        text = text.replace(pattern, value);
      });
      if (text !== node.nodeValue) node.nodeValue = text;
    });
    const input = $("#searchInput");
    if (input) input.setAttribute("placeholder", "Buscar notícia, bairro ou serviço");
    trimRedundantCopy(root);
  }

  function firstFoldReady() {
    const foldSelectors = [
      ".brand img",
      ".loader-logo",
      "#leadStory img",
      "#heroSide img",
      "#latestThreeColumns img",
    ];
    const images = foldSelectors
      .flatMap((selector) => $$(selector))
      .filter((img, index, list) => img?.src && list.indexOf(img) === index)
      .slice(0, 14);
    const imagePromises = images.map((img) => {
      if (img.complete && img.naturalWidth > 0) return Promise.resolve();
      if (img.decode) return img.decode().catch(() => {});
      return new Promise((resolve) => {
        img.addEventListener("load", resolve, { once: true });
        img.addEventListener("error", resolve, { once: true });
      });
    });
    const fontPromise = document.fonts?.ready?.catch?.(() => {}) || Promise.resolve();
    return Promise.race([
      Promise.allSettled([fontPromise, ...imagePromises]),
      new Promise((resolve) => setTimeout(resolve, 5200)),
    ]);
  }

  function refreshAppShellCache() {
    const firstStories = heroStories.slice(0, 5).map((story) => imgFor(story)).filter(Boolean);
    const assetUrls = [
      location.href.split("#")[0],
      document.currentScript?.src,
      ...Array.from(document.querySelectorAll('link[rel="stylesheet"]')).map((link) => link.href),
      BRAND_INTRO,
      BRAND_HORIZONTAL,
      BRAND_ICON,
      INTRO_VIDEO,
      ...AYLLA_LOADER_POSES.map(([src]) => src),
      RAYL_POSES.seatedFeature,
      RAYL_POSES.fullWave,
      RAYL_POSES.fullPoint,
      RAYL_POSES.propsPeek,
      ...REAL_PHOTO_POOL.slice(0, 6),
      ...firstStories,
    ].filter(Boolean);

    const lastBootVersion = localStorage.getItem("czs-v8-boot-version") || "";
    const versionChanged = lastBootVersion !== V8_BOOT_VERSION;

    const cacheClear = versionChanged && window.caches?.keys
      ? caches.keys()
        .then((keys) => Promise.all(keys.filter((key) => /v8|prototype|catalogo|czs/i.test(key)).map((key) => caches.delete(key))))
        .catch(() => {})
      : Promise.resolve("cache-current");

    const serviceWorkerRefresh = navigator.serviceWorker?.getRegistrations
      ? navigator.serviceWorker.getRegistrations()
        .then((regs) => Promise.all(regs.map((reg) => reg.update().catch(() => {}))))
        .catch(() => {})
      : Promise.resolve();

    const authSessionRefresh = apiFetchJson(API.authSession, { timeout: 4000 })
      .then((result) => {
        const payload = result.payload || {};
        localStorage.setItem(
          "czs-v8-boot-authenticated",
          result.ok && payload.authenticated ? "server-authenticated" : "guest"
        );
        localStorage.setItem("czs-v8-boot-auth-session-at", new Date().toISOString());
        return result;
      })
      .catch((error) => {
        localStorage.setItem("czs-v8-boot-authenticated", "session-unavailable");
        localStorage.setItem("czs-v8-boot-auth-error", error?.message || "auth session unavailable");
      });

    const fetches = assetUrls.slice(0, versionChanged ? 12 : 6).map((url) =>
      fetch(url, {
        cache: versionChanged ? "reload" : "force-cache",
        credentials: "same-origin",
        mode: /^https?:\/\//i.test(url) && !String(url).startsWith(location.origin) ? "no-cors" : "same-origin",
      }).catch(() => {})
    );

    localStorage.setItem("czs-v8-boot-version", V8_BOOT_VERSION);
    localStorage.setItem("czs-v8-boot-cache-refreshed-at", new Date().toISOString());

    return Promise.allSettled([cacheClear, serviceWorkerRefresh, authSessionRefresh, ...fetches]).then((results) => {
      const loaded = results.filter((item) => item.status === "fulfilled").length;
      localStorage.setItem("czs-v8-site-weight-profile", JSON.stringify({
        version: V8_BOOT_VERSION,
        refreshedAt: new Date().toISOString(),
        assetCount: assetUrls.length,
        preloadCount: fetches.length,
        completedTasks: loaded,
        mode: versionChanged ? "intro-version-refresh" : "intro-fast-cache",
      }));
      return results;
    });
  }

  function startLoaderAssistantLife(loader) {
    const card = $(".v8-loader-welcome", loader);
    const img = $("[data-loader-aylla]", loader);
    const text = $(".v8-loader-copy span", loader);
    if (!card || !img || card.dataset.poseLife === "1") return () => {};
    card.dataset.poseLife = "1";
    let index = 0;
    const applyPose = (poseIndex) => {
      const [src, message, pose] = AYLLA_LOADER_POSES[poseIndex % AYLLA_LOADER_POSES.length];
      card.dataset.pose = pose;
      card.classList.remove("is-changing");
      requestAnimationFrame(() => {
        card.classList.add("is-changing");
        window.setTimeout(() => card.classList.remove("is-changing"), 420);
      });
      img.src = src;
      img.alt = `Raiane em pose ${pose}`;
      if (text) text.textContent = message;
    };
    applyPose(0);
    const timer = window.setInterval(() => {
      index += 1;
      applyPose(index);
    }, 920);
    return () => {
      window.clearInterval(timer);
      card.classList.remove("is-changing");
      delete card.dataset.poseLife;
    };
  }

  function runCinematicIntro() {
    const loader = $("#cinematicLoader");
    const fill = $("#progressFill");
    const text = $("#progressText");
    if (!loader || !fill || !text || window.__czsV8IntroControlled) return;
    const params = new URLSearchParams(window.location.search || "");
    const introRequested = params.get("forceIntro") === "1" || params.get("intro") === "1";
    const forceIntro = introRequested;
    const today = new Date().toLocaleDateString("en-CA", { timeZone: "America/Rio_Branco" });
    const skipIntro = params.get("skipIntro") === "1";
    let seenIntro = false;
    try {
      seenIntro = localStorage.getItem(INTRO_DAILY_KEY) === today;
    } catch (_) {
      seenIntro = false;
    }
    window.__czsV8IntroControlled = true;
    if ((seenIntro && !forceIntro) || skipIntro) {
      if (skipIntro) {
        try {
          sessionStorage.setItem(INTRO_SESSION_KEY, V8_BOOT_VERSION);
          sessionStorage.setItem(ENTRY_POPUP_SESSION_KEY, V8_BOOT_VERSION);
        } catch (_) {}
      }
      loader.classList.add("done");
      loader.hidden = true;
      loader.setAttribute("aria-hidden", "true");
      loader.style.pointerEvents = "none";
      document.body.classList.remove("v8-intro-running");
      releaseIntroLock();
      if (forceIntro || params.get("forcePopup") === "1" || params.get("popup") === "1") {
        setTimeout(showEntryPopup, 240);
      }
      return;
    }
    document.body.classList.add("v8-intro-running");
    document.documentElement.classList.remove("czs-intro-release");
    document.documentElement.classList.add("czs-intro-lock");
    loader.classList.remove("done", "v8-intro-exit");
    loader.hidden = false;
    loader.style.pointerEvents = "";
    loader.setAttribute("aria-hidden", "false");
    loader.dataset.stage = "swarm";

    let started = performance.now();
    const audioHoldAfterStartMs = 4000;
    const audioFallbackDurationMs = 5700;
    const puzzleTransitionMs = 1000;
    const fullSequenceMs = 8800;
    let finished = false;
    let foldReady = false;
    let shellReady = false;
    let stopAssistantLife = () => {};
    firstFoldReady().then(() => {
      foldReady = true;
    });
    refreshAppShellCache().then(() => {
      shellReady = true;
    });
    const doneGuard = window.setInterval(() => {
      if (!finished) loader.classList.remove("done");
    }, 90);

    const status = $(".v8-loader-status", loader);
    const introVideo = $(".v8-loader-video", loader);
    const introVideoScene = $(".v8-loader-video-scene", loader);
    const introVideoLabel = $(".v8-loader-video-label", loader);
    const introVoice = $(".v8-loader-voice", loader);
    const earlyIntroMedia = window.__czsIntroMedia && window.__czsIntroMedia.video === introVideo ? window.__czsIntroMedia : (window.__czsIntroMedia = {
      video: introVideo || null,
      voice: introVoice || null,
      requestedAt: performance.now(),
      startedAt: 0,
      videoStarted: false,
      voiceStarted: !introVoice,
      videoEnded: false,
      voiceEnded: !introVoice,
      videoBlocked: false,
      voiceBlocked: false,
      audible: false,
      events: []
    });
    earlyIntroMedia.video = introVideo || earlyIntroMedia.video || null;
    earlyIntroMedia.voice = introVoice || earlyIntroMedia.voice || null;
    if (!Array.isArray(earlyIntroMedia.events)) earlyIntroMedia.events = [];
    let introVideoStarted = false;
    let introVoiceStarted = !introVoice;
    let introMediaAttempting = false;
    let introMediaStartedAt = 0;
    let introMediaEnded = false;
    let introMediaRetryArmed = false;
    let introMediaPrimed = false;
    let introMediaBlocked = false;
    let audioGateWaiting = false;
    let introLoadingReady = false;
    stopAssistantLife = startLoaderAssistantLife(loader);
    const setStatus = (message) => {
      if (status && status.textContent !== message) status.textContent = message;
    };
    const recordIntroMedia = (name, extra = {}) => {
      try {
        earlyIntroMedia.events.push(Object.assign({ name, at: Math.round(performance.now()) }, extra));
        if (earlyIntroMedia.events.length > 48) earlyIntroMedia.events.splice(0, earlyIntroMedia.events.length - 48);
      } catch (_) {}
    };

    const retryIntroMedia = () => {
      if (introMediaAttempting) return;
      introMediaRetryArmed = false;
      if (introVideoStarted && (introVoiceStarted || !introVoice)) return;
      recordIntroMedia("gesture-retry");
      startIntroMedia();
    };

    const handleIntroMediaGesture = (event) => {
      if (!introLoadingReady || finished || introVideoStarted) return;
      recordIntroMedia("visible-start-control");
      startIntroMedia();
    };

    const armIntroMediaRetry = () => {
      if (introMediaRetryArmed || (introVideoStarted && (introVoiceStarted || !introVoice))) return;
      introMediaRetryArmed = true;
      if (introVideoLabel) introVideoLabel.addEventListener("click", handleIntroMediaGesture, { capture: true });
      else introVideoScene?.addEventListener("click", handleIntroMediaGesture);
      window.addEventListener("keydown", retryIntroMedia, { once: true, capture: true });
    };

    const clearIntroMediaRetry = () => {
      window.removeEventListener("keydown", retryIntroMedia, { capture: true });
      introVideoScene?.removeEventListener("click", handleIntroMediaGesture);
      introVideoLabel?.removeEventListener("click", handleIntroMediaGesture, { capture: true });
    };

    const mediaNearEnd = (node) => Boolean(
      node &&
      Number.isFinite(node.duration) &&
      node.duration > 0 &&
      node.currentTime >= Math.max(0, node.duration - 0.12)
    );

    const syncIntroProof = () => {
      try {
        earlyIntroMedia.videoStarted = Boolean(earlyIntroMedia.videoStarted || introVideoStarted || (introVideo && !introVideo.paused && introVideo.currentTime > 0));
        earlyIntroMedia.voiceStarted = Boolean(earlyIntroMedia.voiceStarted || introVoiceStarted || (introVoice && !introVoice.paused && introVoice.currentTime > 0));
        earlyIntroMedia.videoEnded = Boolean(!introVideo || introVideo.ended || mediaNearEnd(introVideo));
        earlyIntroMedia.voiceEnded = Boolean(!introVoice || introVoice.ended || mediaNearEnd(introVoice));
        earlyIntroMedia.videoBlocked = Boolean(earlyIntroMedia.videoBlocked || (introMediaBlocked && !introVideoStarted));
        earlyIntroMedia.voiceBlocked = Boolean(earlyIntroMedia.voiceBlocked || (introMediaBlocked && Boolean(introVoice) && !introVoiceStarted));
        earlyIntroMedia.videoAudible = Boolean(introVideo && earlyIntroMedia.videoStarted && !introVideo.muted && introVideo.volume > 0 && !introVideo.paused);
        earlyIntroMedia.audible = earlyIntroMedia.videoAudible || Boolean(introVoice && earlyIntroMedia.voiceStarted && !introVoice.muted && introVoice.volume > 0 && !introVoice.paused);
        earlyIntroMedia.videoCurrentTime = introVideo ? Number(introVideo.currentTime || 0) : null;
        earlyIntroMedia.voiceCurrentTime = introVoice ? Number(introVoice.currentTime || 0) : null;
        earlyIntroMedia.videoPaused = introVideo ? Boolean(introVideo.paused) : true;
        earlyIntroMedia.voicePaused = introVoice ? Boolean(introVoice.paused) : true;
        earlyIntroMedia.videoReadyState = introVideo ? introVideo.readyState : 0;
        earlyIntroMedia.voiceReadyState = introVoice ? introVoice.readyState : 0;
        earlyIntroMedia.progress = loader.dataset.progress || "0";
        earlyIntroMedia.stage = loader.dataset.stage || "";
      } catch (_) {}
    };

    const syncIntroMediaState = () => {
      if (earlyIntroMedia) {
        introVideoStarted = introVideoStarted || Boolean(earlyIntroMedia.videoStarted);
        introVoiceStarted = introVoiceStarted || Boolean(earlyIntroMedia.voiceStarted);
        introMediaBlocked = introMediaBlocked || Boolean(earlyIntroMedia.videoBlocked || earlyIntroMedia.voiceBlocked);
        if (earlyIntroMedia.startedAt && !introMediaStartedAt) introMediaStartedAt = earlyIntroMedia.startedAt;
      }
      if (introVideo && !introVideo.paused && introVideo.currentTime > 0) introVideoStarted = true;
      if (introVoice && !introVoice.paused && introVoice.currentTime > 0) introVoiceStarted = true;
      const videoDone = !introVideo || introVideo.ended || mediaNearEnd(introVideo);
      const voiceRequired = Boolean(introVoice && introVoiceStarted && !introMediaBlocked);
      const voiceDone = !voiceRequired || introVoice.ended || mediaNearEnd(introVoice);
      introMediaEnded = Boolean(videoDone && voiceDone);
      syncIntroProof();
    };

    const markIntroMediaStarted = (kind) => {
      if (kind === "voice") {
        introVoiceStarted = true;
        introMediaBlocked = false;
      } else {
        introVideoStarted = true;
        audioGateWaiting = false;
        introMediaBlocked = false;
        earlyIntroMedia.videoBlocked = false;
        loader.classList.add("v8-video-playing");
      }
      introMediaAttempting = false;
      if (!introMediaStartedAt) introMediaStartedAt = earlyIntroMedia?.startedAt || performance.now();
      recordIntroMedia(`${kind}-started`, {
        videoTime: introVideo ? Number(introVideo.currentTime || 0) : null,
        voiceTime: introVoice ? Number(introVoice.currentTime || 0) : null,
        audible: Boolean(
          (introVideo && !introVideo.muted && introVideo.volume > 0) ||
          (introVoice && !introVoice.muted && introVoice.volume > 0)
        )
      });
      clearIntroMediaRetry();
      syncIntroMediaState();
    };

    const startIntroMedia = () => {
      syncIntroMediaState();
      if ((!introVideo && !introVoice) || introMediaAttempting || (introVideoStarted && (introVoiceStarted || !introVoice))) return;
      introMediaAttempting = true;
      recordIntroMedia("start-attempt");
      const attempts = [];
      const finishAttempt = () => {
        introMediaAttempting = false;
        syncIntroMediaState();
        if (introVideoStarted) clearIntroMediaRetry();
        else armIntroMediaRetry();
      };
      if (earlyIntroMedia?.start) {
        attempts.push(Promise.resolve(earlyIntroMedia.start()).then(() => {
          syncIntroMediaState();
        }).catch((error) => {
          introMediaBlocked = true;
          recordIntroMedia("early-start-blocked", { message: error && error.name ? error.name : "play-failed" });
        }));
      }
      if (introVideo && !introVideoStarted) {
        try {
          if (introVideo.ended || introVideo.currentTime > 0.12) introVideo.currentTime = 0;
          introVideo.preload = "auto";
          introVideo.autoplay = false;
          introVideo.muted = false;
          introVideo.volume = 1;
          introVideo.loop = false;
          introVideo.playsInline = true;
          introVideo.removeAttribute("autoplay");
          introVideo.removeAttribute("muted");
          introVideo.setAttribute("playsinline", "");
          introVideo.setAttribute("webkit-playsinline", "");
          attempts.push(Promise.resolve(introVideo.play?.()).then(() => {
            markIntroMediaStarted("video");
            recordIntroMedia("video-audible-play", {
              muted: Boolean(introVideo.muted),
              volume: Number(introVideo.volume || 0),
              currentTime: Number(introVideo.currentTime || 0)
            });
          }).catch((error) => {
            introVideoStarted = false;
            introMediaBlocked = true;
            audioGateWaiting = true;
            earlyIntroMedia.videoBlocked = true;
            try {
              introVideo.pause?.();
              introVideo.currentTime = 0;
              introVideo.muted = false;
              introVideo.volume = 1;
              introVideo.removeAttribute("muted");
            } catch (_) {}
            armIntroMediaRetry();
            recordIntroMedia("video-audio-blocked-waiting-gesture", { message: error && error.name ? error.name : "play-failed" });
          }));
        } catch (error) {
          introVideoStarted = false;
          introMediaBlocked = true;
          audioGateWaiting = true;
          earlyIntroMedia.videoBlocked = true;
          armIntroMediaRetry();
          recordIntroMedia("video-error", { message: error && error.name ? error.name : "play-error" });
        }
      }
      if (introVoice && !introVoiceStarted) {
        try {
          if (introVoice.ended || introVoice.currentTime > 0.12) introVoice.currentTime = 0;
          introVoice.preload = "auto";
          introVoice.autoplay = true;
          introVoice.loop = false;
          introVoice.muted = true;
          introVoice.volume = 0;
          introVoice.setAttribute("autoplay", "");
          introVoice.setAttribute("muted", "");
          attempts.push(Promise.resolve(introVoice.play?.()).then(() => {
            window.setTimeout(() => {
              try {
                introVoice.currentTime = 0;
                introVoice.muted = false;
                introVoice.volume = 1;
                introVoice.removeAttribute("muted");
              } catch (_) {}
              markIntroMediaStarted("voice");
              recordIntroMedia("voice-unmuted", {
                muted: Boolean(introVoice.muted),
                volume: Number(introVoice.volume || 0),
                currentTime: Number(introVoice.currentTime || 0)
              });
            }, 40);
          }).catch((error) => {
            introMediaBlocked = true;
            earlyIntroMedia.voiceBlocked = true;
            recordIntroMedia("voice-blocked", { message: error && error.name ? error.name : "play-failed" });
          }));
        } catch (error) {
          introMediaBlocked = true;
          earlyIntroMedia.voiceBlocked = true;
          recordIntroMedia("voice-error", { message: error && error.name ? error.name : "play-error" });
        }
      }
      Promise.allSettled(attempts).then(finishAttempt);
    };

    const primeIntroMedia = () => {
      if (introMediaPrimed) return;
      introMediaPrimed = true;
      recordIntroMedia("prime");
      if (earlyIntroMedia?.prime) {
        try {
          earlyIntroMedia.prime();
        } catch (_) {}
      }
      if (introVideo) {
        try {
          introVideo.preload = "auto";
          introVideo.autoplay = false;
          introVideo.muted = false;
          introVideo.volume = 1;
          introVideo.playsInline = true;
          introVideo.removeAttribute("autoplay");
          introVideo.removeAttribute("muted");
          introVideo.setAttribute("playsinline", "");
          introVideo.setAttribute("webkit-playsinline", "");
          if (!introVideoStarted && introVideo.readyState < 2) introVideo.load?.();
        } catch (_) {}
      }
      if (introVoice) {
        try {
          introVoice.preload = "auto";
          introVoice.autoplay = true;
          introVoice.muted = true;
          introVoice.volume = 0;
          introVoice.setAttribute("autoplay", "");
          introVoice.setAttribute("muted", "");
          if (!introVoiceStarted && introVoice.readyState < 2) introVoice.load?.();
        } catch (_) {}
      }
    };

    if (introVideo) {
      introVideo.addEventListener("play", () => {
        recordIntroMedia("video-event-play");
        markIntroMediaStarted("video");
      });
      introVideo.addEventListener("ended", () => {
        recordIntroMedia("video-ended", { currentTime: Number(introVideo.currentTime || 0) });
        syncIntroMediaState();
      }, { once: true });
    }
    if (introVoice) {
      introVoice.addEventListener("play", () => {
        recordIntroMedia("voice-event-play", { muted: Boolean(introVoice.muted), volume: Number(introVoice.volume || 0) });
      });
      introVoice.addEventListener("ended", () => {
        recordIntroMedia("voice-ended", { currentTime: Number(introVoice.currentTime || 0) });
        syncIntroMediaState();
      }, { once: true });
    }

    const ensurePuzzleCurtain = () => {
      let puzzle = $(".v8-intro-puzzle", loader);
      if (puzzle) return puzzle;
      puzzle = document.createElement("div");
      puzzle.className = "v8-intro-puzzle";
      puzzle.setAttribute("aria-hidden", "true");
      puzzle.innerHTML = Array.from({ length: 20 }, (_, index) => {
        const col = index % 5;
        const row = Math.floor(index / 5);
        const delay = (index * 34 + row * 24).toFixed(0);
        return `<span style="--i:${index};--x:${col};--y:${row};--delay:${delay}ms"></span>`;
      }).join("");
      loader.appendChild(puzzle);
      return puzzle;
    };

    const setProgress = (value) => {
      const p = Math.max(0, Math.min(100, Math.round(value)));
      fill.style.width = `${p}%`;
      text.textContent = `${p}%`;
      loader.dataset.progress = String(p);
      if (p < 24) loader.dataset.stage = "swarm";
      else if (p < 38) loader.dataset.stage = "collision";
      else if (p < 100) loader.dataset.stage = "collision";
      else loader.dataset.stage = "ready";
    };

    const finish = () => {
      if (finished) return;
      finished = true;
      window.clearInterval(doneGuard);
      stopAssistantLife();
      setProgress(100);
      setStatus("Tudo pronto. Montando o site.");
      loader.classList.remove("v8-video-playing");
      loader.dataset.stage = "puzzle";
      ensurePuzzleCurtain();
      recordIntroMedia("finish", {
        videoTime: introVideo ? Number(introVideo.currentTime || 0) : null,
        voiceTime: introVoice ? Number(introVoice.currentTime || 0) : null,
        audible: Boolean(
          (introVideo && !introVideo.muted && introVideo.volume > 0) ||
          (introVoice && !introVoice.muted && introVoice.volume > 0)
        )
      });
      syncIntroProof();
      document.body.classList.add("v8-intro-light-release", "v8-intro-handoff", "v8-intro-puzzle-active");
      if (introVideo) {
        try {
          introVideo.pause();
        } catch (_) {}
      }
      if (introVoice) {
        try {
          introVoice.pause();
        } catch (_) {}
      }
      releaseIntroLock();
      window.requestAnimationFrame(() => {
        loader.classList.add("v8-intro-exit");
      });
      setTimeout(() => {
        loader.classList.add("done");
        loader.setAttribute("aria-hidden", "true");
        loader.hidden = true;
        loader.style.pointerEvents = "none";
        document.body.classList.remove("v8-intro-running", "v8-intro-light-release", "v8-intro-handoff", "v8-intro-puzzle-active");
        try {
          sessionStorage.setItem(INTRO_SESSION_KEY, V8_BOOT_VERSION);
          localStorage.setItem(INTRO_DAILY_KEY, today);
        } catch (_) {}
        setTimeout(showEntryPopup, 240);
      }, puzzleTransitionMs + 80);
    };

    const tick = (now) => {
      const elapsed = now - started;
      let progress = 4;
      if (elapsed < 1500) {
        progress = 4 + (elapsed / 1500) * 20;
        setStatus("Abrindo o céu do Vale.");
      } else if (elapsed < 2500) {
        progress = 24 + ((elapsed - 1500) / 1000) * 14;
        setStatus("Chamando a vinheta CZS.");
      } else if (elapsed < fullSequenceMs) {
        progress = 38 + ((elapsed - 2500) / (fullSequenceMs - 2500)) * 61;
        setStatus("Carregando o site antes da vinheta.");
      } else {
        progress = 99;
        setStatus(shellReady && foldReady ? "Preparando o clique da boas-vindas." : "Sincronizando a primeira dobra.");
      }
      if (progress >= 4) {
        primeIntroMedia();
        syncIntroMediaState();
      }

      const loadingReady = introLoadingReady || (foldReady && shellReady && elapsed >= fullSequenceMs);
      if (!loadingReady) {
        setProgress(Math.min(progress, 99));
        requestAnimationFrame(tick);
        return;
      }

      introLoadingReady = true;
      setProgress(100);
      loader.dataset.stage = "video";
      primeIntroMedia();
      syncIntroMediaState();

      if (!introVideoStarted) {
        audioGateWaiting = true;
        setStatus("Clique para iniciar.");
        armIntroMediaRetry();
        requestAnimationFrame(tick);
        return;
      }

      loader.classList.add("v8-video-playing");
      setStatus("Boas-vindas em voz e vídeo.");
      const mediaElapsed = introMediaStartedAt ? now - introMediaStartedAt : 0;
      const videoDone = !introVideo || introVideo.ended || mediaNearEnd(introVideo);
      const voiceRequired = Boolean(introVoice && introVoiceStarted && !introMediaBlocked);
      const voiceDone = !voiceRequired || introVoice.ended || mediaNearEnd(introVoice);
      const mediaDone = introMediaEnded || (introVideoStarted && videoDone && voiceDone) || (introMediaBlocked && introVideoStarted && mediaElapsed >= audioFallbackDurationMs);
      if (mediaDone || (introVideoStarted && mediaElapsed > Math.max(audioFallbackDurationMs + audioHoldAfterStartMs, 9800))) {
        finish();
        return;
      }
      requestAnimationFrame(tick);
    };
    primeIntroMedia();
    requestAnimationFrame(tick);
  }

  function entryPopupDue() {
    const params = new URLSearchParams(window.location.search || "");
    if (params.get("forcePopup") === "1" || params.get("popup") === "1") return true;
    try {
      if (sessionStorage.getItem(ENTRY_POPUP_SESSION_KEY) === V8_BOOT_VERSION) return false;
    } catch (_) {}
    return true;
  }

  function markEntryPopupSeen(reason = "shown") {
    localStorage.setItem(ENTRY_POPUP_LAST_SEEN_KEY, String(Date.now()));
    localStorage.setItem(ENTRY_POPUP_VERSION_KEY, V8_BOOT_VERSION);
    localStorage.setItem("czs-v8-entry-popup-last-reason", reason);
    localStorage.setItem("czs-v8-entry-popup-next-at", String(Date.now() + ENTRY_POPUP_INTERVAL_MS));
    try {
      sessionStorage.setItem(ENTRY_POPUP_SESSION_KEY, V8_BOOT_VERSION);
    } catch (_) {}
  }

  function installEntryPopup() {
    sessionStorage.setItem("czs-premium-popup-seen", "1");
    document.body.classList.remove("v8-commercial-popup-on");
    const popup = $("#pubPaidPopup");
    if (popup) {
      popup.classList.remove("on");
      popup.hidden = true;
      popup.setAttribute("aria-hidden", "true");
    }

    if (!entryPopupDue()) return;
    if ($("#v8EntryPopup")) return;
    const panel = document.createElement("aside");
    panel.id = "v8EntryPopup";
    panel.className = "v8-entry-popup v8-commercial-entry";
    panel.hidden = true;
    panel.setAttribute("aria-hidden", "true");
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Serviços comerciais do Catálogo CZS");
    panel.innerHTML = `
      <button type="button" class="v8-entry-close" aria-label="Fechar atalhos">×</button>
      <img class="v8-commercial-aylla" src="${RAYL_POSES.seatedFeature}" alt="" aria-hidden="true" loading="lazy" decoding="async" fetchpriority="low">
      <div class="v8-commercial-speech"><b>Raiane.</b> Seja bem-vindo. Escolha uma opção ou me diga o que procura.</div>
      <div class="v8-commercial-shell">
        <header class="v8-commercial-head">
          <span>Comercial CZS</span>
          <strong>Crie, divulgue ou automatize.</strong>
          <p>Escolha uma frente e fale com a equipe.</p>
        </header>
        <div class="v8-commercial-cards" aria-label="Artes e serviços">
          <a class="v8-commercial-card" href="#monetizacao">
            <span class="v8-card-art"><img src="assets/v8-commercial/commercial-sites.png" alt="Criação de sites" loading="lazy" decoding="async" fetchpriority="low"></span>
            <span class="v8-card-copy"><strong>Sites</strong><small>Site, vitrine ou página para vender melhor.</small></span>
          </a>
          <a class="v8-commercial-card" href="#pubpaidAtalhos">
            <span class="v8-card-art"><img src="assets/v8-commercial/commercial-apps.png" alt="Aplicativos e experiências digitais" loading="lazy" decoding="async" fetchpriority="low"></span>
            <span class="v8-card-copy"><strong>Apps</strong><small>Experiência digital, jogo ou fluxo interativo.</small></span>
          </a>
          <a class="v8-commercial-card" href="#monetizacao">
            <span class="v8-card-art"><img src="assets/v8-commercial/commercial-divulgacao.png" alt="Divulgação local" loading="lazy" decoding="async" fetchpriority="low"></span>
            <span class="v8-card-copy"><strong>Divulgação</strong><small>Campanha, card e presença no portal.</small></span>
          </a>
          <a class="v8-commercial-card" href="#servicos">
            <span class="v8-card-art"><img src="assets/v8-commercial/commercial-automacao.png" alt="Automação de atendimento" loading="lazy" decoding="async" fetchpriority="low"></span>
            <span class="v8-card-copy"><strong>Automação</strong><small>Atendimento, agenda e captação.</small></span>
          </a>
        </div>
        <nav class="v8-commercial-actions" aria-label="Ações comerciais">
          <button class="v8-commercial-primary" type="button" data-aylla-open>Falar com vendas</button>
          <a class="v8-commercial-ghost" href="#monetizacao">Ver formatos de anúncio</a>
          <a class="v8-commercial-ghost" href="#feed">Continuar lendo</a>
        </nav>
      </div>`;
    document.body.appendChild(panel);
    const close = () => {
      markEntryPopupSeen("closed");
      document.body.classList.remove("v8-entry-popup-active", "v8-commercial-popup-on");
      panel.classList.remove("is-on");
      panel.setAttribute("aria-hidden", "true");
      setTimeout(() => {
        panel.hidden = true;
        panel.remove();
      }, 260);
    };
    panel.querySelector(".v8-entry-close")?.addEventListener("click", close);
    panel.querySelectorAll("a").forEach((link) => link.addEventListener("click", close));
    panel.querySelector("[data-aylla-open]")?.addEventListener("click", () => {
      close();
      const assistant = $("#assistantCard");
      assistant?.classList.add("open");
      $("#assistantToggle") && ($("#assistantToggle").textContent = "Fechar");
      setTimeout(() => assistant?.scrollIntoView({ behavior: "smooth", block: "nearest" }), 120);
    });
  }

  function openEntryPopupPanel(reason = "shown-after-intro") {
    let panel = $("#v8EntryPopup");
    if (!panel) {
      installEntryPopup();
      panel = $("#v8EntryPopup");
    }
    if (!panel || panel.dataset.opened === "1") return;
    panel.dataset.opened = "1";
    try {
      markEntryPopupSeen(reason);
    } catch (_) {}
    document.body.classList.add("v8-entry-popup-active", "v8-commercial-popup-on");
    panel.hidden = false;
    panel.removeAttribute("hidden");
    panel.setAttribute("aria-hidden", "false");
    requestAnimationFrame(() => panel.classList.add("is-on", "is-speaking"));
    setTimeout(() => {
      if (document.body.contains(panel) && panel.classList.contains("is-on")) {
        markEntryPopupSeen("auto-closed");
        document.body.classList.remove("v8-entry-popup-active", "v8-commercial-popup-on");
        panel.classList.remove("is-on");
        panel.setAttribute("aria-hidden", "true");
        setTimeout(() => {
          panel.hidden = true;
          panel.remove();
        }, 260);
      }
    }, 18000);
  }

  function showEntryPopup() {
    if (!entryPopupDue()) return;
    openEntryPopupPanel("shown-after-intro");
  }

  function floatArrow(direction) {
    if (direction === "up") {
      return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5"></path><path d="M5 12l7-7 7 7"></path></svg>';
    }
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14"></path><path d="M19 12l-7 7-7-7"></path></svg>';
  }

  function installFloatingFooterControl() {
    const footer = $("#fullSiteFooter");
    if (!footer) return;

    let button = $("#footerJumpFloat");
    if (!button) {
      button = document.createElement("button");
      button.id = "footerJumpFloat";
      document.body.appendChild(button);
    }

    $("#v8TopFloat")?.remove();
    button.className = "footer-jump-float czs-footer-arrow";
    button.type = "button";
    button.removeAttribute("onclick");
    button.title = "Ir para o rodapé";

    const setMode = () => {
      const rect = footer.getBoundingClientRect();
      const nearFooter = rect.top <= window.innerHeight * 0.58 && rect.bottom > 120;
      button.classList.toggle("is-near-footer", nearFooter);
      button.innerHTML = floatArrow("down");
      button.setAttribute("aria-label", "Ir para o rodapé");
    };

    button.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopImmediatePropagation();
      event.stopPropagation();
      window.__czsFooterDirectJump = true;
      window.__czsFooterOpenedFinal = true;
      footer.classList.add("revealed", "forced");
      if (typeof window.__v8LoadAllContinuousNews === "function") {
        window.__v8LoadAllContinuousNews();
      }
      const jumpToFooterNow = () => {
        const top = footer.getBoundingClientRect().top + window.scrollY - 12;
        window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
        setMode();
      };
      let attempts = 0;
      const settleOnFooter = () => {
        jumpToFooterNow();
        attempts += 1;
        const rect = footer.getBoundingClientRect();
        const visible = rect.top < window.innerHeight * .72 && rect.bottom > 0;
        if (!visible && attempts < 36) {
          setTimeout(settleOnFooter, 90);
        }
      };
      settleOnFooter();
    }, true);

    window.addEventListener("scroll", setMode, { passive: true });
    window.addEventListener("resize", setMode, { passive: true });
    setMode();
  }

  function railIcon(type) {
    if (type === "instagram") {
      return `
        <svg class="czs-rail-icon czs-rail-icon-instagram" viewBox="0 0 32 32" aria-hidden="true">
          <rect x="7" y="7" width="18" height="18" rx="6"></rect>
          <circle cx="16" cy="16" r="4.25"></circle>
          <circle class="czs-rail-dot" cx="21.1" cy="10.9" r="1.15"></circle>
        </svg>`;
    }
    if (type === "android") {
      return `
        <svg class="czs-rail-icon czs-rail-icon-android" viewBox="0 0 32 32" aria-hidden="true">
          <rect class="czs-rail-phone" x="10" y="4.5" width="12" height="23" rx="3.4"></rect>
          <path class="czs-rail-download" d="M16 10.5v8.2"></path>
          <path class="czs-rail-download" d="M12.7 15.9 16 19.2l3.3-3.3"></path>
          <path d="M13.4 23.3h5.2"></path>
          <path d="M12.6 3.8 10.8 1.6"></path>
          <path d="M19.4 3.8 21.2 1.6"></path>
        </svg>`;
    }
    return `
      <svg class="czs-rail-icon czs-rail-icon-partners" viewBox="0 0 32 32" aria-hidden="true">
        <path d="M16 4.6 18.9 11l6.8.7-5.1 4.7 1.5 6.7L16 19.6l-6.1 3.5 1.5-6.7-5.1-4.7 6.8-.7L16 4.6Z"></path>
        <path d="M9.2 26.2h13.6"></path>
      </svg>`;
  }

  function formatCurrencyValue(value) {
    const numeric = Number(value);
    if (!Number.isFinite(numeric)) return "--";
    return numeric.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function hydrateSideUtilityDock() {
    const rail = $("#czsRightActionRail");
    if (!rail) return;
    const weatherValue = $("[data-czs-widget-value='weather']", rail);
    const marketValue = $("[data-czs-widget-value='market']", rail);
    const clockValue = $("[data-czs-widget-value='clock']", rail);
    if (clockValue) {
      const updateClock = () => {
        clockValue.textContent = new Intl.DateTimeFormat("pt-BR", {
          timeZone: "America/Rio_Branco",
          hour: "2-digit",
          minute: "2-digit",
        }).format(new Date());
      };
      updateClock();
      clearInterval(window.__czsSideClockTimer);
      window.__czsSideClockTimer = setInterval(updateClock, 30000);
    }

    fetch("https://api.open-meteo.com/v1/forecast?latitude=-7.63&longitude=-72.67&current=temperature_2m,weather_code,wind_speed_10m&timezone=America%2FRio_Branco", { cache: "no-store" })
      .then((response) => response.ok ? response.json() : null)
      .then((payload) => {
        const temp = payload?.current?.temperature_2m;
        if (weatherValue && Number.isFinite(Number(temp))) weatherValue.textContent = `${Math.round(Number(temp))}°C`;
      })
      .catch(() => {});

    fetch("https://economia.awesomeapi.com.br/json/last/USD-BRL,EUR-BRL,BTC-BRL", { cache: "no-store" })
      .then((response) => response.ok ? response.json() : null)
      .then((payload) => {
        if (marketValue && payload?.USDBRL?.bid) marketValue.textContent = formatCurrencyValue(payload.USDBRL.bid).replace("R$", "US$");
      })
      .catch(() => {});

  }

  function installRightActionRail() {
    if ($("#czsRightActionRail")) return;
    const rail = document.createElement("nav");
    rail.id = "czsRightActionRail";
    rail.className = "czs-right-action-rail";
    rail.setAttribute("aria-label", "Atalhos e radar rápido do Catálogo CZS");
    rail.innerHTML = `
      <div class="czs-side-action-stack" aria-label="Atalhos laterais">
        <a href="${SOCIAL_INSTAGRAM}" target="_blank" rel="noopener" data-czs-action="instagram" aria-label="Seguir o Catálogo CZS no Instagram">
          ${railIcon("instagram")}<span>Instagram</span>
        </a>
        <a href="/downloads/catalogo-czs-android.apk" download data-czs-action="android" aria-label="Baixar app Android do Catálogo CZS">
          ${railIcon("android")}<span>Baixar app</span>
        </a>
        <a href="#monetizacao" data-czs-action="partners" aria-label="Ver nossos parceiros e oportunidades comerciais">
          ${railIcon("partners")}<span>Nossos parceiros</span>
        </a>
      </div>
      <section class="czs-side-widget-panel" aria-label="Radar rápido com informações em tempo real">
        <b>Radar rápido</b>
        <a href="#tempo" data-czs-side-widget="weather"><small>Clima CZS</small><strong data-czs-widget-value="weather">--°C</strong></a>
        <a href="#tempo" data-czs-side-widget="clock"><small>Hora Acre</small><strong data-czs-widget-value="clock">--:--</strong></a>
        <a href="https://www.google.com/finance/quote/USD-BRL" target="_blank" rel="noopener" data-czs-side-widget="market"><small>Dólar</small><strong data-czs-widget-value="market">--</strong></a>
        <a href="https://www.google.com/finance/quote/IBOV:INDEXBVMF" target="_blank" rel="noopener" data-czs-side-widget="ibov"><small>Bolsa</small><strong data-czs-widget-value="ibov">abrir</strong></a>
      </section>`;
    document.body.appendChild(rail);
    hydrateSideUtilityDock();
    clearInterval(window.__czsSideUtilityTimer);
    window.__czsSideUtilityTimer = setInterval(hydrateSideUtilityDock, 10 * 60 * 1000);
  }

  function installLoaderActionInvites() {
    const loaderCore = $(".loader-core");
    if (!loaderCore || $(".czs-loader-action-invites", loaderCore)) return;
    const invites = document.createElement("div");
    invites.className = "czs-loader-action-invites";
    invites.setAttribute("aria-label", "Convites rápidos do Catálogo CZS");
    invites.innerHTML = `
      <a href="${SOCIAL_INSTAGRAM}" target="_blank" rel="noopener">Seguir @catalogo_czs_</a>
      <a href="/downloads/catalogo-czs-android.apk" download>Baixar app Android</a>`;
    const track = $(".loader-track", loaderCore);
    loaderCore.insertBefore(invites, track || null);
  }

  function installAyllaAssistant() {
    const card = $("#assistantCard");
    if (!card || card.dataset.ayllaReady) return;
    card.dataset.ayllaReady = "1";
    card.classList.add("aylla-card", "aylla-pose-wave");
    card.dataset.anchor = "floating";

    const portrait = $(".assistant-portrait", card);
    if (portrait) {
      portrait.className = "assistant-portrait aylla-portrait";
      portrait.innerHTML = `<img src="${RAYL_POSES.chatWave}" alt="Raiane, assistente virtual do CZS">`;
    }

    const title = $(".assistant-head strong", card);
    const status = $(".assistant-head p", card);
    if (title) title.textContent = "Raiane";
    if (status) {
      status.textContent = "online • guia do CZS";
      status.hidden = false;
      status.removeAttribute("aria-hidden");
    }

    const body = $(".assistant-body", card);
    if (body) {
      body.innerHTML = `
        <div class="aylla-stage" aria-live="polite">
          <div class="aylla-figure-wrap">
            <span class="aylla-glow" aria-hidden="true"></span>
            <img class="aylla-full" src="${RAYL_POSES.chatWave}" alt="Raiane acenando">
          </div>
          <div class="aylla-stage-copy">
            <span class="aylla-live-chip">ao vivo no portal</span>
            <div class="aylla-speech"><b>Oi!</b> Eu te levo direto ao que importa.</div>
            <small>Notícias, serviços, anúncio, pauta e atendimento.</small>
          </div>
        </div>
        <div class="aylla-primary-actions" aria-label="Ações principais da Raiane">
          <button type="button" data-aylla-faq="anunciar">Anunciar</button>
          <button type="button" data-aylla-faq="noticia">Enviar pauta</button>
          <button type="button" data-aylla-faq="servicos">Serviços</button>
        </div>
        <a class="aylla-norte-card" href="${NORTE_SPONSOR_HREF}" target="_blank" rel="noopener" aria-label="Falar com Norte Ultra Fibra">
          <span>patrocinador oficial</span>
          <b>Norte Ultra Fibra</b>
          <small>Contratar internet ou pedir suporte no WhatsApp</small>
        </a>
        <div class="aylla-faq" aria-label="Atalhos da Raiane">
          <button type="button" data-aylla-faq="arquivo">Arquivo</button>
          <button type="button" data-aylla-faq="pubpaid">PubPaid</button>
          <button type="button" data-aylla-faq="whatsapp">Humano</button>
        </div>
        <div class="mini-list aylla-actions">
          <a class="small-btn" href="#feed" data-aylla-go="news">Notícias</a>
          <a class="small-btn" href="#servicos" data-aylla-go="services">Serviços</a>
          <a class="small-btn" href="#comunidade" data-aylla-go="community">Pauta</a>
        </div>
        <form class="aylla-ask" data-aylla-form>
          <label for="ayllaQuestion">Tire uma dúvida</label>
          <div>
            <input id="ayllaQuestion" type="search" name="question" autocomplete="off" placeholder="Ex: quero anunciar no CZS">
            <button type="submit">Perguntar</button>
          </div>
        </form>
        <div class="aylla-human-slot" hidden></div>
        <div id="assistantOut" class="aylla-log"></div>`;
    }

    const dock = document.createElement("div");
    dock.id = "ayllaDock";
    dock.className = "aylla-dock is-hidden";
    dock.setAttribute("aria-hidden", "true");
    dock.innerHTML = `
      <button class="aylla-dock-close" type="button" aria-label="Trazer Raiane para o suporte">×</button>
      <img src="${RAYL_POSES.chatPoint}" alt="">
      <span>Oi, estou aqui.</span>`;
    document.body.appendChild(dock);

    const poseMap = {
      wave: [RAYL_POSES.chatWave, "Posso te levar direto ao que importa."],
      polite: [RAYL_POSES.chatNeutral, "Estou aqui para ajudar com calma."],
      "point-right": [RAYL_POSES.chatPoint, "Este é o caminho mais direto."],
      "present-left": [RAYL_POSES.chatPointUp, "Tenho atalhos prontos para você."],
      "present-both": [RAYL_POSES.chatPresent, "Posso mostrar as opções principais."],
      "cute-seated": [RAYL_POSES.seatedFeature, "Fico aqui enquanto você escolhe."],
      thinking: [RAYL_POSES.chatThink, "Vou buscar o melhor atalho."],
      explain: [RAYL_POSES.chatPresent, "Vou explicar do jeito mais direto."],
      community: [RAYL_POSES.chatHoldCard, "Pauta da comunidade merece cuidado."],
      celebrate: [RAYL_POSES.chatCelebrate, "Essa parte pode ser divertida."],
      human: [RAYL_POSES.chatPhone, "Vou chamar atendimento humano."],
      peek: [RAYL_POSES.chatPoint, "Estou aqui na lateral se precisar."],
      card: [RAYL_POSES.chatPresent, "Posso destacar essa informação."],
      stand: [RAYL_POSES.chatNeutral, "Estou pronta para continuar."],
      "call-attention": [RAYL_POSES.chatPointUp, "Tem coisa importante para ver."],
      "surprised-seated": [RAYL_POSES.chatPhone, "Essa parte merece atenção."],
    };
    const whatsappNumber = "556896026649";
    const faqItems = [
      {
        id: "anunciar",
        pose: "present-both",
        title: "Como anunciar?",
        keywords: ["anunciar", "anuncio", "anúncio", "divulgar", "propaganda", "publicidade", "vendas", "site", "app"],
        answer: "Divulgue no CZS com card, banner, video, materia patrocinada, site ou automacao. Posso abrir a pagina comercial ou chamar o WhatsApp.",
        href: "divulgue.html",
      },
      {
        id: "noticia",
        pose: "community",
        title: "Enviar noticia",
        keywords: ["noticia", "notícia", "pauta", "denuncia", "denúncia", "foto", "video", "vídeo", "bairro", "comunidade"],
        answer: "Mande local, horario, foto ou video e o que aconteceu. A redacao checa antes de publicar.",
        route: ["#comunidade", "community", "Aqui fica o caminho para pauta da comunidade."],
      },
      {
        id: "norte",
        pose: "human",
        title: "Suporte Norte Ultra Fibra",
        keywords: ["norte", "ultra fibra", "internet", "fibra", "500 mega", "plano", "suporte norte", "wifi"],
        answer: "A Norte Ultra Fibra é a patrocinadora oficial do CZS. Posso abrir o atendimento direto no WhatsApp para contratar internet ou pedir suporte.",
        href: NORTE_SPONSOR_HREF,
      },
      {
        id: "servicos",
        pose: "point-right",
        title: "Servicos uteis",
        keywords: ["servico", "serviço", "farmacia", "farmácia", "hospital", "telefone", "energia", "agua", "água", "clima", "rio"],
        answer: "Hospitais, farmacias, clima, rio, energia, agua, telefones e alertas ficam em Servicos.",
        route: ["#servicos", "point-right", "Vou te levar para os servicos uteis."],
      },
      {
        id: "arquivo",
        pose: "point-right",
        title: "Arquivo",
        keywords: ["arquivo", "antiga", "antigas", "mes", "mês", "ano", "semana", "dia", "buscar", "busca", "pesquisar materia"],
        answer: "Busque materia antiga por palavra, periodo, editoria, fonte ou mes.",
        route: ["#arquivoArtigoSystem", "point-right", "Arquivo completo do CZS."],
      },
      {
        id: "pubpaid",
        pose: "celebrate",
        title: "PubPaid",
        keywords: ["pubpaid", "jogo", "jogos", "sinuca", "xadrez", "ranking", "torneio"],
        answer: "O PubPaid junta jogos, campanhas, ranking e participacao.",
        route: ["pubpaid.html", "celebrate", "O botão vermelho Conhecer PubPaid abre o PubPaid."],
      },
      {
        id: "pesquisa",
        pose: "present-left",
        title: "Pesquisa",
        keywords: ["pesquisa", "eleitoral", "enquete", "votar", "opiniao", "opinião"],
        answer: "Pesquisas e enquetes ficam no bloco de participacao.",
        route: ["#pubpaidAtalhos", "present-left", "Pesquisas e resultados ficam aqui."],
      },
      {
        id: "correcao",
        pose: "call-attention",
        title: "Informar erro",
        keywords: ["erro", "corrigir", "correcao", "correção", "errado", "informar erro", "denunciar erro"],
        answer: "Envie titulo, trecho errado e fonte correta. A Cheffe Call manda para revisao.",
        route: ["#comunidade", "call-attention", "A correção pode entrar como pauta para a redação."],
      },
      {
        id: "galeria",
        pose: "present-both",
        title: "Galeria",
        keywords: ["galeria", "foto", "fotos", "imagem", "turismo", "cruzeiro do sul", "mapa"],
        answer: "Fotos e videos do Vale do Jurua ficam na Galeria.",
        route: ["#galeriaFotos", "present-both", "Galeria e pontos de Cruzeiro do Sul."],
      },
      {
        id: "mapa",
        pose: "point-right",
        title: "Mapa do site",
        keywords: ["mapa", "site", "onde fica", "rodape", "rodapé", "menu"],
        answer: "O mapa do site fica no rodape, com noticias, arquivo, servicos, comunidade e comercial.",
        route: ["#fullSiteFooter", "point-right", "Mapa completo do portal."],
      },
      {
        id: "whatsapp",
        pose: "call-attention",
        title: "WhatsApp",
        keywords: ["whatsapp", "zap", "contato", "falar", "atendente", "humano", "pessoa", "dono"],
        answer: "Abro o WhatsApp para atendimento humano.",
      },
    ];

    const raylVoiceIntro = "Oi, eu sou a Raiane.";
    const ASSISTANT_HELPER_VOICE_ENABLED = false;
    const spokenFaq = {
      anunciar: "Como anunciar no CZS.",
      noticia: "Enviar notícia para a redação.",
      arquivo: "Abrir o arquivo.",
      servicos: "Serviços úteis.",
      norte: "Suporte Norte Ultra Fibra.",
      escritorios: "Escritórios de agentes.",
      pubpaid: "Conheça o PubPaid.",
      pesquisa: "Pesquisa e participação.",
      correcao: "Informar erro.",
      galeria: "Galeria de fotos.",
      mapa: "Mapa do site.",
      whatsapp: "Falar com humano.",
    };

    let raylVoice = null;
    const pickRaylVoice = () => {
      if (!ASSISTANT_HELPER_VOICE_ENABLED) return null;
      if (!("speechSynthesis" in window) || typeof window.speechSynthesis.getVoices !== "function") return null;
      const voices = window.speechSynthesis.getVoices();
      raylVoice = voices.find((voice) => /pt[-_]?br/i.test(voice.lang) && /francisca|thalita/i.test(voice.name))
        || voices.find((voice) => /^pt/i.test(voice.lang) && /francisca|thalita/i.test(voice.name))
        || voices.find((voice) => /pt[-_]?br/i.test(voice.lang) && /maria|luciana|google|female/i.test(voice.name))
        || voices.find((voice) => /pt[-_]?br/i.test(voice.lang))
        || voices.find((voice) => /^pt/i.test(voice.lang))
        || voices[0]
        || null;
      return raylVoice;
    };
    if (ASSISTANT_HELPER_VOICE_ENABLED && "speechSynthesis" in window && typeof window.speechSynthesis.addEventListener === "function") {
      window.speechSynthesis.addEventListener("voiceschanged", pickRaylVoice);
    }
    const speakRayl = (text) => {
      try {
        if (!ASSISTANT_HELPER_VOICE_ENABLED) {
          if ("speechSynthesis" in window) window.speechSynthesis.cancel?.();
          return;
        }
        if (!("speechSynthesis" in window) || typeof window.SpeechSynthesisUtterance !== "function") return;
        const clean = cleanPublicAiText(text || "", "")
          .replace(/https?:\/\/\S+/g, "")
          .replace(/\s+/g, " ")
          .trim()
          .slice(0, 240);
        if (!clean) return;
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(clean);
        utterance.lang = "pt-BR";
        utterance.rate = 0.98;
        utterance.pitch = 1;
        utterance.volume = 0.88;
        const voice = raylVoice || pickRaylVoice();
        if (voice) utterance.voice = voice;
        window.speechSynthesis.speak(utterance);
      } catch (_) {
        // Voice is optional; old browsers should keep the chat working.
      }
    };
    const idlePoseOrder = ["wave", "polite", "present-left", "point-right", "stand", "call-attention"];
    let idlePoseIndex = 0;
    let idlePoseTimer = 0;

    const scheduleIdlePose = () => {
      window.clearTimeout(idlePoseTimer);
      idlePoseTimer = window.setTimeout(() => {
        if (!document.body.contains(card)) return;
        idlePoseIndex = (idlePoseIndex + 1) % idlePoseOrder.length;
        const nextPose = idlePoseOrder[idlePoseIndex];
        setPose(nextPose, poseMap[nextPose]?.[1], { idle: true, silent: true });
        scheduleIdlePose();
      }, card.classList.contains("open") ? 5200 : 6800);
    };

    const setPose = (pose, message, options = {}) => {
      const item = poseMap[pose] || poseMap.wave;
      card.className = card.className.replace(/\baylla-pose-[\w-]+/g, "").trim();
      card.classList.add(`aylla-pose-${pose}`);
      card.dataset.ayllaMotion = pose;
      card.classList.remove("aylla-is-changing");
      requestAnimationFrame(() => card.classList.add("aylla-is-changing"));
      clearTimeout(window.__ayllaPoseTimer);
      window.__ayllaPoseTimer = setTimeout(() => card.classList.remove("aylla-is-changing"), 480);
      const images = $$("img", card).filter((img) => img.closest(".aylla-portrait") || img.classList.contains("aylla-full"));
      images.forEach((img) => {
        img.src = item[0];
      img.alt = `Raiane em pose ${pose.replace(/-/g, " ")}`;
      });
      $$("[data-aylla-pose]", card).forEach((button) => {
        const active = button.dataset.ayllaPose === pose;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", active ? "true" : "false");
      });
      const speech = $(".aylla-speech", card);
      const publicMessage = cleanPublicAiText(message || item[1], item[1]);
      if (speech) speech.innerHTML = `<b>Oi!</b> ${esc(publicMessage)}`;
      const out = $("#assistantOut");
      if (out && message && !options.silent) out.insertAdjacentHTML("beforeend", `<div class="chat bot">${esc(publicMessage)}</div>`);
      if (!options.idle) scheduleIdlePose();
    };

    const normalizeQuestion = (value) => String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();

    const findFaqAnswer = (questionOrId) => {
      const direct = faqItems.find((item) => item.id === questionOrId);
      if (direct) return direct;
      const normalized = normalizeQuestion(questionOrId);
      if (!normalized) return null;
      let best = null;
      let bestScore = 0;
      faqItems.forEach((item) => {
        const score = item.keywords.reduce((total, keyword) => {
          const key = normalizeQuestion(keyword);
          return total + (normalized.includes(key) ? 1 : 0);
        }, 0);
        if (score > bestScore) {
          best = item;
          bestScore = score;
        }
      });
      return bestScore > 0 ? best : null;
    };

    const whatsappUrlFor = (question) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Oi, CZS. Vim pelo chat da Raiane e quero falar com um atendimento humano. Minha duvida: ${question}`)}`;
    const faqRouteKeys = {
      servicos: "services",
      escritorios: "cheffe",
      pubpaid: "games",
      pesquisa: "games",
      arquivo: "archive",
      correcao: "cheffe",
      galeria: "gallery",
      mapa: "footer",
      noticia: "community",
    };

    const appendUserQuestion = (question) => {
      const out = $("#assistantOut");
      if (!out) return;
      out.insertAdjacentHTML("beforeend", `<div class="chat user">${esc(question)}</div>`);
      out.scrollTop = out.scrollHeight;
    };

    const appendWhatsappContact = (question) => {
      const out = $("#assistantOut");
      const safeQuestion = String(question || "Quero falar com atendimento humano.").trim();
      const href = whatsappUrlFor(safeQuestion);
      const message = "Essa eu prefiro nao chutar. Clique no WhatsApp para falar com alguem do CZS.";
      setPose("human", message);
      const slot = $(".aylla-human-slot", card);
      if (slot) {
        slot.hidden = false;
        slot.innerHTML = `<a class="chat whatsapp" href="${href}" target="_blank" rel="noopener">WhatsApp CZS: (68) 9602-6649</a>`;
      }
      if (out) {
        out.insertAdjacentHTML("beforeend", `<a class="chat whatsapp" href="${href}" target="_blank" rel="noopener">Chamar no WhatsApp: (68) 9602-6649</a>`);
        out.scrollTop = out.scrollHeight;
      }
    };

    const appendRouteControl = (routeKey, title, href = "") => {
      const out = $("#assistantOut");
      if (!out) return;
      if (href) {
        const external = /^https?:\/\//i.test(href);
        out.insertAdjacentHTML("beforeend", `<a class="chat route" href="${esc(href)}"${external ? ' target="_blank" rel="noopener"' : ""}>Abrir ${esc(title)}</a>`);
      } else {
        out.insertAdjacentHTML("beforeend", `<button type="button" class="chat route" data-aylla-go="${esc(routeKey)}">Abrir ${esc(title)}</button>`);
      }
      out.scrollTop = out.scrollHeight;
    };

    const askRaylBackend = async (question) => {
      const result = await apiPostJson(API.cheffePublicAI, {
        question,
        sourcePage: location.pathname + location.search,
      }, { timeout: 22000 });
      const payload = result.payload || {};
      if (!result.ok || !payload.ok || !payload.answer) throw new Error(payload.error || `HTTP ${result.status}`);
      return payload;
    };

    const answerQuestion = async (questionOrId, options = {}) => {
      const question = String(questionOrId || "").trim();
      if (!question) return;
      const directFaq = faqItems.find((item) => item.id === question);
      if (directFaq) {
        setPose(directFaq.pose, directFaq.answer);
        if (options.voice) speakRayl(`${raylVoiceIntro} ${directFaq.answer}`);
        if (directFaq.id === "whatsapp") {
          appendWhatsappContact(question);
          return;
        }
        if (directFaq.id === "norte") {
          window.open(NORTE_SPONSOR_HREF, "_blank", "noopener");
          return;
        }
        if (directFaq.route) {
          appendRouteControl(faqRouteKeys[directFaq.id] || "community", directFaq.title);
        } else if (directFaq.href) {
          appendRouteControl("", directFaq.title, directFaq.href);
        }
        return;
      }
      try {
        const backend = await askRaylBackend(question);
        setPose(backend.pose || "explain", backend.answer);
        if (options.voice) speakRayl(backend.answer);
        if (backend.human) {
          appendWhatsappContact(question);
          return;
        }
        if (backend.routeKey || backend.href) {
          appendRouteControl(backend.routeKey || "news", backend.title || "Atalho", backend.href || "");
        }
        return;
      } catch (_) {
        // The server endpoint is optional in static previews; local FAQ keeps the assistant useful.
      }
      const faq = findFaqAnswer(question);
      if (!faq) {
        const fallbackMessage = "Essa eu nao quero chutar. Tente perguntar de outro jeito ou clique para falar com atendimento humano.";
        setPose("thinking", fallbackMessage);
        if (options.voice) speakRayl(fallbackMessage);
        return;
      }
      setPose(faq.pose, faq.answer);
      if (options.voice) speakRayl(faq.answer);
      if (faq.id === "whatsapp") {
        appendWhatsappContact(question);
        return;
      }
      if (faq.id === "norte") {
        window.open(NORTE_SPONSOR_HREF, "_blank", "noopener");
        return;
      }
      if (faq.route) {
        appendRouteControl(faqRouteKeys[faq.id] || "community", faq.title);
      } else if (faq.href) {
        appendRouteControl("", faq.title, faq.href);
      }
    };

    const moveDock = (target, pose, label) => {
      const rect = target.getBoundingClientRect();
      const x = Math.min(window.innerWidth - 144, Math.max(10, rect.right - 112));
      const y = Math.min(window.innerHeight - 154, Math.max(76, rect.top - 86));
      dock.style.left = `${x}px`;
      dock.style.top = `${y}px`;
      dock.classList.remove("is-hidden");
      dock.classList.toggle("is-perched", pose === "seat");
      dock.classList.toggle("is-pointing", pose !== "seat");
      dock.setAttribute("aria-hidden", "false");
      dock.querySelector("img").src = pose === "seat" ? RAYL_POSES.seatedFeature : RAYL_POSES.fullPoint;
      dock.querySelector("span").textContent = label || "Oi, estou aqui.";
    };

    const guideTo = (selector, pose, message) => {
      const target = $(selector);
      if (!target) return;
      setPose(pose, message);
      card.classList.add("open");
      $("#assistantToggle") && ($("#assistantToggle").textContent = "Fechar");
      target.scrollIntoView({ behavior: "smooth", block: "center" });
      target.classList.add("aylla-highlight-pulse");
      setTimeout(() => target.classList.remove("aylla-highlight-pulse"), 1400);
      setTimeout(() => moveDock(target, pose === "cute-seated" ? "seat" : "point", message), 360);
    };

    card.addEventListener("click", (event) => {
      if (!card.classList.contains("open") && !event.target.closest("a, button")) {
        card.classList.add("open");
        $("#assistantToggle") && ($("#assistantToggle").textContent = "Fechar");
        return;
      }
      const poseButton = event.target.closest("[data-aylla-pose]");
      if (poseButton) {
        setPose(poseButton.dataset.ayllaPose);
        return;
      }
      const action = event.target.closest("[data-aylla-go]");
      const faqButton = event.target.closest("[data-aylla-faq]");
      if (faqButton) {
        answerQuestion(faqButton.dataset.ayllaFaq, { voice: true });
        return;
      }
      if (!action) return;
      const route = action.dataset.ayllaGo;
      const routes = {
        news: ["#feed", "point-right", "Vem comigo para as notícias mais recentes."],
        archive: ["#arquivoArtigoSystem", "point-right", "Arquivo por busca, período, fonte e mês."],
        services: ["#servicos", "present-left", "Aqui ficam os serviços úteis do dia."],
        games: ["#pubpaidAtalhos", "celebrate", "Pesquisas políticas e dados estão logo aqui."],
        community: ["#comunidade", "community", "Sentei aqui para receber sua pauta do bairro."],
        gallery: ["#galeriaFotos", "present-both", "Galeria do Vale e pontos de Cruzeiro do Sul."],
        footer: ["#fullSiteFooter", "point-right", "Mapa completo no rodapé."],
      };
      const selected = routes[route];
      if (selected) {
        guideTo(selected[0], selected[1], selected[2]);
        speakRayl(`${raylVoiceIntro} ${selected[2]}`);
      }
    });

    document.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-v8-norte-chat]");
      if (!trigger) return;
      event.preventDefault();
      window.open(NORTE_SPONSOR_HREF, "_blank", "noopener");
    });

    $("[data-aylla-form]", card)?.addEventListener("submit", (event) => {
      event.preventDefault();
      const input = $("#ayllaQuestion", card);
      const question = String(input?.value || "").trim();
      if (!question) return;
      appendUserQuestion(question);
      answerQuestion(question, { voice: true });
      if (input) input.value = "";
    });

    $$("[data-help]").forEach((button) => {
      button.addEventListener("click", () => {
        guideTo("#assistantInline", "call-attention", button.dataset.help || "Posso ajudar por aqui.");
      });
    });

    dock.querySelector(".aylla-dock-close")?.addEventListener("click", () => {
      dock.classList.add("is-hidden");
      dock.setAttribute("aria-hidden", "true");
      card.classList.add("open");
      card.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    setTimeout(() => setPose("call-attention", "Escolha um atalho ou pergunte do seu jeito.", { silent: true }), 1800);
  }

  function storyFromElement(element) {
    const holder = element?.closest?.("[data-v8-slug], .news-card, .story-row, .v8-command-card, .v8-archive-card");
    const slug = holder?.dataset?.v8Slug || holder?.dataset?.v8CommandCard || slugFromHref(holder?.querySelector?.("a[href]")?.href || "");
    return bySlug.get(slug) || heroStories[0] || allStories[0];
  }

  function paintCommunityReports() {
    const panel = $("#v8CommunityReports");
    if (!panel) return;
    const reports = safeRead(COMMUNITY_REPORTS_KEY, []);
    panel.innerHTML = `
      <div class="v8-community-feed-title"><b>Informado ao vivo</b><span>Relatos aparecem aqui como fila de checagem.</span></div>
      ${reports.slice(0, 6).map((item) => `
        <div class="v8-community-bubble">
          <b>${esc(item.title || "Informação ao vivo")}</b>
          <p>${esc(item.text || item.message || "")}</p>
          <small>${esc(item.neighborhood || "bairro não informado")} • ${esc(compactDateTime(item.at || item.createdAt))} • ${esc(item.remoteLabel || item.status || "fila local")}</small>
          ${item.notifyHref ? `<a class="small-btn ghost" href="${esc(item.notifyHref)}" target="_blank" rel="noopener">Avisar WhatsApp</a>` : ""}
        </div>`).join("") || "<div class=\"v8-community-bubble\"><b>Nenhum relato ainda</b><p>Quando alguém informar algo do bairro, aparece aqui e vai para checagem.</p></div>"}`;
  }

  async function loadCommunityReports() {
    try {
      const result = await apiFetchJson(`${API.communityReports}?limit=8`);
      const payload = result.payload || {};
      const items = Array.isArray(payload.items) ? payload.items : [];
      if (!result.ok || !items.length) return;
      const mapped = items.map((item) => ({
        id: item.id,
        title: item.topic || "Pauta enviada",
        text: item.message,
        neighborhood: item.neighborhood,
        at: item.createdAt,
        status: item.verificationStatus || item.status || "recebido",
        remoteLabel: "backend",
      }));
      safeWrite(COMMUNITY_REPORTS_KEY, mapped);
      paintCommunityReports();
    } catch (_) {
      paintCommunityReports();
    }
  }

  async function syncCommunityReport(report) {
    try {
      const result = await apiPostJson(API.communityReports, {
        topic: report.title || "Pauta do bairro",
        message: report.text,
        neighborhood: report.neighborhood || "",
        contact: report.contact || "",
        sourcePage: location.pathname + location.search,
      });
      const payload = result.payload || {};
      if (!result.ok || !payload.ok) throw new Error(payload.error || `HTTP ${result.status}`);
      const list = safeRead(COMMUNITY_REPORTS_KEY, []);
      const next = list.map((item) => item.id === report.id ? {
        ...item,
        id: payload.item?.id || item.id,
        notifyHref: payload.notify?.whatsappHref || item.notifyHref || "",
        remoteLabel: "backend",
        status: "recebido",
      } : item);
      safeWrite(COMMUNITY_REPORTS_KEY, next);
      paintCommunityReports();
    } catch (error) {
      const list = safeRead(COMMUNITY_REPORTS_KEY, []);
      const next = list.map((item) => item.id === report.id ? {
        ...item,
        remoteLabel: "fila local",
        remoteError: error?.message || "",
      } : item);
      safeWrite(COMMUNITY_REPORTS_KEY, next);
      paintCommunityReports();
    }
  }

  function installRealFormsAndActions() {
    const community = $("#comunidade");
    const communityButton = $("#communityBtn");
    const communityText = $("#communityText");
    if (community && !$("#v8CommunityReports")) {
      const host = community.querySelector(".panel") || community;
      if (!$("#v8CommunityLivePrompt")) {
        const prompt = document.createElement("div");
        prompt.id = "v8CommunityLivePrompt";
        prompt.className = "v8-community-live-prompt";
        prompt.innerHTML = `
          <div class="v8-radar-dot" aria-hidden="true"></div>
          <div>
            <b>Radar do bairro</b>
            <label for="communityText">Você tá sabendo de algo para informar ao vivo?</label>
            <input id="communityNeighborhood" autocomplete="address-level3" placeholder="Bairro ou ponto de referência">
            <small id="v8CommunityThanks">Envie só o que você viu, ouviu de fonte direta ou consegue indicar para checagem.</small>
          </div>`;
        const textWrap = communityText?.closest?.("label, .field, .search, div") || communityText;
        const beforeNode = textWrap && textWrap.parentElement === host ? textWrap : null;
        host.insertBefore(prompt, beforeNode || null);
      }
      const panel = document.createElement("div");
      panel.id = "v8CommunityReports";
      panel.className = "v8-community-reports";
      host.appendChild(panel);
      paintCommunityReports();
    }
    if (communityButton && communityText) {
      communityButton.onclick = null;
      communityButton.type = "button";
      communityButton.textContent = "Informar ao vivo";
      communityText.placeholder = "Ex.: vi algo agora no bairro, tem risco, fila, acidente, evento, obra, falta de água ou movimentação...";
      communityButton.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopImmediatePropagation();
        const text = communityText.value.trim();
        if (text.length < 12) {
          toast("Conte um pouco mais sobre a pauta.");
          communityText.focus();
          return;
        }
        const report = {
          id: `${Date.now()}-${Math.random().toString(16).slice(2, 8)}`,
          at: new Date().toISOString(),
          title: "Informação ao vivo",
          text,
          neighborhood: $("#communityNeighborhood")?.value?.trim() || "bairro não informado",
          remoteLabel: "enviando ao backend",
        };
        const reports = safeRead(COMMUNITY_REPORTS_KEY, []);
        reports.unshift(report);
        safeWrite(COMMUNITY_REPORTS_KEY, reports.slice(0, 24));
        queueCheffeAction({
          title: `Pauta do bairro: ${text.slice(0, 74)}`,
          sourceName: "Leitor CZS",
          slug: "",
          category: "Comunidade",
          summary: text,
        }, "community");
        syncCommunityReport(report);
        communityText.value = "";
        const thanks = $("#v8CommunityThanks");
        if (thanks) thanks.textContent = "Obrigado por participar. O relato entrou na fila e será checado antes de virar notícia ou alerta.";
        paintCommunityReports();
        toast("Relato recebido para checagem");
      }, true);
    }

    const newsletter = $("#newsletterForm");
    if (newsletter) {
      newsletter.onsubmit = null;
      if (!$("#v8NewsletterStatus")) {
        const status = document.createElement("div");
        status.id = "v8NewsletterStatus";
        status.className = "v8-form-status";
        newsletter.appendChild(status);
      }
      newsletter.addEventListener("submit", (event) => {
        event.preventDefault();
        event.stopImmediatePropagation();
        const input = newsletter.querySelector("input[type='email']");
        const email = String(input?.value || "").trim();
        const status = $("#v8NewsletterStatus");
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          if (status) status.textContent = "Informe um e-mail válido para receber o resumo.";
          toast("E-mail inválido");
          input?.focus();
          return;
        }
        const leads = safeRead(NEWSLETTER_LEADS_KEY, []);
        if (!leads.some((item) => item.email.toLowerCase() === email.toLowerCase())) {
          leads.unshift({ email, at: new Date().toISOString(), source: "V8 newsletter" });
          safeWrite(NEWSLETTER_LEADS_KEY, leads.slice(0, 80));
        }
        if (status) status.textContent = `Resumo registrado para ${email}.`;
        queueCheffeAction({
          title: `Resumo grátis: ${email}`,
          sourceName: "Newsletter V8",
          slug: "",
          category: "Atendimento",
        }, "newsletter");
        if (input) input.value = "";
        toast("Resumo registrado");
      }, true);
    }

    document.addEventListener("click", (event) => {
      const report = event.target.closest(".reportBtn");
      if (report) {
        event.preventDefault();
        event.stopImmediatePropagation();
        queueCheffeAction(storyFromElement(report), "correction");
      }
    }, true);
  }

  function defaultCommercialCampaigns() {
    return [
      {
        id: "topo-premium",
        title: "Topo premium",
        slot: "home-topo",
        size: "970x250",
        text: "Banner grande com foto, oferta, botão e leitura de impacto para marcas locais.",
        href: whatsappHref("Oi, CZS. Quero reservar o formato Topo premium 970x250."),
      },
      {
        id: "card-patrocinado",
        title: "Card patrocinado",
        slot: "feed",
        size: "1:1",
        text: "Card chamativo para produto, promoção, loja, grupo e rede social.",
        href: whatsappHref("Oi, CZS. Quero um Card patrocinado para campanha local."),
      },
      {
        id: "video-vertical",
        title: "Vídeo vertical",
        slot: "video",
        size: "9:16",
        text: "Corte de vídeo para stories, reels, TV CZS e campanha com chamada rápida.",
        href: whatsappHref("Oi, CZS. Quero saber sobre vídeo vertical 9:16."),
      },
      {
        id: "site-app-automacao",
        title: "Site, app ou automação",
        slot: "servico-digital",
        size: "projeto",
        text: "Atendimento comercial para criar presença digital e automação.",
        href: whatsappHref("Oi, CZS. Quero contratar site, app ou automação."),
      },
      {
        id: "vitrine-produtos",
        title: "Vitrine de produtos",
        slot: "loja",
        size: "card+whatsapp",
        text: "Produto com foto, preço, benefício, CTA e encaminhamento para WhatsApp.",
        href: whatsappHref("Oi, CZS. Quero divulgar produtos na vitrine local."),
      },
      {
        id: "loja-whatsapp",
        title: "Loja no WhatsApp",
        slot: "vendas",
        size: "catalogo",
        text: "Catálogo simples, lista de pedidos e mensagem pronta para vender no bairro.",
        href: whatsappHref("Oi, CZS. Quero uma loja no WhatsApp."),
      },
      {
        id: "sistema-loja",
        title: "Sistema para loja",
        slot: "automacao",
        size: "painel",
        text: "Pedidos, estoque simples, agenda e captação de clientes para lojas locais.",
        href: whatsappHref("Oi, CZS. Quero um sistema para minha loja."),
      },
      {
        id: "marca-jovem",
        title: "Marca na Área Jovem",
        slot: "jovem",
        size: "drop",
        text: "Ação para game, anime, show, influenciador, lançamento ou promoção jovem.",
        href: whatsappHref("Oi, CZS. Quero divulgar uma marca na Área Jovem."),
      },
    ];
  }

  function activeCommercialCampaigns() {
    return (commercialCampaigns.length ? commercialCampaigns : defaultCommercialCampaigns()).slice(0, 8);
  }

  function trackCommercialEvent(campaign, eventType = "click") {
    const event = {
      id: `${Date.now()}-${Math.random().toString(16).slice(2, 8)}`,
      at: new Date().toISOString(),
      eventType,
      campaignId: campaign?.id || "",
      title: campaign?.title || "",
      slot: campaign?.slot || "",
      page: location.pathname + location.search,
    };
    const cache = safeRead(AD_EVENT_CACHE_KEY, []);
    safeWrite(AD_EVENT_CACHE_KEY, [event, ...cache].slice(0, 120));
    apiPostJson(API.adsEvents, event, { timeout: 3500 }).catch(() => {});
  }

  function renderCommercialCampaigns() {
    const rail = $("#v8CampaignRail");
    if (!rail) return;
    const items = activeCommercialCampaigns();
    rail.innerHTML = items.map((item, index) => `
      <a class="v8-campaign-card ${index === 0 ? "is-active" : ""}" href="${esc(item.href || "#monetizacao")}" target="${/^https?:\/\//.test(item.href || "") ? "_blank" : "_self"}" rel="noopener" data-campaign-id="${esc(item.id)}">
        <i aria-hidden="true"></i>
        <span>${esc(item.slot || "campanha")}</span>
        <b>${esc(item.title)}</b>
        <p>${esc(item.text || item.description || "")}</p>
        <small>${esc(item.size || "sob medida")}</small>
      </a>`).join("");
    const cards = $$(".v8-campaign-card", rail);
    cards.forEach((card) => {
      card.addEventListener("click", () => {
        const campaign = items.find((item) => item.id === card.dataset.campaignId);
        trackCommercialEvent(campaign, "click");
      });
    });
    clearInterval(window.__v8CampaignTimer);
    let current = 0;
    window.__v8CampaignTimer = setInterval(() => {
      if (!cards.length) return;
      current = (current + 1) % cards.length;
      cards.forEach((card, index) => card.classList.toggle("is-active", index === current));
    }, 5600);
  }

  async function loadCommercialCampaigns() {
    try {
      const result = await apiFetchJson(API.adsCampaigns);
      const payload = result.payload || {};
      const items = Array.isArray(payload.items) ? payload.items : [];
      if (!result.ok || !items.length) throw new Error(payload.error || `HTTP ${result.status}`);
      commercialCampaigns = items;
    } catch (_) {
      commercialCampaigns = defaultCommercialCampaigns().map((item) => ({ ...item, source: "fallback-local" }));
    }
    renderCommercialCampaigns();
  }

  async function submitCommercialLead(form) {
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") || "").trim(),
      contact: String(data.get("contact") || "").trim(),
      format: String(data.get("format") || "").trim(),
      message: String(data.get("message") || "").trim(),
      sourcePage: location.pathname + location.search,
    };
    const status = $("#v8CommercialLeadStatus");
    if (!payload.contact || payload.contact.length < 6) {
      if (status) status.textContent = "Informe WhatsApp ou e-mail para o retorno.";
      toast("Contato obrigatório");
      return;
    }
    if (status) status.textContent = "Enviando pedido comercial...";
    try {
      const result = await apiPostJson(API.commercialLeads, payload);
      const response = result.payload || {};
      if (!result.ok || !response.ok) throw new Error(response.error || `HTTP ${result.status}`);
      if (status) status.textContent = "Pedido comercial registrado no backend.";
      form.reset();
      toast("Pedido comercial registrado");
    } catch (error) {
      if (status) status.textContent = "Backend indisponível. Use WhatsApp comercial para fechar agora.";
      toast(error?.message || "Falha ao registrar pedido");
    }
  }

  function enhanceCommercialAndShortcuts() {
    const section = $("#monetizacao");
    if (section) {
      section.classList.add("v8-commercial-real-section");
      section.innerHTML = `
        <div class="adbox v8-commercial-real">
          <div>
            <div class="section-kicker">Publicidade local</div>
            <h2>Espaços comerciais com atendimento real</h2>
            <p>Escolha anúncio, site, app, automação ou campanha e fale direto com o CZS.</p>
          </div>
          <div class="actions">
            <a class="btn gold" href="${whatsappHref("Oi, CZS. Quero anunciar ou contratar um serviço digital pelo V8.")}" target="_blank" rel="noopener">WhatsApp comercial</a>
            <a class="btn ghost" href="mailto:${SOCIAL_EMAIL}?subject=Comercial%20CZS%20V8">Enviar e-mail</a>
            <a class="btn ghost" href="divulgue.html">Ver página comercial</a>
          </div>
        </div>
        <div class="v8-commercial-format-grid">
          <div id="v8CampaignRail" class="v8-campaign-rail" aria-label="Campanhas comerciais em rotação"></div>
        </div>
        <form id="v8CommercialLeadForm" class="v8-commercial-lead">
          <input name="name" autocomplete="name" placeholder="Nome ou empresa">
          <input name="contact" autocomplete="tel" placeholder="WhatsApp ou e-mail">
          <select name="format">
            <option value="card-patrocinado">Card patrocinado</option>
            <option value="topo-premium">Topo premium</option>
            <option value="video-vertical">Vídeo vertical</option>
            <option value="site-app-automacao">Site, app ou automação</option>
            <option value="vitrine-produtos">Vitrine de produtos</option>
            <option value="loja-whatsapp">Loja no WhatsApp</option>
            <option value="sistema-loja">Sistema para loja</option>
            <option value="marca-jovem">Marca na Área Jovem</option>
          </select>
          <button type="submit">Enviar pedido</button>
          <p id="v8CommercialLeadStatus" class="v8-form-status"></p>
        </form>`;
      $("#v8CommercialLeadForm")?.addEventListener("submit", (event) => {
        event.preventDefault();
        submitCommercialLead(event.currentTarget);
      });
      renderCommercialCampaigns();
      loadCommercialCampaigns();
    }

    const shortcutTargets = [
      [".shortcut-card.game", "pubpaid.html"],
      [".shortcut-card.survey", "pesquisa-acre-2026.html"],
      ['#pubpaidAtalhos .shortcut-card[href*="divulgue"]', "divulgue.html"],
      ['#pubpaidAtalhos .shortcut-card[href*="fundadores"]', "#fundadores"],
    ];
    shortcutTargets.forEach(([selector, href]) => {
      const link = $(selector);
      if (link) link.href = href;
    });
    normalizeInternalLinks(document);
  }

  function disableLegacyPopup() {
    try {
      sessionStorage.setItem("czs-premium-popup-seen", "1");
    } catch (_) {}
    const popup = $("#pubPaidPopup");
    if (!popup) return;
    popup.classList.remove("on");
    popup.hidden = true;
    popup.setAttribute("aria-hidden", "true");
  }

  function guardLegacyPopup() {
    disableLegacyPopup();
    clearInterval(window.__v8LegacyPopupGuard);
    let ticks = 0;
    window.__v8LegacyPopupGuard = setInterval(() => {
      disableLegacyPopup();
      ticks += 1;
      if (ticks > 36) clearInterval(window.__v8LegacyPopupGuard);
    }, 500);
  }

  function init() {
    document.body.classList.add("v8-merge-ready");
    guardLegacyPopup();
    installEntryPopup();
    installBrandIdentity();
    installHeaderNewsCrawl();
    installSideParticles();
    installReader();
    installCopyPolish();
    sanitizePublicCopy();
    renderHero();
    renderNorteNativeAfterHero();
    renderSystemMap();
    renderTempoAgoraSection();
    renderOpportunityCategory();
    renderRealVideoHub();
    renderYoungArea();
    renderPremiumGallery();
    renderArchiveExplorer();
    renderCheffeCommand();
    renderCheffePhotoDesk();
    window.setTimeout(() => requestArchiveEndpoint("post-first-paint"), 4800);
    loadCheffeBackendState();
    renderResearchAndSupport();
    hydrateReaderServices();
    renderFinalResources();
    // CZS Flow experimental rejeitado visualmente: manter o feed aprovado até redesenho em preview.
    enhanceCommercialAndShortcuts();
    positionPublicModulesBeforeContinuous();
    renderContinuousNewsScroll();
    renderSponsorFooterPromo();
    renderNewsFooter();
    ensurePortalAnchorAliases();
    installSalesLanding();
    installContextSideRail();
    bindComingSoonSocials(document);
    decorateBrandMarks();
    sanitizePublicCopy();
    remapLegacyLinks();
    normalizeInternalLinks(document);
    installCzsNavigationContract();
    installEditorialHelpers();
    ensurePortalAnchorAliases();
    installClickRouter();
    installDensityToggle();
    installGlobalReviewButtons();
    refreshVideoFrames();
    watchMutations();
    enhanceIntroParallax();
    installAyllaAssistant();
    installRealFormsAndActions();
    loadCommunityReports();
    installRightActionRail();
    installLoaderActionInvites();
    installFloatingFooterControl();
    runCinematicIntro();
    const initParams = new URLSearchParams(window.location.search || "");
    if (initParams.get("skipIntro") === "1" && (initParams.get("forcePopup") === "1" || initParams.get("popup") === "1")) {
      setTimeout(() => openEntryPopupPanel("forced-skip-intro"), 360);
    }
    guardLegacyPopup();
    handleHash();
    clearInterval(window.__v8CopyCleanupTimer);
    window.__v8CopyCleanupTimer = setInterval(() => sanitizePublicCopy(), 900);
    window.addEventListener("hashchange", handleHash);
    window.addEventListener("popstate", handleHash);
    window.addEventListener("load", handleHash, { once: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
