/**
 * Dedicated SEO landing pages for high-demand audio format conversions.
 *
 * Each page reuses the Audio Converter tool (`toolId: "Audio"`) with a tailored
 * default target format (`defaultAudioTarget`), upload format pills, and format-
 * specific copy/FAQs addressing why the source format fails in car stereos,
 * phones, or editors. These pages are intentionally kept separate from
 * TOOL_PAGES so the top header dropdown stays compact (8 core tools), while
 * still being prerendered, indexed in sitemap.xml, and interlinked from
 * /convert-audio/ and each other.
 */

function createAudioConversionPage({
  slug,
  sourceName,
  sourceExt,
  defaultTarget = "mp3",
  pills,
  shortLabel,
  title,
  description,
  h1,
  seoH2,
  subtitle,
  intent,
  proTip,
  faqs
}) {
  return {
    path: `/${slug}/`,
    toolId: "Audio",
    isAudioConversionPage: true,
    sourceName,
    sourceExt,
    defaultAudioTarget: defaultTarget,
    uploadPills: pills,
    shortLabel,
    title,
    description,
    h1,
    seoH2,
    subtitle,
    intent,
    badge: {
      en: `🎧 ${sourceName} → MP3 / M4A / WAV / FLAC • Free • Local`,
      zh: `🎧 ${sourceName} 转 MP3 / M4A / WAV / FLAC • 免费 • 本地处理`
    },
    proTip,
    faqs
  };
}

