/**
 * Structured SEO & user-guidance helpers shared by both React runtime (src/App.jsx)
 * and build-time static prerendering (scripts/prerender-seo.mjs).
 *
 * Copy stays strictly honest and conservative (no unverifiable claims) so every
 * generated section passes scripts/audit-blog-content.mjs.
 */

export function getToolHowToSteps(toolId, pageConfig, lang) {
  const isZh = lang === "zh";
  const isAudioPreset = Boolean(pageConfig?.isAudioConversionPage);
  const srcName = pageConfig?.sourceName || "";

  if (toolId === "Audio") {
    return {
      title: isZh
        ? (isAudioPreset ? `3 步将 ${srcName} 转为 MP3 或其他格式` : "3 步完成本地音频格式转换")
        : (isAudioPreset ? `How to Convert ${srcName} to MP3 in 3 Steps` : "How to Convert Audio Locally in 3 Steps"),
      steps: [
        {
          num: "01",
          heading: isZh
            ? (isAudioPreset ? `选择本地 ${srcName} 文件` : "导入本地音频或视频文件")
            : (isAudioPreset ? `Load your local ${srcName} file` : "Load a local audio or video file"),
          body: isZh
            ? "点击上传区或直接拖入文件（支持 FLAC、M4A、APE、WMA、OPUS、OGG、AMR、CAF、AC3、DTS 等未加密格式）。若浏览器无法直接试听冷门格式，直接进入下一步即可。"
            : "Click or drop your file (supports unencrypted FLAC, M4A, APE, WMA, OPUS, OGG, AMR, CAF, AC3, DTS, and video audio tracks). A preview notice on uncommon formats is expected."
        },
        {
          num: "02",
          heading: isZh ? "选择输出格式与码率" : "Choose output format & bitrate",
          body: isZh
            ? "点选目标格式卡片（MP3 兼容性最好，FLAC/WAV 保留现有无损采样），有损格式可按需选择 128k–320k 码率。"
            : "Pick an output card (MP3 for cars and phones, FLAC or WAV to keep current samples intact) and select a bitrate (128k–320k) for lossy formats."
        },
        {
          num: "03",
          heading: isZh ? "本地解码并下载成品" : "Convert locally & download",
          body: isZh
            ? "点击「立即开始处理」，FFmpeg WebAssembly 会在浏览器内存中完成解码转码，无需上传服务器；完成后可直接试听并保存到本地。"
            : "Click Start Processing. FFmpeg WebAssembly decodes and encodes inside your browser memory without uploading the file, then lets you preview and save."
        }
      ]
    };
  }

  if (toolId === "Trim") {
    return {
      title: isZh ? "3 步快速剪切视频片段" : "How to Cut a Video Clip in 3 Steps",
      steps: [
        {
          num: "01",
          heading: isZh ? "导入视频并定位片段" : "Load video & set timestamps",
          body: isZh
            ? "将本地 MP4、MOV、MKV 或 WebM 视频拖入工作台，拖动时间轴双滑块或输入精确起止时间。"
            : "Drop a local MP4, MOV, MKV, or WebM video into the workbench and drag the timeline handles or enter exact start/end timestamps."
        },
        {
          num: "02",
          heading: isZh ? "选择流拷贝或重新编码" : "Pick Stream Copy or Re-encode",
          body: isZh
            ? "优先使用「流拷贝」跳过重编码以保持原画质并加快导出；需要精确到非关键帧时切换为「重新编码」。"
            : "Use Stream Copy to export quickly without re-encoding, or switch to Re-encode when you need frame-accurate cuts."
        },
        {
          num: "03",
          heading: isZh ? "浏览器本地导出下载" : "Export & download locally",
          body: isZh
            ? "点击「立即开始处理」，剪辑过程在本地内存完成，生成无水印片段后一键保存。"
            : "Click Start Processing. Trimming runs in local browser memory and produces a clean, watermark-free clip ready to download."
        }
      ]
    };
  }

  if (toolId === "Compress") {
    return {
      title: isZh ? "3 步缩小视频文件体积" : "How to Compress a Video in 3 Steps",
      steps: [
        {
          num: "01",
          heading: isZh ? "加载需要瘦身的视频" : "Load the video to shrink",
          body: isZh
            ? "拖入体积过大的 MP4、MOV 或录屏文件，桌面浏览器建议处理 1 GB 以内的素材以保持稳定。"
            : "Drop a large MP4, MOV, or screen recording. Files under 1 GB run reliably in desktop browser memory."
        },
        {
          num: "02",
          heading: isZh ? "调整 CRF 质量与分辨率" : "Adjust CRF quality & resolution",
          body: isZh
            ? "在压缩等级中选择画质与体积平衡（默认 CRF 23），必要时配合 720p/480p 缩放显著降低体积。"
            : "Pick a CRF compression level (CRF 23 balances clarity and size) and optionally scale down to 720p or 480p for sharing."
        },
        {
          num: "03",
          heading: isZh ? "对比体积并保存" : "Compare file size & save",
          body: isZh
            ? "点击「立即开始处理」，完成后页面会自动显示压缩前后的体积对比，预览无误即可下载。"
            : "Click Start Processing. Once finished, review the before-and-after size savings, preview playback, and download."
        }
      ]
    };
  }

  if (toolId === "GIF") {
    return {
      title: isZh ? "3 步将视频片段转为清晰 GIF" : "How to Turn a Video into a GIF in 3 Steps",
      steps: [
        {
          num: "01",
          heading: isZh ? "导入视频并截取短片段" : "Load video & pick a short segment",
          body: isZh
            ? "拖入视频后先用时间轴裁出 3–10 秒精华片段，片段越短，生成的 GIF 体积越小且画质越清晰。"
            : "Load your video and select a 3–10 second highlight on the timeline to keep GIF file size practical."
        },
        {
          num: "02",
          heading: isZh ? "设置画面宽度与帧率" : "Choose width & frame rate (FPS)",
          body: isZh
            ? "聊天表情包建议 320–480px、10–12 FPS；产品演示建议 640px、15 FPS，引擎会自动生成专用调色板。"
            : "Use 320–480px at 10–12 FPS for chat reactions, or 640px at 15 FPS for UI demos with custom palette generation."
        },
        {
          num: "03",
          heading: isZh ? "本地渲染并保存动图" : "Render locally & download GIF",
          body: isZh
            ? "点击「立即开始处理」在浏览器本地生成无水印 GIF，直接在页面预览循环效果后下载。"
            : "Click Start Processing to render a watermark-free GIF locally, preview the loop, and save."
        }
      ]
    };
  }

  if (toolId === "Extract Audio") {
    return {
      title: isZh ? "3 步从视频中提取纯音频" : "How to Extract Audio from Video in 3 Steps",
      steps: [
        {
          num: "01",
          heading: isZh ? "导入带音轨的视频文件" : "Load your video file",
          body: isZh
            ? "拖入本地 MP4、MOV、MKV 或 WebM 视频，也可以在时间轴上只勾选需要提取的片段区间。"
            : "Drop a local MP4, MOV, MKV, or WebM video, and optionally trim the start and end times on the timeline."
        },
        {
          num: "02",
          heading: isZh ? "选择 MP3 或 WAV 输出" : "Choose MP3 or WAV output",
          body: isZh
            ? "日常收听或分享选 MP3（192k–320k）；需要导入剪辑软件做后期处理则选未压缩 WAV。"
            : "Pick MP3 (192k–320k) for portable playback and sharing, or uncompressed WAV for video and audio editing."
        },
        {
          num: "03",
          heading: isZh ? "本地剥离画面并下载" : "Strip video locally & download",
          body: isZh
            ? "点击「立即开始处理」，视频画面会被自动剔除，仅保留干净音频供试听与下载。"
            : "Click Start Processing to drop the video stream in browser memory and download the clean audio track."
        }
      ]
    };
  }

  if (toolId === "Crop") {
    return {
      title: isZh ? "3 步自由裁切视频画面比例" : "How to Crop Video Aspect Ratio in 3 Steps",
      steps: [
        {
          num: "01",
          heading: isZh ? "加载视频预览画面" : "Load your video preview",
          body: isZh
            ? "导入本地视频后，预览区会自动叠加上可视化的裁切取景框。"
            : "Load a local video file and an interactive crop frame appears directly over the video preview."
        },
        {
          num: "02",
          heading: isZh ? "选择 9:16 / 16:9 / 1:1 或微调坐标" : "Pick 9:16, 16:9, 1:1 or drag edges",
          body: isZh
            ? "一键套用短视频竖屏、横屏或正方形比例，也可以手动拖拽选框去掉黑边或无关角落。"
            : "Apply a preset ratio for Reels, TikTok, or YouTube, or drag the frame handles to remove black bars."
        },
        {
          num: "03",
          heading: isZh ? "本地渲染导出新画面" : "Render & save locally",
          body: isZh
            ? "点击「立即开始处理」，FFmpeg WebAssembly 在本地完成裁切编码并输出无水印 MP4。"
            : "Click Start Processing to crop locally via FFmpeg WebAssembly and download the watermark-free MP4."
        }
      ]
    };
  }

  if (toolId === "Merge") {
    return {
      title: isZh ? "3 步将多段视频拼接合并" : "How to Merge Multiple Videos in 3 Steps",
      steps: [
        {
          num: "01",
          heading: isZh ? "多选视频并排列播放顺序" : "Add clips & arrange playback order",
          body: isZh
            ? "一次选择多段本地视频文件，使用上下箭头调整拼接顺序，系统会自动检测片段编码规格。"
            : "Select multiple local video clips and reorder them with the up/down buttons. Stream parameters are checked automatically."
        },
        {
          num: "02",
          heading: isZh ? "自动匹配流拷贝或统一重编码" : "Use Stream Copy or Unified Re-encode",
          body: isZh
            ? "同源同规格片段可走「流拷贝」快速拼接；来自不同设备的片段可选择「统一重编码」对齐分辨率与帧率。"
            : "Matching clips join quickly via Stream Copy; mixed-device clips can use Unified Re-encode to normalize resolution and frame rate."
        },
        {
          num: "03",
          heading: isZh ? "本地合并导出完整视频" : "Merge locally & download",
          body: isZh
            ? "点击「立即开始处理」，在浏览器本地完成拼接，完成后预览并下载完整 MP4。"
            : "Click Start Processing to join your clips in browser memory and save the finished MP4."
        }
      ]
    };
  }

  // Default: Convert / Homepage
  return {
    title: isZh ? "3 步在浏览器本地完成视频转码" : "How to Convert Video Locally in 3 Steps",
    steps: [
      {
        num: "01",
        heading: isZh ? "选择本地视频或音频文件" : "Load a local video or audio file",
        body: isZh
          ? "点击上传框或拖入 MP4、MOV、WebM、MKV 等文件，无需注册账号，也不会主动上传到云端服务器。"
          : "Click or drag in an MP4, MOV, WebM, or MKV file. No account needed and files are not actively uploaded to a cloud processor."
      },
      {
        num: "02",
        heading: isZh ? "套用一键预设或自定义编码器" : "Pick a preset or custom codec",
        body: isZh
          ? "可直接点选「iPhone MOV 转 MP4」「WebM 网页视频」「分离纯音频 MP3」预设，或自行调整封装与编码器。"
          : "Use a one-click preset (MOV to MP4, WebM, or Extract MP3) or pick container, video codec, and audio codec manually."
      },
      {
        num: "03",
        heading: isZh ? "本地运行 FFmpeg 并下载" : "Process locally & download",
        body: isZh
          ? "点击「立即开始处理」，浏览器通过 WebAssembly 本地执行转码，完成后直接在页面预览并保存到设备。"
          : "Click Start Processing to run FFmpeg WebAssembly inside your browser tab, then preview and save the watermark-free output."
      }
    ]
  };
}

