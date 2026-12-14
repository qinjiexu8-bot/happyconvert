import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { AUDIO_CONVERSION_PAGES, DEFAULT_PAGE, DOC_PAGES, TOOL_PAGES, localizedPage } from "../src/config/toolPages.js";
import { BLOG_PAGES, relatedArticles } from "../src/config/blogPages.js";
import { getToolHowToSteps, getFormatComparisonTable, getRelatedGuidesForPage } from "../src/config/pageEnhancements.js";
import { conservativeCopy } from "../src/lib/conservativeCopy.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = process.env.DIST_DIR
  ? path.resolve(process.env.DIST_DIR)
  : path.join(rootDir, "dist");
const templatePath = path.join(distDir, "index.html");
const siteUrl = "https://happyconvert.app";
const ogImage = `${siteUrl}/og-banner.png`;
const buildDate = new Date().toISOString().slice(0, 10);

if (!fs.existsSync(templatePath)) {
  throw new Error("dist/index.html not found. Run vite build before prerendering SEO pages.");
}

const template = fs.readFileSync(templatePath, "utf8");
const pageConfigs = [DEFAULT_PAGE, ...TOOL_PAGES, ...AUDIO_CONVERSION_PAGES, ...DOC_PAGES, ...BLOG_PAGES];

const escapeHtml = (value = "") =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

const stripTags = (value = "") => String(value).replace(/<[^>]*>/g, "");

const escapeJsonForHtml = (value) =>
  JSON.stringify(value).replaceAll("</", "<\\/");

const normalizePath = (routePath) => {
  if (!routePath || routePath === "/") return "/";
  return routePath.endsWith("/") ? routePath : `${routePath}/`;
};

const localizedPath = (routePath, lang) => {
  const cleanPath = normalizePath(routePath);
  if (lang === "zh") {
    return cleanPath === "/" ? "/zh/" : `/zh${cleanPath}`;
  }
  return cleanPath;
};

const absoluteUrl = (routePath, lang) => `${siteUrl}${localizedPath(routePath, lang)}`;

// Conservative copy rules live in src/lib/conservativeCopy.js so that the
// content audit can assert against exactly the same rewrite.

const pageType = (config) => {
  if (config.isArticle) return "article";
  if (config.isBlogIndex) return "blog";
  if (DOC_PAGES.some((page) => page.path === config.path)) return "doc";
  if (TOOL_PAGES.some((page) => page.path === config.path)) return "tool";
  if (AUDIO_CONVERSION_PAGES.some((page) => page.path === config.path)) return "tool";
  return "home";
};

const priorityFor = (config) => {
  const type = pageType(config);
  if (type === "home") return "1.0";
  if (type === "tool") return "0.9";
  if (type === "blog" || type === "article") return "0.8";
  return "0.3";
};

const changefreqFor = (config) => {
  const type = pageType(config);
  if (type === "home" || type === "blog") return "weekly";
  if (type === "tool" || type === "article") return "monthly";
  return "yearly";
};