export const AUDIO_CONVERSION_PAGES = [
  createAudioConversionPage({
    slug: "flac-to-mp3",
    sourceName: "FLAC",
    sourceExt: "flac",
    pills: ["FLAC", "MP3", "M4A", "WAV"],
    shortLabel: { en: "FLAC to MP3", zh: "FLAC 转 MP3" },
    title: {
      en: "FLAC to MP3 Converter Online - Free & Local in Browser",
      zh: "FLAC 转 MP3 在线转换器 - 免费本地无损音频转码"
    },
    description: {
      en: "Convert FLAC to MP3 online for free inside your browser. Shrink large lossless FLAC albums into portable 320kbps or 192kbps MP3 files for phones, car USB drives, and sharing.",
      zh: "免费在线将 FLAC 无损音频转换为 MP3。在浏览器本地完成转码，把体积庞大的 FLAC 音乐压缩为兼容车载 U 盘、手机与微信分享的 320k/192k MP3。"
    },
    h1: {
      en: "Free Online <span class=\"highlight\">FLAC to MP3</span> Converter",
      zh: "免费在线 <span class=\"highlight\">FLAC 转 MP3</span> 转换器"
    },
    seoH2: {
      en: "Convert Lossless FLAC Downloads to Compatible MP3 in Your Browser",
      zh: "在浏览器中将 FLAC 无损音乐快速转为通用 MP3"
    },
    subtitle: {
      en: "Turn bulky FLAC tracks into lightweight MP3 files (128k–320k) for car stereos, older MP3 players, and messaging apps — processed locally with WebAssembly.",
      zh: "把体积较大的 FLAC 音乐转换为通用 MP3（支持 128k–320k 码率），轻松适配车载 U 盘、手机和聊天软件分享，全程浏览器本地处理。"
    },
    intent: {
      en: "Best when a downloaded FLAC file is too large to send or won't play in your car stereo or editing app.",
      zh: "适合下载的无损 FLAC 文件体积太大发不出去，或者车载音响、剪辑软件无法识别播放的场景。"
    },
    proTip: {
      en: "💡 Pro-Tip: Choose 320 kbps MP3 to keep high listening fidelity while cutting FLAC file size by roughly 60–75%. If you want to keep lossless audio for Apple devices, you can also export WAV or AIFF here.",
      zh: "💡 专家建议：选择 320 kbps 码率的 MP3 可在保留较高听感的同时将 FLAC 体积缩小约 60%–75%。如果您希望保留现有无损采样，也可以直接切换输出为 WAV 或 AIFF。"
    },
    faqs: [
      {
        q: {
          en: "Why won't my downloaded FLAC files play in my car or iPhone?",
          zh: "为什么下载的 FLAC 音乐在车机或部分播放器里播不了？"
        },
        a: {
          en: "Many factory car head units, older MP3 players, and some video editors do not include a FLAC decoder. Converting FLAC to MP3 (192k or 320k) makes the track readable on virtually any playback device.",
          zh: "许多原厂车机、老式 MP3 播放器及部分剪辑软件内置的解码器不包含 FLAC。将 FLAC 转为 MP3（192k 或 320k）后，几乎可以在所有设备上直接播放。"
        }
      },
      {
        q: {
          en: "What bitrate should I choose when converting FLAC to MP3?",
          zh: "FLAC 转 MP3 应该选多少码率？"
        },
        a: {
          en: "320 kbps is the highest standard MP3 bitrate and works well for music libraries and car audio. 192 kbps offers a good balance between sound quality and smaller file size for sharing.",
          zh: "如果用于听歌收藏或车载音响，建议选 320 kbps（MP3 标准最高码率）；如果更看重体积小方便分享，192 kbps 是兼顾音质和体积的平衡选择。"
        }
      },
      {
        q: {
          en: "Are my FLAC files uploaded to a remote server?",
          zh: "我的 FLAC 音频文件会上传到服务器吗？"
        },
        a: {
          en: "No. Conversion runs inside your browser using FFmpeg WebAssembly, so your audio files are not actively uploaded for processing. Practical file size depends on your device memory.",
          zh: "不会。转码通过 FFmpeg WebAssembly 在您的浏览器本地运行，音频文件不会被主动上传处理；实际可处理大小取决于设备与浏览器内存。"
        }
      }
    ]
  }),

  createAudioConversionPage({
    slug: "m4a-to-mp3",
    sourceName: "M4A",
    sourceExt: "m4a",
    pills: ["M4A", "M4B", "M4R", "MP3"],
    shortLabel: { en: "M4A to MP3", zh: "M4A 转 MP3" },
    title: {
      en: "M4A to MP3 Converter Online - Free Browser Audio Converter",
      zh: "M4A 转 MP3 在线转换器 - 免费把苹果录音/M4A 转为 MP3"
    },
    description: {
      en: "Convert M4A (AAC or ALAC), M4B audiobooks, and iPhone Voice Memos to MP3 online for free. Runs locally in your browser with no account and no watermarks.",
      zh: "免费在线将 M4A（AAC/ALAC）、iPhone 语音备忘录与 M4B 有声书转换为 MP3。无需注册、无水印，浏览器本地完成转码。"
    },
    h1: {
      en: "Free Online <span class=\"highlight\">M4A to MP3</span> Converter",
      zh: "免费在线 <span class=\"highlight\">M4A 转 MP3</span> 转换器"
    },
    seoH2: {
      en: "Convert iPhone Voice Memos and M4A Music Tracks to MP3",
      zh: "轻松将 iPhone 语音备忘录与 M4A 音乐转为通用 MP3"
    },
    subtitle: {
      en: "Convert AAC or Apple Lossless (ALAC) M4A files into universally playable MP3, WAV, or FLAC right inside your browser.",
      zh: "支持将 AAC 或 Apple Lossless (ALAC) 编码的 M4A 文件转为通用 MP3、WAV 或 FLAC，解决老车机和 Windows 软件无法打开的问题。"
    },
    intent: {
      en: "Ideal for iPhone Voice Memos, non-DRM iTunes purchases, and downloaded Bilibili/YouTube M4A audio tracks.",
      zh: "非常适合处理 iPhone 语音备忘录、非加密 M4A 音乐下载以及 B站/YouTube 提取出的 M4A 音轨。"
    },
    proTip: {
      en: "💡 Pro-Tip: Most M4A voice memos are recorded around 64–128 kbps AAC. Choosing 192 kbps MP3 preserves clarity without creating unnecessarily large files.",
      zh: "💡 专家建议：手机语音备忘录的 M4A 码率通常在 64–128 kbps 左右，转成 192 kbps 的 MP3 即可兼顾清晰度与体积；如果是 ALAC 无损 M4A，建议选 320 kbps 或 FLAC。"
    },
    faqs: [
      {
        q: {
          en: "Can this tool convert both AAC and ALAC M4A files?",
          zh: "这个工具同时支持 AAC 和 ALAC（苹果无损）的 M4A 文件吗？"
        },
        a: {
          en: "Yes. Both standard AAC-encoded M4A files and Apple Lossless (ALAC) M4A files are decoded natively by our browser FFmpeg engine and can be exported to MP3, FLAC, or WAV.",
          zh: "是的。无论是普通的 AAC 编码 M4A，还是苹果无损 ALAC 编码的 M4A，内置的 FFmpeg 引擎都能直接解码并导出为 MP3、FLAC 或 WAV。"
        }
      },
      {
        q: {
          en: "Can it convert DRM-protected Apple Music downloads (.m4p)?",
          zh: "可以转换带 DRM 加密的 Apple Music 文件（如 .m4p）吗？"
        },
        a: {
          en: "No. HappyConvert only converts unencrypted standard audio files. DRM-protected streaming files cannot be decrypted here.",
          zh: "不可以。HappyConvert 仅支持未加密的标准音频文件，不支持破解或转换受 DRM 版权保护的流媒体加密文件。"
        }
      },
      {
        q: {
          en: "Does it also work with M4B audiobooks and M4R ringtones?",
          zh: "同样支持 M4B 有声书和 M4R 铃声文件吗？"
        },
        a: {
          en: "Yes. M4B and M4R use the same MP4 audio container as M4A and can be selected and converted directly to MP3.",
          zh: "支持。M4B 和 M4R 与 M4A 使用相同的音频容器，可以直接拖入并转换为 MP3。"
        }
      }
    ]
  }),

  createAudioConversionPage({
    slug: "wma-to-mp3",
    sourceName: "WMA",
    sourceExt: "wma",
    pills: ["WMA", "MP3", "M4A", "WAV"],
    shortLabel: { en: "WMA to MP3", zh: "WMA 转 MP3" },
    title: {
      en: "WMA to MP3 Converter Online - Free Local Windows Audio Converter",
      zh: "WMA 转 MP3 在线转换器 - 免费解决 WMA 手机/Mac 播不了"
    },
    description: {
      en: "Convert Windows Media Audio (WMA) files to MP3, M4A, or WAV directly in your browser. Play legacy Windows music and voice recorder files on Mac, iPhone, Android, and car stereos.",
      zh: "免费在线将老式 Windows Media Audio (WMA) 音频转为 MP3、M4A 或 WAV。让老音乐库和录音笔的 WMA 文件能在 Mac、iPhone、安卓和车机上顺畅播放。"
    },
    h1: {
      en: "Free Online <span class=\"highlight\">WMA to MP3</span> Converter",
      zh: "免费在线 <span class=\"highlight\">WMA 转 MP3</span> 转换器"
    },
    seoH2: {
      en: "Convert Legacy WMA Music & Voice Recorder Files to MP3",
      zh: "把老式 WMA 音乐与录音笔文件一键转为通用 MP3"
    },
    subtitle: {
      en: "Modern phones, Macs, and browsers rarely play WMA natively. Decode WMAv1, WMAv2, and WMA Pro locally in your browser and export clean MP3 files.",
      zh: "如今的手机、Mac 和浏览器大多不再原生支持 WMA。我们通过本地 FFmpeg 引擎解码 WMAv1/WMAv2/WMA Pro 并输出标准 MP3。"
    },
    intent: {
      en: "Built for older Windows music collections, digital voice recorders, and downloaded WMA tracks that refuse to open on modern devices.",
      zh: "专为早期 Windows 音乐收藏、数码录音笔导出的 WMA 文件设计，解决现代设备打不开的痛点。"
    },
    proTip: {
      en: "💡 Pro-Tip: It is completely normal if your browser cannot preview the WMA file before conversion — click Start Processing and the FFmpeg WebAssembly engine will decode it directly.",
      zh: "💡 专家建议：选入 WMA 文件后如果浏览器预览区提示无法直接试听，这属于正常现象；直接点击下方「开始处理」，内置的 FFmpeg 引擎会直接完成解码和转换。"
    },
    faqs: [
      {
        q: {
          en: "Why can't I play WMA files on my Mac, iPhone, or Android phone?",
          zh: "为什么 WMA 文件在 Mac、iPhone 或安卓手机上打不开？"
        },
        a: {
          en: "WMA (Windows Media Audio) is a legacy Microsoft format that Apple devices, web browsers, and most modern mobile players no longer support natively. Converting to MP3 solves playback compatibility.",
          zh: "WMA 是早期的微软音频格式，苹果设备、现代浏览器以及大部分新手机和车机已不再内置其解码器。转为 MP3 即可彻底解决兼容性问题。"
        }
      },
      {
        q: {
          en: "Which WMA codecs are supported?",
          zh: "支持哪些版本的 WMA 编码？"
        },
        a: {
          en: "Standard WMAv1, WMAv2, and WMA 9 Professional (wmapro) unencrypted files are supported. DRM-protected legacy WMA files cannot be converted.",
          zh: "支持未加密的 WMAv1、WMAv2 和 WMA Pro（wmapro）文件；早年带微软 DRM 加密保护的 WMA 文件无法转换。"
        }
      }
    ]
  }),

  createAudioConversionPage({
    slug: "opus-to-mp3",
    sourceName: "OPUS",
    sourceExt: "opus",
    pills: ["OPUS", "OGG", "WEBM", "MP3"],
    shortLabel: { en: "OPUS to MP3", zh: "OPUS 转 MP3" },
    title: {
      en: "OPUS to MP3 Converter Online - Free Local Browser Tool",
      zh: "OPUS 转 MP3 在线转换器 - 免费解决 OPUS 语音/音乐无法播放"
    },
    description: {
      en: "Convert OPUS audio files (from YouTube, WhatsApp, Telegram, or Discord) to MP3 or WAV locally in your browser. Free to use, no uploads and no watermarks.",
      zh: "免费在线将 OPUS 音频文件（常见于 YouTube/B站下载、WhatsApp/Telegram 语音导出）转换为 MP3 或 WAV，浏览器本地处理。"
    },
    h1: {
      en: "Free Online <span class=\"highlight\">OPUS to MP3</span> Converter",
      zh: "免费在线 <span class=\"highlight\">OPUS 转 MP3</span> 转换器"
    },
    seoH2: {
      en: "Convert OPUS Voice Notes & Web Audio Downloads to MP3",
      zh: "把 OPUS 语音消息与网页下载音频转为通用 MP3"
    },
    subtitle: {
      en: "OPUS is efficient on the web, but many car stereos, iPhones, Windows Media Player, and video editors reject .opus files. Convert them to MP3 locally in seconds.",
      zh: "OPUS 在网页和聊天软件中压缩率极高，但很多车机、iPhone、Windows 播放器及剪辑软件无法直接识别 .opus。在这里即可本地转为 MP3。"
    },
    intent: {
      en: "Great for WhatsApp/Telegram voice messages, downloaded YouTube audio tracks, and Discord recordings.",
      zh: "适合处理 WhatsApp/Telegram 导出的语音文件、YouTube/网页下载的 OPUS 音轨以及游戏/语音软件录音。"
    },
    proTip: {
      en: "💡 Pro-Tip: OPUS voice recordings usually have a low bitrate (24–64 kbps), so 128 kbps MP3 is plenty for speech. For music downloaded as OPUS, pick 192–256 kbps MP3.",
      zh: "💡 专家建议：聊天语音类 OPUS 原本码率较低，转 128 kbps MP3 已非常清晰；如果是网页下载的音乐类 OPUS，建议选择 192–256 kbps。"
    },
    faqs: [
      {
        q: {
          en: "Why did my downloaded music or voice message save as .opus?",
          zh: "为什么下载的音乐或导出的语音是 .opus 格式？"
        },
        a: {
          en: "Platforms like YouTube, WhatsApp, Telegram, and Discord use OPUS because it keeps files very small. However, older media players and car USB systems still expect MP3.",
          zh: "YouTube、WhatsApp、Telegram 和 Discord 广泛使用 OPUS 以节省流量和存储空间，但传统播放器和车载 U 盘大多只认 MP3。"
        }
      },
      {
        q: {
          en: "Can I also convert OPUS to WAV for editing?",
          zh: "可以把 OPUS 转成 WAV 用于后期剪辑吗？"
        },
        a: {
          en: "Yes — just switch the output format dropdown from MP3 to WAV (uncompressed PCM) before starting the conversion.",
          zh: "可以。在下方输出格式下拉框中将 MP3 切换为 WAV（未压缩 PCM），即可直接导入剪映、Premiere 或 Audacity 编辑。"
        }
      }
    ]
  }),

  createAudioConversionPage({
    slug: "ape-to-mp3",
    sourceName: "APE",
    sourceExt: "ape",
    pills: ["APE", "FLAC", "MP3", "WAV"],
    shortLabel: { en: "APE to MP3 / FLAC", zh: "APE 转 MP3 / FLAC" },
    title: {
      en: "APE to MP3 & FLAC Converter Online - Free Monkey's Audio Tool",
      zh: "APE 转 MP3 / FLAC 在线转换器 - 免费无损 APE 音频解码"
    },
    description: {
      en: "Convert Monkey's Audio (.ape) lossless files to MP3, FLAC, or WAV directly in your browser. Fix APE playback issues on phones, car stereos, Mac, and video editors.",
      zh: "免费在线将 Monkey's Audio (.ape) 无损音乐转换为 MP3、FLAC 或 WAV。彻底解决网盘下载的 APE 音乐在手机、车机和剪辑软件里播不了的问题。"
    },
    h1: {
      en: "Free Online <span class=\"highlight\">APE to MP3</span> & FLAC Converter",
      zh: "免费在线 <span class=\"highlight\">APE 转 MP3 / FLAC</span> 转换器"
    },
    seoH2: {
      en: "Decode Monkey's Audio (.ape) to MP3, FLAC or WAV Locally",
      zh: "浏览器本地将 APE 无损音乐转为 MP3、FLAC 或 WAV"
    },
    subtitle: {
      en: "APE lossless packs are common in Hi-Fi archives, yet almost no phone, car stereo, or browser plays them natively. Convert APE to MP3 for portability or to FLAC to keep lossless audio.",
      zh: "APE 无损格式在网盘和 Hi-Fi 资源中很常见，但几乎所有手机原生播放器、车机和苹果设备都不支持。在这里可转 MP3 方便播放，或转 FLAC 保留无损音质。"
    },
    intent: {
      en: "Best for Hi-Fi lossless APE downloads that need to play on iPhones, Android phones, car USB drives, or editing software.",
      zh: "专为网盘/无损合集下载的 .ape 文件打造，既可转为 320k MP3 放进车机，也可转为兼容性更好的 FLAC 无损格式。"
    },
    proTip: {
      en: "💡 Pro-Tip: Want to stay lossless while gaining wider player support? Switch the output format to FLAC — it preserves the exact decoded PCM samples from your APE file with much better device compatibility.",
      zh: "💡 专家建议：如果想保留无损音质又想让大部分播放器支持，可以把输出格式切换为 FLAC；如果追求手机和老车机最大兼容性，选择 320 kbps MP3 即可。"
    },
    faqs: [
      {
        q: {
          en: "Why won't my .ape file preview in the browser before converting?",
          zh: "为什么拖入 .ape 文件后浏览器不能直接试听？"
        },
        a: {
          en: "No mainstream web browser includes a native Monkey's Audio (APE) decoder. That is expected — simply click Start Processing and our FFmpeg WebAssembly engine will decode the APE file and output MP3, FLAC, or WAV.",
          zh: "所有主流浏览器都不原生支持 Monkey's Audio (.ape) 解码，无法试听是正常现象。直接点击「开始处理」，我们的 FFmpeg WebAssembly 引擎会直接解码并导出 MP3、FLAC 或 WAV。"
        }
      },
      {
        q: {
          en: "Should I convert APE to MP3 or FLAC?",
          zh: "APE 应该转成 MP3 还是 FLAC？"
        },
        a: {
          en: "Choose MP3 (320 kbps) if you need maximum compatibility with car stereos, phones, and smaller file sizes. Choose FLAC if you want a lossless copy that works in modern music players.",
          zh: "如果用于车载 U 盘、手机通用播放或希望体积小，选 320 kbps MP3；如果希望保留无损采样数据供现代音乐播放器收藏，选 FLAC。"
        }
      }
    ]
  }),

  createAudioConversionPage({
    slug: "ogg-to-mp3",
    sourceName: "OGG",
    sourceExt: "ogg",
    pills: ["OGG", "OGA", "MP3", "WAV"],
    shortLabel: { en: "OGG to MP3", zh: "OGG 转 MP3" },
    title: {
      en: "OGG to MP3 Converter Online - Free Browser Audio Converter",
      zh: "OGG 转 MP3 在线转换器 - 免费在线 OGG 音频转码"
    },
    description: {
      en: "Convert OGG Vorbis and OGG Opus files to MP3, M4A, or WAV locally in your browser. Fix OGG playback issues on iPhone, Safari, QuickTime, and car stereos.",
      zh: "免费在线将 OGG（Vorbis/Opus）音频转为 MP3、M4A 或 WAV。解决 OGG 文件在 iPhone、Safari、QuickTime 和部分车机上无法播放的问题。"
    },
    h1: {
      en: "Free Online <span class=\"highlight\">OGG to MP3</span> Converter",
      zh: "免费在线 <span class=\"highlight\">OGG 转 MP3</span> 转换器"
    },
    seoH2: {
      en: "Convert OGG Vorbis Audio Files to MP3 or WAV in Browser",
      zh: "在浏览器中将 OGG 音频快速转换为 MP3 或 WAV"
    },
    subtitle: {
      en: "Turn game sound effects, web audio, and OGG music downloads into universally supported MP3 or WAV files without uploading them to a server.",
      zh: "把游戏音效素材、网页音频和 OGG 音乐下载转为通用的 MP3 或 WAV，全程在本地浏览器完成，无需上传。"
    },
    intent: {
      en: "Useful for OGG audio downloads and game assets that won't open in Apple QuickTime, iOS, or car audio systems.",
      zh: "适合处理在苹果设备、剪辑软件或车机上打不开的 OGG 音乐和音效文件。"
    },
    proTip: {
      en: "💡 Pro-Tip: OGG is already a lossy format. Exporting at 192 kbps MP3 keeps quality close to the source without inflating file size; choose WAV if you are importing the clip into a video editor.",
      zh: "💡 专家建议：OGG 本身是有损格式，转成 192 kbps MP3 即可很好地保留听感；如果打算导入剪辑软件做音效，建议输出 WAV。"
    },
    faqs: [
      {
        q: {
          en: "Why don't OGG files play on iPhone or Mac QuickTime?",
          zh: "为什么 OGG 文件在 iPhone 和 Mac QuickTime 上播不了？"
        },
        a: {
          en: "Apple's native media frameworks (iOS Files, QuickTime, Apple Music) do not natively support OGG Vorbis containers. Converting OGG to MP3 or M4A makes them playable across Apple devices.",
          zh: "苹果系统的原生播放框架（iOS 文件、QuickTime 等）默认不支持 OGG 容器。将 OGG 转为 MP3 或 M4A 即可在所有苹果设备上正常播放。"
        }
      },
      {
        q: {
          en: "What bitrate should I choose when converting OGG to MP3?",
          zh: "OGG 转 MP3 应该选什么码率？"
        },
        a: {
          en: "Because OGG is already a lossy format, 192 kbps MP3 usually keeps sound quality close to the source without bloating file size. If you are preparing game sound effects for video editing, choose WAV instead.",
          zh: "OGG 本身是有损编码，转成 192 kbps MP3 通常就能很好地保留原有听感且体积适中；如果要把游戏音效放进剪辑软件，建议直接输出 WAV。"
        }
      },
      {
        q: {
          en: "Does this support both OGG Vorbis and OGG Opus files?",
          zh: "同时支持 OGG Vorbis 和 OGG Opus 编码吗？"
        },
        a: {
          en: "Yes. Both Vorbis and Opus streams inside .ogg or .oga containers are decoded locally in your browser by FFmpeg WebAssembly.",
          zh: "支持。无论 .ogg 或 .oga 容器内部是 Vorbis 还是 Opus 编码，内置 FFmpeg WebAssembly 引擎都会在浏览器本地自动识别并解码。"
        }
      }
    ]
  }),

  createAudioConversionPage({
    slug: "amr-to-mp3",
    sourceName: "AMR",
    sourceExt: "amr",
    pills: ["AMR", "3GA", "MP3", "WAV"],
    shortLabel: { en: "AMR to MP3", zh: "AMR 录音转 MP3" },
    title: {
      en: "AMR to MP3 Converter Online - Convert Phone Voice Recordings",
      zh: "AMR 转 MP3 在线转换器 - 免费手机通话/语音录音转码"
    },
    description: {
      en: "Convert AMR and 3GA mobile voice recordings to MP3 or WAV locally in your browser. Make old Android call recordings and voice memos playable on Windows, Mac, and iPhone.",
      zh: "免费在线将 AMR 和 3GA 手机录音转换为 MP3 或 WAV。让安卓通话录音、老式语音备忘录在电脑、iPhone 和微信中直接播放。"
    },
    h1: {
      en: "Free Online <span class=\"highlight\">AMR to MP3</span> Converter",
      zh: "免费在线 <span class=\"highlight\">AMR 转 MP3</span> 转换器"
    },
    seoH2: {
      en: "Convert AMR-NB, AMR-WB & 3GA Voice Recordings to MP3",
      zh: "本地将 AMR-NB、AMR-WB 与 3GA 手机录音转为 MP3"
    },
    subtitle: {
      en: "AMR is a narrowband speech format used by Android recorders and feature phones that desktop players often refuse to open. Convert it privately in your browser.",
      zh: "AMR 是安卓录音机和早期手机常用的语音压缩格式，电脑和苹果手机往往无法直接打开。本地浏览器转码，更好地保护您的私人录音隐私。"
    },
    intent: {
      en: "Built for private call recordings, interview voice notes, and legacy mobile AMR/3GA files.",
      zh: "非常适合处理私密通话录音、采访语音备份以及老手机导出的 AMR/3GA 录音文件。"
    },
    proTip: {
      en: "💡 Pro-Tip: Because AMR is a low-bitrate speech format, 128 kbps MP3 is more than enough to keep every spoken word clear while keeping the output compact.",
      zh: "💡 专家建议：AMR 本身是低码率语音编码，导出选择 128 kbps MP3 即可完整保留人声清晰度且文件体积非常小。"
    },
    faqs: [
      {
        q: {
          en: "Is it safe to convert private call recordings here?",
          zh: "在这里转换私密通话录音安全吗？"
        },
        a: {
          en: "Yes. HappyConvert decodes AMR inside your browser's local WebAssembly sandbox — your recordings are not actively uploaded to any remote server.",
          zh: "安全。HappyConvert 在您的浏览器本地 WebAssembly 沙盒中解码 AMR，录音文件不会被主动上传到任何远程服务器。"
        }
      },
      {
        q: {
          en: "Do you support both AMR-NB and AMR-WB (wideband)?",
          zh: "同时支持 AMR-NB 和 AMR-WB 高清语音吗？"
        },
        a: {
          en: "Yes, our FFmpeg WebAssembly build includes both amrnb and amrwb decoders.",
          zh: "支持，内置的 FFmpeg 引擎同时包含 amrnb 与 amrwb 解码器。"
        }
      }
    ]
  }),

  createAudioConversionPage({
    slug: "wav-to-mp3",
    sourceName: "WAV",
    sourceExt: "wav",
    pills: ["WAV", "AIFF", "MP3", "M4A"],
    shortLabel: { en: "WAV to MP3", zh: "WAV 转 MP3" },
    title: {
      en: "WAV to MP3 Converter Online - Compress Large WAV Audio Free",
      zh: "WAV 转 MP3 在线转换器 - 免费将大体积 WAV 压缩为 MP3"
    },
    description: {
      en: "Convert uncompressed WAV files to lightweight MP3 (128k–320k) or M4A locally in your browser. Shrink recording size by up to 90% for easy sharing and web playback.",
      zh: "免费在线将未压缩的 WAV 音频转为轻量级 MP3（128k–320k）或 M4A。在浏览器本地大幅缩小录音体积，方便邮件、微信发送和网页上传。"
    },
    h1: {
      en: "Free Online <span class=\"highlight\">WAV to MP3</span> Converter",
      zh: "免费在线 <span class=\"highlight\">WAV 转 MP3</span> 转换器"
    },
    seoH2: {
      en: "Shrink Uncompressed WAV Recordings into Compact MP3 Files",
      zh: "将大体积 WAV 录音快速压缩为小巧通用的 MP3"
    },
    subtitle: {
      en: "A 5-minute stereo WAV recording can exceed 50 MB. Convert it locally to 192k or 320k MP3 for fast sharing and broad player support.",
      zh: "一段 5 分钟的立体声 WAV 录音通常超过 50 MB。本地转为 192k 或 320k MP3 后体积可缩小 80%–90%，更易于传输和播放。"
    },
    intent: {
      en: "Best for podcast drafts, studio exports, CD rips, and voice recorder WAV files that are too large to send.",
      zh: "适合播客素材、录音笔导出的 WAV、CD 抓轨和音乐制作导出的大文件，需要压缩分享时使用。"
    },
    proTip: {
      en: "💡 Pro-Tip: Use 320 kbps MP3 for music masters, 192 kbps for podcasts, or switch output to FLAC if you want smaller files without losing any PCM sample data.",
      zh: "💡 专家建议：音乐成品建议选 320 kbps MP3，播客/人声选 192 kbps 即可；如果既想缩小体积又不想损失任何采样数据，可以把输出切换为 FLAC。"
    },
    faqs: [
      {
        q: {
          en: "How much smaller will my WAV file become as an MP3?",
          zh: "WAV 转成 MP3 后体积能小多少？"
        },
        a: {
          en: "Uncompressed 16-bit 44.1 kHz stereo WAV uses about 1,411 kbps. Converting to 192 kbps MP3 reduces file size by roughly 85%, and 320 kbps MP3 reduces it by about 75%.",
          zh: "标准 16-bit 44.1 kHz 立体声 WAV 码率约为 1,411 kbps。转为 192 kbps MP3 后体积大约减少 85%，转为 320 kbps MP3 也能减少约 75%。"
        }
      },
      {
        q: {
          en: "When should I keep WAV instead of converting to MP3?",
          zh: "什么情况下应该保留 WAV 而不是转成 MP3？"
        },
        a: {
          en: "Keep WAV if you are still mixing, mastering, or editing the audio in a DAW or video editor. Convert to MP3 (192k or 320k) for final delivery, email attachments, chat sharing, or portable playback.",
          zh: "如果音频还需要继续混音、母带或导入剪辑软件二次编辑，建议保留 WAV；如果已经定稿需要发微信、传邮件或放进车机播放，转成 192k/320k MP3 更实用。"
        }
      },
      {
        q: {
          en: "Can I shrink a WAV file without using lossy compression?",
          zh: "有没有办法缩小 WAV 体积但又不使用有损压缩？"
        },
        a: {
          en: "Yes — switch the output format card from MP3 to FLAC. FLAC typically cuts WAV size by 30–50% while preserving the exact PCM samples from your source file.",
          zh: "可以。把输出格式卡片切换为 FLAC，通常能把 WAV 体积缩小 30%–50%，同时完整保留源文件现有的 PCM 采样数据。"
        }
      }
    ]
  }),

  createAudioConversionPage({
    slug: "webm-to-mp3",
    sourceName: "WebM / MKA",
    sourceExt: "webm",
    pills: ["WEBM", "MKA", "MKV", "MP3"],
    shortLabel: { en: "WebM / MKA to MP3", zh: "WebM / MKA 转 MP3" },
    title: {
      en: "WebM & MKA to MP3 Converter Online - Extract Audio Locally",
      zh: "WebM / MKA 转 MP3 在线转换器 - 网页下载音频转 MP3"
    },
    description: {
      en: "Convert WebM and Matroska Audio (.mka) downloads to MP3, M4A, or WAV right in your browser. Turn browser-downloaded audio streams into car- and phone-friendly MP3.",
      zh: "免费在线将 WebM 和 MKA 音频文件转换为 MP3、M4A 或 WAV。把浏览器插件下载的网页音轨转为手机和车机都能播放的 MP3。"
    },
    h1: {
      en: "Free Online <span class=\"highlight\">WebM & MKA to MP3</span> Converter",
      zh: "免费在线 <span class=\"highlight\">WebM / MKA 转 MP3</span> 转换器"
    },
    seoH2: {
      en: "Convert WebM & Matroska (.mka) Streams to Standard MP3",
      zh: "将 WebM 与 MKA 网页音频流本地转为标准 MP3"
    },
    subtitle: {
      en: "Many web downloaders save audio tracks inside .webm or .mka containers that car stereos and iPhones cannot open. Convert them directly to MP3 here.",
      zh: "许多网页下载工具保存下来的纯音频是 .webm 或 .mka 容器，放进车载 U 盘或手机往往无法识别。在这里可以直接剥离并转为标准 MP3。"
    },
    intent: {
      en: "Ideal for audio-only WebM files, MKA Matroska audio tracks, and browser screen recordings.",
      zh: "适合处理纯音频 WebM、Matroska (.mka) 音轨以及浏览器录屏文件的音频导出。"
    },
    proTip: {
      en: "💡 Pro-Tip: Even if your .webm file includes a video track, this converter automatically strips the video (`-vn`) and exports only the clean audio track.",
      zh: "💡 专家建议：即使您的 .webm 文件带有视频画面，此工具也会自动剔除画面（`-vn`），只保留干净的纯音频并导出。"
    },
    faqs: [
      {
        q: {
          en: "Can this convert both audio-only WebM and WebM video files?",
          zh: "纯音频 WebM 和带画面的 WebM 视频都能转成 MP3 吗？"
        },
        a: {
          en: "Yes. Both audio-only WebM/MKA files and WebM videos are supported; any video track is discarded automatically during audio export.",
          zh: "都可以。无论是纯音频 WebM/MKA 还是带画面的 WebM 视频都能直接拖入，导出时会自动丢弃视频流。"
        }
      },
      {
        q: {
          en: "Why won't my car stereo or iPhone open .webm or .mka files?",
          zh: "为什么车机或 iPhone 打不开下载下来的 .webm 或 .mka 文件？"
        },
        a: {
          en: "WebM and Matroska (.mka) are web/open containers designed for browsers and desktop media players. Most factory car USB systems and iOS native apps expect MP3 or M4A instead.",
          zh: "WebM 和 Matroska（.mka）是面向网页和桌面播放器的开源容器，绝大多数原厂车载 U 盘和 iOS 原生应用只识别 MP3 或 M4A。"
        }
      },
      {
        q: {
          en: "Are my WebM/MKA files uploaded to a server for extraction?",
          zh: "转换 WebM/MKA 时文件会上传到服务器吗？"
        },
        a: {
          en: "No. Extraction and transcoding happen locally in your browser's WebAssembly memory, so large recordings do not need to be uploaded over your network.",
          zh: "不会。音轨分离和转码都在浏览器本地 WebAssembly 内存中完成，不需要通过网络上传文件。"
        }
      }
    ]
  }),

  createAudioConversionPage({
    slug: "caf-to-mp3",
    sourceName: "CAF",
    sourceExt: "caf",
    pills: ["CAF", "AIFF", "MP3", "WAV"],
    shortLabel: { en: "CAF to MP3", zh: "CAF 转 MP3" },
    title: {
      en: "CAF to MP3 Converter Online - Convert Apple Core Audio Free",
      zh: "CAF 转 MP3 在线转换器 - 免费转换苹果 CAF 录音格式"
    },
    description: {
      en: "Convert Apple Core Audio Format (.caf) files from GarageBand, Logic Pro, or iOS apps to MP3 or WAV locally in your browser.",
      zh: "免费在线将苹果 Core Audio Format (.caf) 文件（来自 GarageBand、Logic Pro 或 iOS 应用）转换为通用 MP3 或 WAV。"
    },
    h1: {
      en: "Free Online <span class=\"highlight\">CAF to MP3</span> Converter",
      zh: "免费在线 <span class=\"highlight\">CAF 转 MP3</span> 转换器"
    },
    seoH2: {
      en: "Convert Apple CAF Audio Loops & iOS Recordings to MP3",
      zh: "浏览器本地将苹果 CAF 音效与录音转为 MP3"
    },
    subtitle: {
      en: "CAF is an Apple-only container used by macOS and iOS apps that Windows and Android players rarely recognize. Convert CAF to MP3 or WAV locally.",
      zh: "CAF 是苹果生态专用的音频容器，Windows、安卓和常规播放器大多无法直接打开。在这里可本地转为 MP3 或 WAV。"
    },
    intent: {
      en: "Best for GarageBand sound loops, iOS app voice exports, and macOS Core Audio recordings.",
      zh: "适合处理 GarageBand 音效素材、iOS 应用导出的录音文件以及 macOS CAF 音频。"
    },
    proTip: {
      en: "💡 Pro-Tip: CAF files can wrap PCM, ALAC, or AAC audio inside. Our FFmpeg engine automatically detects the inner codec and converts it to your chosen target format.",
      zh: "💡 专家建议：CAF 容器内部可能封装了 PCM、ALAC 或 AAC 编码，内置 FFmpeg 会自动识别内部编码并转换为您选定的目标格式。"
    },
    faqs: [
      {
        q: {
          en: "What is a .caf audio file?",
          zh: ".caf 是什么音频格式？"
        },
        a: {
          en: "CAF stands for Core Audio Format, developed by Apple for macOS and iOS apps like GarageBand and Logic Pro. Converting to MP3 or WAV lets you play and share it on non-Apple devices.",
          zh: "CAF 是苹果开发的 Core Audio Format 容器，常见于 GarageBand、Logic Pro 及部分 iOS 录音应用。转为 MP3 或 WAV 后即可在 Windows 和安卓设备上正常播放。"
        }
      },
      {
        q: {
          en: "Can I convert CAF loops to WAV for Windows DAWs?",
          zh: "可以把苹果 CAF 采样素材转成 WAV 给 Windows 编曲软件用吗？"
        },
        a: {
          en: "Yes. Switch the output format card to WAV (uncompressed PCM) so your GarageBand or Logic loops open cleanly in FL Studio, Ableton Live, Audacity, or Premiere on Windows.",
          zh: "可以。将输出格式卡片切换为 WAV（未压缩 PCM），即可把 GarageBand 或 Logic 的采样素材无障碍导入 Windows 下的 FL Studio、Ableton、Audacity 或 Premiere。"
        }
      },
      {
        q: {
          en: "Why can't Chrome or Edge preview my .caf file before conversion?",
          zh: "为什么 Chrome 或 Edge 在转换前无法试听 .caf 文件？"
        },
        a: {
          en: "Non-Safari browsers do not include a native Apple CAF demuxer. That only affects the preview bar — clicking Start Processing hands the file to FFmpeg WebAssembly, which decodes CAF locally.",
          zh: "除 Safari 外的浏览器通常不内置苹果 CAF 解封装器，因此预览条无法试听属正常现象；直接点击「立即开始处理」即可由内置 FFmpeg WebAssembly 完成本地解码。"
        }
      }
    ]
  }),

  createAudioConversionPage({
    slug: "ac3-to-mp3",
    sourceName: "AC3 / DTS",
    sourceExt: "ac3",
    pills: ["AC3", "EAC3", "DTS", "MP3"],
    shortLabel: { en: "AC3 / DTS to MP3", zh: "AC3 / DTS 转 MP3" },
    title: {
      en: "AC3 & DTS to MP3 Converter Online - Downmix Surround Audio",
      zh: "AC3 / DTS 转 MP3 在线转换器 - 多声道环绕声音轨转码"
    },
    description: {
      en: "Convert Dolby Digital (.ac3, .eac3) and DTS (.dts) surround audio tracks into stereo MP3, M4A, or WAV locally in your browser.",
      zh: "免费在线将杜比数字 (.ac3 / .eac3) 与 DTS (.dts) 多声道环绕声音轨转换为立体声 MP3、M4A 或 WAV，解决普通播放器无声或报错问题。"
    },
    h1: {
      en: "Free Online <span class=\"highlight\">AC3 & DTS to MP3</span> Converter",
      zh: "免费在线 <span class=\"highlight\">AC3 / DTS 转 MP3</span> 转换器"
    },
    seoH2: {
      en: "Convert AC3, E-AC3 & DTS Audio Tracks to Stereo MP3 Locally",
      zh: "在浏览器本地将 AC3 / DTS 多声道音频转为立体声 MP3"
    },
    subtitle: {
      en: "Extracted a 5.1 AC3 or DTS soundtrack from a movie or Blu-ray rip that plays silently on phones and basic players? Convert it cleanly to stereo MP3 or WAV.",
      zh: "从高清电影或车载资源提取出的 5.1 声道 AC3 / DTS 音轨在手机和普通播放器上常常无声或打不开？在这里直接下混为通用立体声 MP3 或 WAV。"
    },
    intent: {
      en: "Great for Blu-ray soundtrack rips, cinema audio clips, and multi-channel car audio tracks.",
      zh: "适合高清影视音轨提取、车载多声道音乐转换以及后期剪辑素材预处理。"
    },
    proTip: {
      en: "💡 Pro-Tip: Multi-channel 5.1 AC3/DTS tracks are automatically downmixed to stereo when exporting to MP3, making them immediately playable on headphones, phones, and car stereos.",
      zh: "💡 专家建议：导出为 MP3 时，5.1 等多声道 AC3/DTS 会自动下混为标准立体声，耳机、手机和普通车机都能正常出声。"
    },
    faqs: [
      {
        q: {
          en: "Can I convert 5.1 surround AC3 or DTS files to normal stereo MP3?",
          zh: "可以把 5.1 声道的 AC3 或 DTS 转成普通立体声 MP3 吗？"
        },
        a: {
          en: "Yes. FFmpeg automatically downmixes multi-channel AC3, E-AC3, and DTS streams to stereo when encoding MP3 so they play cleanly on standard speakers and headphones.",
          zh: "可以。编码为 MP3 时，FFmpeg 会自动将多声道 AC3、E-AC3 或 DTS 下混为双声道立体声，确保在手机、耳机和普通音响上正常播放。"
        }
      },
      {
        q: {
          en: "Why do AC3 and DTS tracks have no sound in browsers or basic video players?",
          zh: "为什么 AC3 和 DTS 音轨在浏览器或普通播放器里没有声音？"
        },
        a: {
          en: "Dolby Digital (AC3/E-AC3) and DTS require licensed hardware or software decoders that web browsers, many mobile players, and basic car stereos omit. Converting to MP3, M4A, or WAV removes that compatibility barrier.",
          zh: "杜比数字（AC3/E-AC3）和 DTS 属于影院多声道编码，浏览器、大量手机原生播放器和普通车机默认不包含其解码授权。转为 MP3、M4A 或 WAV 即可正常发声。"
        }
      },
      {
        q: {
          en: "Should I convert AC3/DTS to MP3 or WAV for video editing?",
          zh: "如果要在剪辑软件里使用 AC3/DTS 音轨，选 MP3 还是 WAV？"
        },
        a: {
          en: "Choose WAV for timeline editing to avoid re-encoding artifacts, or 320 kbps MP3 if you want a smaller standalone music/dialogue file for portable playback.",
          zh: "剪辑后期建议选 WAV 以避免二次有损压缩；如果只是导出纯音频在手机或车机上收听，选 320 kbps MP3 即可。"
        }
      }
    ]
  }),

  createAudioConversionPage({
    slug: "wv-to-mp3",
    sourceName: "WV / TTA",
    sourceExt: "wv",
    pills: ["WV", "TTA", "FLAC", "MP3"],
    shortLabel: { en: "WV / TTA to MP3", zh: "WV / TTA 无损转 MP3" },
    title: {
      en: "WavPack (WV) & TTA to MP3 / FLAC Converter Online - Free",
      zh: "WV (WavPack) / TTA 转 MP3 & FLAC 在线转换器"
    },
    description: {
      en: "Convert WavPack (.wv) and True Audio (.tta) lossless files to MP3, FLAC, or WAV directly in your browser. No software install and no uploads.",
      zh: "免费在线将小众无损格式 WavPack (.wv) 和 True Audio (.tta) 转换为 MP3、FLAC 或 WAV，浏览器本地解码，无需安装专业播放器。"
    },
    h1: {
      en: "Free Online <span class=\"highlight\">WV & TTA to MP3</span> Converter",
      zh: "免费在线 <span class=\"highlight\">WV / TTA 转 MP3</span> 转换器"
    },
    seoH2: {
      en: "Convert Niche Lossless WavPack (.wv) & TTA Audio to MP3 or FLAC",
      zh: "将发烧友小众无损 WV / TTA 格式转为通用 MP3 或 FLAC"
    },
    subtitle: {
      en: "WavPack (.wv) and True Audio (.tta) are respected lossless formats in audiophile archives, but regular phones and car stereos cannot open them. Convert them to MP3 or FLAC locally.",
      zh: "WavPack (.wv) 与 True Audio (.tta) 是发烧友无损资源中常见的小众格式，普通手机、苹果设备和车机几乎全部无法识别。在这里可本地转为 MP3 或 FLAC。"
    },
    intent: {
      en: "Built for audiophile lossless archives (.wv and .tta) that need to become everyday MP3 or FLAC files.",
      zh: "专为网盘与发烧友无损打包资源（.wv / .tta）打造，一键转换为日常可用的 MP3 或主流无损 FLAC。"
    },
    proTip: {
      en: "💡 Pro-Tip: If you want to keep lossless audio while ditching niche containers, switch the output format to FLAC instead of MP3.",
      zh: "💡 专家建议：如果您希望摆脱小众格式的同时保留无损音质，只需在下方将输出格式从 MP3 切换为 FLAC 即可。"
    },
    faqs: [
      {
        q: {
          en: "Can I convert .wv or .tta to FLAC without losing quality?",
          zh: "可以把 .wv 或 .tta 转为 FLAC 保留无损音质吗？"
        },
        a: {
          en: "Yes. Both WavPack and TTA are lossless codecs; decoding them to FLAC or WAV preserves the exact PCM audio samples present in the source file.",
          zh: "可以。WavPack 和 TTA 本身都是无损编码，将它们解码并输出为 FLAC 或 WAV 即可完整保留源文件中的现有 PCM 采样数据。"
        }
      },
      {
        q: {
          en: "Why don't phones or car stereos recognize WavPack (.wv) and True Audio (.tta)?",
          zh: "为什么手机和车机都不认识 WavPack (.wv) 和 True Audio (.tta)？"
        },
        a: {
          en: "WV and TTA are niche audiophile lossless formats mainly supported by desktop players like foobar2000. Converting them to FLAC (lossless) or 320 kbps MP3 makes them usable on everyday devices.",
          zh: "WV 和 TTA 属于小众发烧友无损格式，通常只有 foobar2000 等桌面专业播放器支持。转为通用的 FLAC（无损）或 320 kbps MP3 后，日常手机和车机就能直接播放。"
        }
      },
      {
        q: {
          en: "Does converting large .wv or .tta files require uploading them online?",
          zh: "转换较大的 .wv 或 .tta 无损文件需要上传到云端吗？"
        },
        a: {
          en: "No. Decoding runs locally inside your browser via FFmpeg WebAssembly, saving upload bandwidth; practical file size depends on your device's available RAM.",
          zh: "不需要。解码通过 FFmpeg WebAssembly 在您的浏览器本地完成，不消耗上传流量；实际可处理体积取决于设备可用内存。"
        }
      }
    ]
  })
];