export function getFormatComparisonTable(toolId, lang) {
  const isZh = lang === "zh";

  if (toolId === "Audio" || toolId === "Extract Audio") {
    return {
      title: isZh ? "常见音频格式对比速查表" : "Audio Format Comparison Guide",
      subtitle: isZh
        ? "不确定该选哪种输出格式？根据体积、音质保留方式和播放设备兼容性快速决策。"
        : "Not sure which output format fits your player? Compare compression, typical size, and device support.",
      headers: isZh
        ? ["输出格式", "编码类型", "每分钟参考体积", "设备兼容性", "最适合的场景"]
        : ["Format", "Type", "Approx. Size / min", "Compatibility", "Best Used For"],
      rows: isZh
        ? [
            ["MP3", "有损 (128k–320k)", "0.9 – 2.4 MB", "极高（几乎通吃）", "车载 U 盘、手机播放、微信分享"],
            ["M4A (AAC)", "有损 (128k–320k)", "0.9 – 2.4 MB", "高（苹果/现代手机）", "iPhone、Mac、移动设备日常听歌"],
            ["FLAC", "无损压缩", "4 – 7 MB", "中高（现代播放器）", "保留 APE/WAV 无损采样、本地音乐收藏"],
            ["WAV", "未压缩 PCM", "约 10.6 MB", "高（专业软件首选）", "剪映/Premiere 剪辑、配音与后期混音"],
            ["OGG (Opus)", "有损（低码高效）", "0.5 – 1.4 MB", "中（网页/安卓）", "网页音频、游戏素材、极致小体积语音"]
          ]
        : [
            ["MP3", "Lossy (128k–320k)", "0.9 – 2.4 MB", "Universal", "Car USB drives, older players, sharing"],
            ["M4A (AAC)", "Lossy (128k–320k)", "0.9 – 2.4 MB", "High (Apple/Mobile)", "iPhone, Mac, portable music libraries"],
            ["FLAC", "Lossless", "4 – 7 MB", "Moderate–High", "Archiving APE/WAV without quality loss"],
            ["WAV", "Uncompressed PCM", "~10.6 MB", "High (Editors)", "Premiere, DaVinci Resolve, audio mixing"],
            ["OGG (Opus)", "Lossy (Efficient)", "0.5 – 1.4 MB", "Web / Android", "Web playback, compact voice recordings"]
          ]
    };
  }

  return {
    title: isZh ? "常见视频格式对比速查表" : "Video Format Comparison Guide",
    subtitle: isZh
      ? "对比 MP4、MOV、WebM、MKV 与 GIF 的编码特性，选择最适合分享、剪辑或网页嵌入的格式。"
      : "Compare MP4, MOV, WebM, MKV, and GIF to choose the right container for sharing, editing, or web playback.",
    headers: isZh
      ? ["容器格式", "常用编码", "文件体积", "设备兼容性", "最适合的场景"]
      : ["Container", "Common Codecs", "Relative Size", "Compatibility", "Best Used For"],
    rows: isZh
      ? [
          ["MP4", "H.264 + AAC", "小–中", "极高（全平台通用）", "微信/社媒发布、Windows/Mac、手机播放"],
          ["MOV", "H.264 / HEVC", "中–大", "高（苹果生态优先）", "iPhone 拍摄原片、Final Cut / Mac 剪辑"],
          ["WebM", "VP8 / VP9 + Vorbis", "小", "高（现代浏览器）", "网页视频背景、文档嵌入、轻量分发"],
          ["MKV", "H.264 / 多轨封装", "中–大", "中（桌面播放器）", "多音轨/多字幕归档、VLC 桌面播放"],
          ["GIF", "256 色调色板", "随帧率/宽度变化", "极高（免播放器）", "聊天表情、教程步骤演示、GitHub 文档"]
        ]
      : [
          ["MP4", "H.264 + AAC", "Small–Medium", "Universal", "Social media, messaging, Windows, Mac, mobile"],
          ["MOV", "H.264 / HEVC", "Medium–Large", "High (Apple)", "iPhone originals, Final Cut Pro, macOS editing"],
          ["WebM", "VP8 / VP9 + Vorbis", "Small", "Modern Browsers", "Web embeds, product demos, lightweight hosting"],
          ["MKV", "H.264 / Multi-track", "Medium–Large", "Desktop Players", "Multi-audio/subtitle archives, VLC playback"],
          ["GIF", "256-color Palette", "Depends on FPS/Width", "Universal (No player)", "Chat reactions, UI walkthroughs, docs"]
        ]
  };
}