const createSchema = (config, page, lang, canonicalUrl, enUrl, zhUrl) => {
  const isToolOrHome = !config.isArticle && !config.isBlogIndex && !DOC_PAGES.some((doc) => doc.path === config.path);
  const effectiveTool = config.toolId || "Convert";

  const graph = [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "HappyConvert",
      alternateName: "HappyConvert 快乐转码",
      url: siteUrl,
      logo: `${siteUrl}/logo.svg`,
      email: "support@happyconvert.app",
      description: lang === "zh"
        ? "免费浏览器端音视频编辑与格式转换工作室，基于 FFmpeg WebAssembly 在设备本地处理文件，无需上传与注册。"
        : "Free browser-based video and audio studio powered by FFmpeg WebAssembly. Processes unencrypted media locally on the user's device with no uploads and no watermarks."
    },
    {
      "@type": ["WebApplication", "SoftwareApplication"],
      name: page.title,
      description: page.description,
      url: canonicalUrl,
      inLanguage: lang === "zh" ? "zh-CN" : "en-US",
      applicationCategory: "MultimediaApplication",
      operatingSystem: "Web browser",
      browserRequirements: "Requires HTML5 and WebAssembly support",
      publisher: { "@id": `${siteUrl}/#organization` },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD"
      }
    }
  ];

  if (isToolOrHome) {
    const howTo = getToolHowToSteps(effectiveTool, config, lang);
    graph.push({
      "@type": "HowTo",
      name: howTo.title,
      description: page.description,
      step: howTo.steps.map((s, idx) => ({
        "@type": "HowToStep",
        position: idx + 1,
        name: s.heading,
        text: s.body
      }))
    });
  }

  if (page.faqs?.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: page.faqs.slice(0, 10).map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: conservativeCopy(faq.a, lang)
        }
      }))
    });
  }

  if (config.isArticle) {
    graph.push({
      "@type": "TechArticle",
      headline: page.title,
      description: page.description,
      url: canonicalUrl,
      inLanguage: lang === "zh" ? "zh-CN" : "en-US",
      datePublished: "2026-07-08",
      dateModified: buildDate,
      author: {
        "@type": "Organization",
        name: "HappyConvert",
        url: siteUrl
      },
      publisher: {
        "@type": "Organization",
        name: "HappyConvert",
        logo: {
          "@type": "ImageObject",
          url: ogImage
        }
      }
    });
  }

  const homeUrl = lang === "zh" ? `${siteUrl}/zh/` : `${siteUrl}/`;
  const breadcrumbs = [
    {
      "@type": "ListItem",
      position: 1,
      name: lang === "zh" ? "首页" : "Home",
      item: homeUrl
    }
  ];

  if (config.path !== "/") {
    if (config.isArticle) {
      breadcrumbs.push({
        "@type": "ListItem",
        position: 2,
        name: lang === "zh" ? "博客与教程" : "Blog & Guides",
        item: `${homeUrl}blog/`
      });
      breadcrumbs.push({
        "@type": "ListItem",
        position: 3,
        name: page.title,
        item: canonicalUrl
      });
    } else {
      breadcrumbs.push({
        "@type": "ListItem",
        position: 2,
        name: stripTags(page.h1 || page.title),
        item: canonicalUrl
      });
    }
  }

  graph.push({
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs
  });

  return {
    "@context": "https://schema.org",
    "@graph": graph,
    alternateName: {
      en: enUrl,
      "zh-Hans": zhUrl
    }
  };
};