export function getRelatedGuidesForPage(pageConfig, blogPages = [], limit = 3) {
  const articles = blogPages.filter((item) => item.isArticle);
  if (!articles.length) return [];

  const byRecency = (a, b) => Date.parse(b.date?.en || 0) - Date.parse(a.date?.en || 0);
  const sorted = [...articles].sort(byRecency);

  // Homepage: pick a balanced mix across audio, video convert/compress, and trim/merge
  if (!pageConfig || pageConfig.path === "/") {
    const picked = [];
    const usedTools = new Set();
    for (const article of sorted) {
      if (picked.length >= limit) break;
      const bucket = article.toolLink || "other";
      if (!usedTools.has(bucket)) {
        usedTools.add(bucket);
        picked.push(article);
      }
    }
    for (const article of sorted) {
      if (picked.length >= limit) break;
      if (!picked.includes(article)) picked.push(article);
    }
    return picked;
  }

  const picked = [];
  const seen = new Set();
  const push = (item) => {
    if (!item || seen.has(item.path) || picked.length >= limit) return;
    seen.add(item.path);
    picked.push(item);
  };

  // 1. Exact toolLink match
  sorted.filter((a) => a.toolLink === pageConfig.path).forEach(push);

  // 2. For dedicated audio conversion pages or /convert-audio/, pull all audio-related guides
  if (pageConfig.toolId === "Audio") {
    sorted
      .filter((a) => a.toolLink === "/convert-audio/" || (a.toolLink && a.toolLink.endsWith("-to-mp3/")))
      .forEach(push);
  }

  // 3. Fallback to most recent articles so every page always has rich guide cards
  sorted.forEach(push);
  return picked;
}