const renderStaticContent = (config, page, lang) => {
  const title = conservativeCopy(stripTags(page.h1 || page.title), lang);
  const intro = conservativeCopy(page.subtitle || page.description, lang);
  const intent = conservativeCopy(page.intent || "", lang);
  const heading = conservativeCopy(page.seoH2 || page.title, lang);
  const faqs = page.faqs?.slice(0, 10) || [];

  const articleSections = page.content?.slice(0, 4).map((section) => {
    const paragraphs = section.p?.map((text) => `<p>${escapeHtml(conservativeCopy(text, lang))}</p>`).join("") || "";
    const list = section.list?.length
      ? `<ul>${section.list.map((item) => `<li>${escapeHtml(conservativeCopy(item, lang))}</li>`).join("")}</ul>`
      : "";
    return `<section><h2>${escapeHtml(conservativeCopy(section.h2 || "", lang))}</h2>${paragraphs}${list}</section>`;
  }).join("") || "";
  // 文章互链：静态 HTML 里也必须出现，否则爬虫看到的文章页依旧只有指向工具页的链接，
  // 文章之间仍然是孤岛 —— 而爬虫正是靠这些链接发现和流转权重的。
  const relatedArticleLinks = config.isArticle
    ? relatedArticles(config, 4)
        .map((relatedPage) => {
          const localizedRelated = localizedPage(relatedPage, lang);
          return `<li><a href="${localizedPath(relatedPage.path, lang)}">${escapeHtml(localizedRelated.title)}</a> <small>${escapeHtml(localizedRelated.date || "")}</small></li>`;
        })
        .join("")
    : "";

  const blogArticleLinks = config.isBlogIndex
    ? BLOG_PAGES
        .map((blogPage, index) => ({ blogPage, index }))
        .filter(({ blogPage }) => blogPage.isArticle)
        .sort((a, b) => {
          const dateDifference = Date.parse(b.blogPage.date.en) - Date.parse(a.blogPage.date.en);
          return dateDifference || b.index - a.index;
        })
        .map(({ blogPage }) => {
          const localizedArticle = localizedPage(blogPage, lang);
          return `
            <article>
              <h2><a href="${localizedPath(blogPage.path, lang)}">${escapeHtml(localizedArticle.title)}</a></h2>
              <p>${escapeHtml(conservativeCopy(localizedArticle.description, lang))}</p>
              <p>${escapeHtml(localizedArticle.date || "")}</p>
            </article>
          `;
        })
        .join("")
    : "";

  const audioPresetLinks = config.toolId === "Audio"
    ? AUDIO_CONVERSION_PAGES
        .filter((presetPage) => presetPage.path !== config.path)
        .map((presetPage) => {
          const label = presetPage.shortLabel[lang === "zh" ? "zh" : "en"];
          return `<li><a href="${localizedPath(presetPage.path, lang)}">${escapeHtml(label)}</a></li>`;
        })
        .join("")
    : "";

  const isToolOrHome = !config.isArticle && !config.isBlogIndex && !DOC_PAGES.some((doc) => doc.path === config.path);
  const effectiveTool = config.toolId || "Convert";

  const howToHtml = isToolOrHome
    ? (() => {
        const howTo = getToolHowToSteps(effectiveTool, config, lang);
        return `
          <section>
            <h2>${escapeHtml(howTo.title)}</h2>
            <ol>
              ${howTo.steps.map((s) => `<li><h3>${escapeHtml(s.heading)}</h3><p>${escapeHtml(s.body)}</p></li>`).join("")}
            </ol>
          </section>
        `;
      })()
    : "";

  const comparisonTableHtml = isToolOrHome
    ? (() => {
        const table = getFormatComparisonTable(effectiveTool, lang);
        return `
          <section>
            <h2>${escapeHtml(table.title)}</h2>
            <p>${escapeHtml(table.subtitle)}</p>
            <table>
              <thead><tr>${table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr></thead>
              <tbody>
                ${table.rows.map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`).join("")}
              </tbody>
            </table>
          </section>
        `;
      })()
    : "";

  const relatedGuidesHtml = isToolOrHome
    ? (() => {
        const guides = getRelatedGuidesForPage(config, BLOG_PAGES, config.path === "/" ? 4 : 3);
        if (!guides.length) return "";
        return `
          <nav aria-label="${escapeHtml(lang === "zh" ? "相关实战教程" : "Related Practical Guides")}">
            <h2>${escapeHtml(lang === "zh" ? "相关实战教程" : "Related Practical Guides")}</h2>
            <ul>
              ${guides.map((article) => {
                const localized = localizedPage(article, lang);
                return `<li><a href="${localizedPath(article.path, lang)}">${escapeHtml(localized.title)}</a></li>`;
              }).join("")}
            </ul>
          </nav>
        `;
      })()
    : "";

  const homeToolsHtml = config.path === "/"
    ? `
        <nav aria-label="${escapeHtml(lang === "zh" ? "全部音视频工具" : "All Media Tools")}">
          <h2>${escapeHtml(lang === "zh" ? "全部免费本地音视频工具" : "All Free Browser Media Tools")}</h2>
          <ul>
            ${TOOL_PAGES.map((toolPage) => {
              const item = localizedPage(toolPage, lang);
              return `<li><a href="${localizedPath(toolPage.path, lang)}">${escapeHtml(item.title)}</a></li>`;
            }).join("")}
            ${AUDIO_CONVERSION_PAGES.map((presetPage) => `<li><a href="${localizedPath(presetPage.path, lang)}">${escapeHtml(presetPage.shortLabel[lang === "zh" ? "zh" : "en"])}</a></li>`).join("")}
          </ul>
        </nav>
      `
    : "";

  return `
    <main class="seo-static" aria-label="${escapeHtml(page.title)}">
      <section>
        <p>${escapeHtml(lang === "zh" ? "免费浏览器端媒体工具" : "Free browser-based media tool")}</p>
        <h1>${escapeHtml(title)}</h1>
        <p>${escapeHtml(intro)}</p>
        ${intent ? `<p>${escapeHtml(intent)}</p>` : ""}
      </section>
      ${heading ? `<section><h2>${escapeHtml(heading)}</h2><p>${escapeHtml(conservativeCopy(page.description, lang))}</p></section>` : ""}
      ${homeToolsHtml}
      ${howToHtml}
      ${comparisonTableHtml}
      ${relatedGuidesHtml}
      ${articleSections}
      ${blogArticleLinks ? `<section aria-label="${escapeHtml(lang === "zh" ? "全部文章" : "All articles")}">${blogArticleLinks}</section>` : ""}
      ${audioPresetLinks ? `<nav aria-label="${escapeHtml(lang === "zh" ? "常见音频格式转换" : "Dedicated audio converters")}"><h2>${escapeHtml(lang === "zh" ? "常见音频格式转换直达" : "Dedicated Audio Format Converters")}</h2><ul>${audioPresetLinks}</ul></nav>` : ""}
      ${relatedArticleLinks ? `<nav aria-label="${escapeHtml(lang === "zh" ? "相关阅读" : "Related reading")}"><h2>${escapeHtml(lang === "zh" ? "相关阅读" : "Related reading")}</h2><ul>${relatedArticleLinks}</ul></nav>` : ""}
      ${faqs.length ? `
        <section>
          <h2>${escapeHtml(lang === "zh" ? "常见问题" : "Frequently Asked Questions")}</h2>
          ${faqs.map((faq) => `
            <article>
              <h3>${escapeHtml(faq.q)}</h3>
              <p>${escapeHtml(conservativeCopy(faq.a, lang))}</p>
            </article>
          `).join("")}
        </section>
      ` : ""}
      <nav aria-label="${escapeHtml(lang === "zh" ? "相关工具" : "Related tools")}">
        ${TOOL_PAGES.map((toolPage) => {
          const localizedTool = localizedPage(toolPage, lang);
          return `<a href="${localizedPath(toolPage.path, lang)}">${escapeHtml(stripTags(localizedTool.h1 || localizedTool.title))}</a>`;
        }).join(" ")}
      </nav>
    </main>
  `;
};

const upsertHead = (html, tagHtml) => html.replace("</head>", `${tagHtml}\n  </head>`);

const removeExistingSeo = (html) =>
  html
    .replace(/<title>[\s\S]*?<\/title>/i, "")
    .replace(/\s*<meta name="description"[\s\S]*?>/gi, "")
    .replace(/\s*<meta name="keywords"[\s\S]*?>/gi, "")
    .replace(/\s*<link rel="canonical"[\s\S]*?>/gi, "")
    .replace(/\s*<link rel="alternate"[\s\S]*?>/gi, "")
    .replace(/\s*<meta property="og:url"[\s\S]*?>/gi, "")
    .replace(/\s*<meta property="og:title"[\s\S]*?>/gi, "")
    .replace(/\s*<meta property="og:description"[\s\S]*?>/gi, "")
    .replace(/\s*<meta property="og:image"[\s\S]*?>/gi, "")
    .replace(/\s*<meta property="twitter:url"[\s\S]*?>/gi, "")
    .replace(/\s*<meta property="twitter:title"[\s\S]*?>/gi, "")
    .replace(/\s*<meta property="twitter:description"[\s\S]*?>/gi, "")
    .replace(/\s*<meta property="twitter:image"[\s\S]*?>/gi, "")
    .replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/gi, "");

const renderPageHtml = (config, lang) => {
  const localized = localizedPage(config, lang);
  const page = {
    ...localized,
    title: conservativeCopy(localized.title, lang),
    description: conservativeCopy(localized.description, lang),
    subtitle: conservativeCopy(localized.subtitle, lang)
  };
  const enUrl = absoluteUrl(config.path, "en");
  const zhUrl = absoluteUrl(config.path, "zh");
  const canonicalUrl = lang === "zh" ? zhUrl : enUrl;
  const htmlLang = lang === "zh" ? "zh-CN" : "en";
  const schema = createSchema(config, page, lang, canonicalUrl, enUrl, zhUrl);
  const staticContent = renderStaticContent(config, page, lang);

  const head = `
    <title>${escapeHtml(page.title)}</title>
    <meta name="description" content="${escapeHtml(page.description)}">
    <link rel="canonical" href="${canonicalUrl}">
    <link rel="alternate" hreflang="en" href="${enUrl}">
    <link rel="alternate" hreflang="zh-Hans" href="${zhUrl}">
    <link rel="alternate" hreflang="x-default" href="${enUrl}">
    <meta property="og:url" content="${canonicalUrl}">
    <meta property="og:title" content="${escapeHtml(page.title)}">
    <meta property="og:description" content="${escapeHtml(page.description)}">
    <meta property="og:image" content="${ogImage}">
    <meta property="twitter:url" content="${canonicalUrl}">
    <meta property="twitter:title" content="${escapeHtml(page.title)}">
    <meta property="twitter:description" content="${escapeHtml(page.description)}">
    <meta property="twitter:image" content="${ogImage}">
    <script id="tool-page-schema" type="application/ld+json">${escapeJsonForHtml(schema)}</script>`;

  return upsertHead(removeExistingSeo(template), head)
    .replace(/<html lang="[^"]*">/i, `<html lang="${htmlLang}">`)
    .replace(/<div id="root">[\s\S]*?<\/div>\s*<\/body>/, `<div id="root">${staticContent}</div>\n  </body>`);
};

const writeRouteHtml = (routePath, html) => {
  const normalized = normalizePath(routePath);
  const outputDir = normalized === "/" ? distDir : path.join(distDir, normalized);
  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(path.join(outputDir, "index.html"), html);
};

for (const config of pageConfigs) {
  writeRouteHtml(localizedPath(config.path, "en"), renderPageHtml(config, "en"));
  writeRouteHtml(localizedPath(config.path, "zh"), renderPageHtml(config, "zh"));
}

const sitemapUrls = pageConfigs.flatMap((config) => [
  { config, lang: "en" },
  { config, lang: "zh" }
]);

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemapUrls.map(({ config, lang }) => {
  const enUrl = absoluteUrl(config.path, "en");
  const zhUrl = absoluteUrl(config.path, "zh");
  const loc = lang === "zh" ? zhUrl : enUrl;
  return `  <url>
    <loc>${loc}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}"/>
    <xhtml:link rel="alternate" hreflang="zh-Hans" href="${zhUrl}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${enUrl}"/>
    <lastmod>${buildDate}</lastmod>
    <changefreq>${changefreqFor(config)}</changefreq>
    <priority>${priorityFor(config)}</priority>
  </url>`;
}).join("\n")}
</urlset>
`;

fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemap);
fs.writeFileSync(path.join(distDir, "robots.txt"), `# HappyConvert robots.txt — welcomes standard search engines and AI search crawlers
User-agent: *
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: GPTBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
# AI / LLM site summary: ${siteUrl}/llms.txt
`);

// Generate /llms.txt for AI search engines (ChatGPT Search, Gemini, Perplexity, Claude)
const llmsTxt = [
  "# HappyConvert",
  "",
  "> Free browser-based video and audio studio powered by FFmpeg WebAssembly (WASM). All editing, trimming, compressing, merging, and format conversion run locally inside the user's browser memory — no account, no watermarks, and no active server uploads.",
  "",
  "## Key Facts & Technical Scope",
  `- Website: ${siteUrl}/ (English) and ${siteUrl}/zh/ (Simplified Chinese)`,
  "- Pricing: Free to use, no signup, no watermarks, no cloud queue.",
  "- Architecture: Client-side FFmpeg WebAssembly (`@ffmpeg/core` v0.12). Practical file size depends on device RAM (recommended under 1 GB on desktop browsers).",
  "- Video formats: MP4, MOV, WebM, MKV, AVI, and animated GIF output.",
  "- Audio input formats: MP3, M4A (AAC/ALAC), M4B, M4R, WAV, FLAC, OGG, OPUS, AIFF, APE (Monkey's Audio), WMA (WMAv1/WMAv2/WMA Pro), AMR/3GA, CAF, WavPack (WV), TTA, AC3/EAC3, DTS, WebM, MKA.",
  "- Audio output formats: MP3, M4A (AAC), WAV (PCM), FLAC (lossless), OGG (Opus), OGG (Vorbis), AIFF.",
  "- DRM policy: Only unencrypted standard media files are supported. DRM-encrypted streaming files (e.g., .mflac, .mgg, .qmc, .ncm, .kgm, .m4p) are not supported.",
  "- Contact: support@happyconvert.app",
  "",
  "## Core Tools",
  ...TOOL_PAGES.map((toolPage) => {
    const en = localizedPage(toolPage, "en");
    return `- [${en.title}](${absoluteUrl(toolPage.path, "en")}): ${en.description}`;
  }),
  "",
  "## Dedicated Audio Format Converters",
  ...AUDIO_CONVERSION_PAGES.map((presetPage) => {
    const en = localizedPage(presetPage, "en");
    return `- [${presetPage.shortLabel.en}](${absoluteUrl(presetPage.path, "en")}): ${en.description}`;
  }),
  "",
  "## Documentation & Policies",
  ...DOC_PAGES.map((docPage) => {
    const en = localizedPage(docPage, "en");
    return `- [${en.title}](${absoluteUrl(docPage.path, "en")}): ${en.description}`;
  }),
  "",
  "## Technical Guides & Blog",
  `- [All Technical Guides (${BLOG_PAGES.filter((p) => p.isArticle).length} bilingual articles)](${siteUrl}/blog/)`,
  ...BLOG_PAGES
    .filter((p) => p.isArticle)
    .slice(-10)
    .reverse()
    .map((article) => {
      const en = localizedPage(article, "en");
      return `- [${en.title}](${absoluteUrl(article.path, "en")}): ${en.description}`;
    }),
  ""
].join("\n");

fs.writeFileSync(path.join(distDir, "llms.txt"), llmsTxt);

const notFoundHtml = renderPageHtml(
  {
    path: "/404/",
    title: {
      en: "Page Not Found - HappyConvert",
      zh: "页面未找到 - HappyConvert 快乐转码"
    },
    description: {
      en: "The page you requested does not exist. Return to HappyConvert to use free browser-based media tools.",
      zh: "您访问的页面不存在。返回 HappyConvert 快乐转码使用免费的浏览器端媒体工具。"
    },
    h1: {
      en: "Page Not Found",
      zh: "页面未找到"
    },
    subtitle: {
      en: "This URL is not a published HappyConvert page.",
      zh: "这个 URL 不是 HappyConvert 已发布页面。"
    },
    faqs: []
  },
  "en"
).replace('<meta name="robots" content="index, follow">', '<meta name="robots" content="noindex, follow">');

fs.writeFileSync(path.join(distDir, "404.html"), notFoundHtml);

// IndexNow Key File & Automated Ping
const indexNowKey = "c29a8f3e5b7d4c1e9a2b4f6d8e0c2a4b";
const indexNowFileName = `${indexNowKey}.txt`;
fs.writeFileSync(path.join(distDir, indexNowFileName), indexNowKey);

const allUrls = Array.from(new Set(sitemapUrls.map(({ config, lang }) => absoluteUrl(config.path, lang))));

const submitIndexNow = async () => {
  // `SKIP_INDEXNOW=1` keeps local verification builds side-effect free. The
  // production build must run without it so new URLs are actually submitted.
  if (process.env.SKIP_INDEXNOW === "1") {
    console.log(`[IndexNow] Skipped (SKIP_INDEXNOW=1). ${allUrls.length} URLs were prepared but not submitted.`);
    return;
  }

  const payload = {
    host: "happyconvert.app",
    key: indexNowKey,
    keyLocation: `${siteUrl}/${indexNowFileName}`,
    urlList: allUrls
  };

  try {
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=utf-8"
      },
      body: JSON.stringify(payload)
    });
    if (res.ok || res.status === 202) {
      console.log(`[IndexNow] Successfully submitted ${allUrls.length} URLs to Bing/IndexNow (Status: ${res.status})`);
    } else {
      console.warn(`[IndexNow] Ping returned status ${res.status}`);
    }
  } catch (err) {
    console.warn(`[IndexNow] Network ping skipped/failed: ${err.message}`);
  }
};

await submitIndexNow();

console.log(`Prerendered ${sitemapUrls.length} localized SEO pages, sitemap.xml, and IndexNow key.`);
