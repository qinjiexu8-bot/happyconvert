/* Bilingual translations dictionary */
export const TRANSLATIONS = {
  en: {
    // topbar & brand
    logoSub: "Online Video & Audio Tools",
    brandTitle: "HappyConvert",
    privateBadge: "Private Browser Compute",
    engineReady: "✓ Core Engine Ready",
    engineLoading: "Loading WASM...",
    engineInit: "⚡ Initialise Engine",
    engineRetry: "Retry Engine",
    
    // nav
    navWorkspace: "Workspace",
    navFeatures: "Features",
    navFAQ: "FAQ",
    navConsole: "Console",
    showLogsLabel: "Show Processing Logs",
    heroBadgeText: "100% Local Compute • No Signup • Completely Free",
    heroTitle: "Offline-First, <span class=\"highlight\">Private Browser</span> Media Studio",
    heroSub: "Edit, compress, crop, and convert your media files locally inside your browser sandbox. 100% secure with zero server uploads—your files never leave your computer.",
    latestOutputTitle: "Latest Processed Output",
    latestOutputWarning: "Note: WebM, MKV, and MOV playback depends on your local app/browser support. For widest local playback compatibility, export MP4.",
    latestOutputClose: "Close Preview",
    loadAsInputBtn: "Load as Input",

    // tool tabs
    tool_Trim: "✂️ Trim / Cut",
    tool_Compress: "📉 Compress",
    tool_Convert: "🔄 Convert",
    tool_GIF: "🖼️ Export GIF",
    tool_ExtractAudio: "🎵 Audio Extract",
    tool_Crop: "📐 Crop Frame",
    tool_Merge: "🔗 Merge Clips",
    tool_Audio: "🎧 Audio Convert",

    // cards & titles
    inputCardTitle: "Media Input",
    localOnly: "Local Processing",
    dragText: "Drag media or click to load",
    formatsText: "Supports MP4, WebM, MOV, MKV, MP3, WAV",
    audioFormatsText: "Supports FLAC, M4A, APE, WMA, OPUS, OGG, AMR, WAV, CAF, WV, TTA, AC3, DTS & WebM",
    audioPreviewUnsupportedTitle: "Browser cannot preview this audio format natively",
    audioPreviewUnsupportedHint: "That is normal for formats like APE, WMA, AMR, CAF, WV, TTA, AC3, or DTS. Click Start Processing below to convert it to MP3, M4A, WAV, or FLAC.",
    drmNoticeTitle: "DRM-Protected Format Not Supported",
    drmNoticeDesc: "Detected a .{ext} file. This format uses streaming-platform DRM encryption. HappyConvert only converts unencrypted standard audio and video formats (such as FLAC, M4A, APE, WMA, OPUS, OGG, WAV, and MP3) and cannot decrypt DRM-protected files.",
    audioPresetLinksTitle: "Dedicated Audio Format Converters",
    audioPresetLinksSubtitle: "Jump straight to a converter tailored for formats that phones, car stereos, or editors cannot open.",
    removeFile: "Unload file",
    audioFile: "Audio file",

    toolsCardTitle: "Studio Tools",
    configLabel: "Config",
    
    // settings: trim
    trimCutMode: "Cut Mode",
    trimLossless: "Stream Copy (No Re-encode)",
    trimReencode: "Re-encode Video (Highly Compatible)",
    trimHelp: "* Stream Copy moves the existing encoded data without decoding it, so there is no second round of compression and the export is usually much faster.",
    trimStart: "Start Position",
    trimEnd: "End Position",
    
    // settings: compress
    compQuality: "Quality Level",
    compHigh: "High Quality (Low compression, CRF 18)",
    compMedium: "Balanced (Medium compression, CRF 23)",
    compLow: "Small File (High compression, CRF 30)",
    compHelp: "* CRF (Constant Rate Factor) determines standard visual loss. Higher numbers represent more aggressive sizing compression.",
    compScale: "Resolution Scale",
    compScaleOrig: "Original Resolution (100%)",
    compPreset: "Encoding Preset",
    compUltrafast: "Ultrafast (Extremely fast, larger size)",
    compVeryfast: "Veryfast (Fast balanced)",
    compSlow: "Medium (Slow, optimized size/quality)",
    
    // settings: convert
    convTarget: "Target Container",
    convVideoCodec: "Video Codec",
    convAudioCodec: "Audio Codec",
    convVideoH264: "H.264 AVC (Highly compatible)",
    convVideoVP9: "VP8 (WebM compatible)",
    convVideoCopy: "Direct Copy (Stream copy without re-encoding)",
    convAudioAAC: "AAC (Standard)",
    convAudioOpus: "Vorbis (WebM compatible)",
    convAudioCopy: "Direct Copy (Stream copy audio stream)",

    // settings: gif
    gifFps: "Frame Rate",
    gifFps5: "5 FPS (Super small size)",
    gifFps10: "10 FPS (Standard web animated GIF)",
    gifFps15: "15 FPS (Smooth playback)",
    gifFps20: "20 FPS (Fluid animation, large file)",
    gifWidth: "Scale Width",
    gifWidth320: "320px (Mobile thumbnail)",
    gifWidth480: "480px (Standard size)",
    gifWidth640: "640px (High resolution)",
    gifWidth800: "800px (Extra large size)",
    gifHelp: "* Generates a high-quality palette-mapped color grid. Keeps colors vibrant while minimizing file sizes.",

    // settings: extract audio
    audioFormat: "Audio Format",
    audioKbps: "Audio Bitrate",
    audioKbps128: "128 kbps (Standard quality)",
    audioKbps192: "192 kbps (High quality)",
    audioKbps256: "256 kbps (Premium music quality)",
    audioKbps320: "320 kbps (Maximum MP3 standard)",

    // settings: crop
    cropRatio: "Aspect Ratio Presets",
    cropW: "Width (px)",
    cropH: "Height (px)",
    cropX: "Offset X (px)",
    cropY: "Offset Y (px)",
    cropHelp: "* Look at the player preview screen. The dashed bounding mesh overlay shows your selected crop boundaries.",

    // settings: merge
    mergeCardTitle: "Clips to Merge",
    mergeDragText: "Drag clips here or click to add",
    mergeFormatsText: "Add two or more clips — MP4, MOV, MKV, WebM",
    mergeOrderHint: "Clips are joined in the order listed below. Use ↑ ↓ to reorder.",
    mergeAddClips: "Add more clips",
    mergeStageHelp: "Fast join copies the existing streams, which is the lightest path — but it is only safe when every clip shares the same codec, resolution, frame rate and audio layout. ffmpeg will not reliably tell you when they differ: a mismatched copy join can report success while quietly dropping the later clips' frames. So before a fast join, this tool probes every clip and switches to unified re-encode whenever the parameters do not match.",
    mergeModeLabel: "Join Mode",
    mergeModeCopy: "Fast join (stream copy, no re-encode)",
    mergeModeReencode: "Unified re-encode (normalise all clips)",
    mergeHelp: "* Fast join moves the compressed data as it is, so it is quick but only valid for clips that match. Unified re-encode decodes every clip at once, then scales, pads and re-times each one to the first clip's frame size and frame rate, and standardises audio to 48 kHz stereo. It is slower, depends on your CPU, and needs more memory because all clips are decoded together.",
    mergeTargetLabel: "Target Geometry",
    mergeNoClips: "Add clips first — the first clip defines the target resolution.",
    mergeClipCount: "Clips in queue",
    mergeResolving: "reading first clip...",

    // settings: audio format converter
    audioTargetLabel: "Output Format",
    audioTarget_mp3: "MP3 (lossy, most compatible)",
    audioTarget_m4a: "M4A / AAC (lossy, good for phones)",
    audioTarget_wav: "WAV (uncompressed PCM, largest)",
    audioTarget_flac: "FLAC (lossless compression)",
    audioTarget_opus: "OGG / Opus (lossy, efficient)",
    audioTarget_vorbis: "OGG / Vorbis (lossy, older)",
    audioTarget_aiff: "AIFF (uncompressed PCM)",
    audioConvertHelp: "* MP3, M4A, Opus and Vorbis are lossy: re-encoding discards more detail, and a higher bitrate cannot restore what an earlier encode already removed. WAV and FLAC keep the samples present in the source file. Opus output here uses FFmpeg's built-in Opus encoder — at the same bitrate it does not match the reference libopus encoder, which is not usable in this browser build.",

    // player screen
    playerPlaceholderTitle: "Media Studio Preview",
    playerPlaceholderSub: "Load a video or audio file to activate live editing timeline",

    // timeline
    selectionRange: "Selection Range",
    durationLabel: "Duration",
    playPause: "Play/Pause",
    playSelection: "Play Selection Slice",
    setCurrentStart: "[ Set Current Start",
    setCurrentEnd: "Set Current End ]",

    // console & export
    terminalOutput: "Terminal Output",
    toolHelp: "Tool Help",
    clearLogs: "Clear Logs",
    cliPrompt: "HC-WASM:$",
    progressLabel: "Progress Indicator",
    runTool: "⚡ Start Processing",
    runToolWorking: "⏳ Processing locally...",
    
    // gallery
    galleryTitle: "Exported Outputs Gallery",
    galleryFiles: "Files",
    galleryEmpty: "No generated exports in this session yet. Choose options and click the processing button above.",
    previewBtn: "Preview Output",
    downloadBtn: "Download File",

    // drag overlay
    dragOverlayTitle: "Drop your media file here",
    dragOverlaySub: "Instantly load video or audio into local sandbox timeline",

    // logs messages
    logInit: "System initialised. Drag & Drop a file or Load a Sample to auto-start local WASM engine.",
    logNoCloud: "No Cloud Server upload: Your files stay 100% inside your local browser container.",
    logLoadedFile: "Loaded local file",
    logUnloaded: "File unloaded.",
logWasmSuccess: "FFmpeg WASM environment initialized successfully. Local compute activated.",
    logWasmError: "Failed to initialize FFmpeg WASM",
    logWasmTimeout: "Loading timed out. Please check your connection and try again.",
    logTriggerWasm: "Loading & compiling FFmpeg core (WASM)...",
    logRunTool: "Initiating operation",
    logWritingSandbox: "Writing file to browser sandbox memory...",
    logSuccessFile: "Finished successfully! Created export",
    logRemoveExport: "Export removed from list.",
    logPlayExport: "Playing generated output preview",
    logCropPreset: "Crop preset applied",

    // Marketing Feature cards
    mCardTitle1: "100% Privacy Protected",
    mCardDesc1: "Unlike traditional online video converters, your files never leave your device. All rendering, slicing, cropping, and transcoding happens directly in your browser's sandboxed Memory via WebAssembly (WASM).",
    mCardTitle2: "No Cloud Queue Limits",
    mCardDesc2: "No premium subscriptions or server queue limits. Since computations are executed on your local CPU, you can transcode large files offline without uploading a single byte to external servers (recommended under 1GB for browser stability).",
    mCardTitle3: "Developer Grade Controls",
    mCardDesc3: "Powered by standard FFmpeg. You get granular control over container types, bitrates, quality scores (CRF), audio extractions, and a raw console command input box to type custom terminal scripts.",

    // FAQ Section
    faqTitle: "Frequently Asked Questions",
    faqQ1: "Is HappyConvert completely free to use? Do I need to register an account or pay?",
    faqA1_1: "Yes, HappyConvert is free to use. There is no registration required, no login needed, and no credit card or subscription fees, and you can use the video and audio tools straight away in your browser.",
    faqA1_2: "Exported files are watermark-free and there is no cloud queue, so you are not waiting on someone else's server. Practical file size depends on your browser and device memory. We cover running costs with non-intrusive advertising.",
    
    faqQ2: "Is HappyConvert really safe and private to use?",
    faqA2_1: "Traditional sites require you to upload private video recordings to their clouds, which adds a privacy risk you cannot inspect. We take a different approach.",
    faqA2_2: "HappyConvert uses WebAssembly to run the FFmpeg engine directly inside your browser. Processing is executed locally by your CPU inside the browser sandbox, so your files are not uploaded to a server for processing.",
    
    faqQ3: "What audio and video container formats are supported?",
    faqA3_1: "HappyConvert supports loading almost any standard media format recognized by FFmpeg, including MP4, WebM, MOV, MKV, AVI, FLV, MP3, WAV, M4A, and OGG.",
    faqA3_2: "You can export your results to web-compatible containers like MP4 (H.264 / AAC), WebM (VP8 / Vorbis), MOV, animated GIF, MP3, M4A, uncompressed WAV or AIFF, lossless FLAC, or OGG audio.",

    faqQ4: "Why does the engine take a moment to load initially?",
    faqA4_1: "On your first visit, your browser downloads the WebAssembly core engine (~30MB). Depending on your internet speed, this initial setup takes just a few seconds.",
    faqA4_2: "Once loaded, your browser caches the engine locally, so later visits load it from cache and the tool keeps working without a network connection.",

    faqQ5: "Does this tool work on mobile devices and tablets?",
    faqA5_1: "Yes! HappyConvert is built with modern responsive design and runs smoothly on Chrome, Safari, and Edge across iOS, iPadOS, and Android devices.",

    // Help Text Tab
    helpTitle: "Core Studio Functions:",
    helpTrim: "Trim / Cut: Set bounds on timeline. 'Stream Copy' avoids re-encoding and finishes instantly.",
    helpCompress: "Compress: Lower video resolution and adjust target visual CRF to minimize local file footprints.",
    helpConvert: "Convert: Transcode files to standard web formats like MP4, WebM, MOV, or audio formats like MP3/WAV.",
    helpGif: "Export GIF: Encodes frames to a high-quality palette-mapped GIF file. Range limits apply.",
    helpAudio: "Extract Audio: Strip video structures and write audio tracks directly into MP3/WAV stream formats.",
    helpCrop: "Crop Frame: Restructure visual bounds. Set custom parameters or apply grid-centered aspect ratios.",
    helpMerge: "Merge Clips: queue several clips, put them in order, then join them. Stream copy is the fastest path; if the clips do not match, the tool retries with unified re-encode.",
    helpAudioConvert: "Audio Convert: export MP3, M4A, WAV, FLAC, OGG or AIFF, or pull the audio track out of a video. WAV and FLAC keep the samples already in the source file.",
    helpCropGuide: "Look at the player preview screen. The dashed bounding mesh overlay shows your selected crop boundaries.",


    // Footer
    aboutUs: "About Us",
    privacyPolicy: "Privacy Policy",
    termsOfService: "Terms of Service",
    modalAboutTitle: "About HappyConvert",
    modalPrivacyTitle: "Privacy Policy",
    modalTermsTitle: "Terms of Service",
    copyright: "All rights reserved. 100% Client-side."
  },
  zh: {
    // topbar & brand
    logoSub: "免费在线音视频工具",
    brandTitle: "HappyConvert",
    privateBadge: "浏览器本地计算 (安全)",
    engineReady: "✓ 核心引擎就绪",
    engineLoading: "正在加载 WASM...",
    engineInit: "⚡ 初始化引擎",
    engineRetry: "重试引擎",
    
    // nav
    navWorkspace: "工作区",
    navFeatures: "特性说明",
    navFAQ: "常见问答",
    navConsole: "控制台",
    showLogsLabel: "显示运行日志",
    heroBadgeText: "100% 本地计算 • 不用注册 • 完全免费",
    heroTitle: "离线可用、<span class=\"highlight\">本地处理</span>的浏览器媒体工作室",
    heroSub: "在您的浏览器本地沙盒内直接进行视频裁剪、压缩、裁切与格式转换。100% 本地运算，无需上传任何服务器，保护您的隐私安全。",
    latestOutputTitle: "最新生成预览",
    latestOutputWarning: "提示: WebM、MKV、MOV 的本地播放取决于系统或播放器支持。若要下载后在电脑/手机上通用播放，建议导出 MP4。",
    latestOutputClose: "关闭预览",
    loadAsInputBtn: "设为当前输入",

    // tool tabs
    tool_Trim: "✂️ 视频剪切",
    tool_Compress: "📉 视频压缩",
    tool_Convert: "🔄 视频转码",
    tool_GIF: "🖼️ 导出 GIF",
    tool_ExtractAudio: "🎵 提取音频",
    tool_Crop: "📐 画面裁切",
    tool_Merge: "🔗 视频合并",
    tool_Audio: "🎧 音频转换",

    // cards & titles
    inputCardTitle: "媒体输入",
    localOnly: "本地处理",
    dragText: "拖拽媒体文件或点击此处加载",
    formatsText: "支持 MP4, WebM, MOV, MKV, MP3, WAV 等格式",
    audioFormatsText: "支持 FLAC、M4A、APE、WMA、OPUS、OGG、AMR、WAV、CAF、WV、TTA、AC3、DTS、WebM 等格式",
    audioPreviewUnsupportedTitle: "浏览器原生无法直接试听此音频格式",
    audioPreviewUnsupportedHint: "APE、WMA、AMR、CAF、WV、TTA、AC3、DTS 等格式无法在浏览器试听属于正常现象。直接点击下方「开始处理」即可转换为通用的 MP3、M4A、WAV 或 FLAC。",
    drmNoticeTitle: "不支持平台加密格式",
    drmNoticeDesc: "检测到 .{ext} 文件。该格式属于音乐平台的 DRM 版权加密封装，HappyConvert 仅支持未加密的标准音视频格式（如 FLAC、M4A、APE、WMA、OPUS、OGG、WAV、MP3 等），无法解密此类文件。",
    audioPresetLinksTitle: "常见音频格式转换直达",
    audioPresetLinksSubtitle: "针对手机、车机或剪辑软件播不了的各类非主流音频格式，一键直达专属转换页面。",
    removeFile: "卸载文件",
    audioFile: "音频文件",

    toolsCardTitle: "编辑工具",
    configLabel: "配置参数",
    
    // settings: trim
    trimCutMode: "裁剪模式",
    trimLossless: "流拷贝 (不重新编码)",
    trimReencode: "重新编码 (高兼容性)",
    trimHelp: "* 流拷贝 (Stream Copy) 直接搬运已有的编码数据、不解码，因此不会产生二次压缩，导出通常也快得多。",
    trimStart: "剪切起点",
    trimEnd: "剪切终点",
    
    // settings: compress
    compQuality: "压缩质量级别",
    compHigh: "高质量 (压缩率低, CRF 18)",
    compMedium: "平衡 (中度压缩, CRF 23)",
    compLow: "极小文件 (高压缩率, CRF 30)",
    compHelp: "* CRF（恒定速率因子）决定画质与体积的取舍，数值越大压缩率越高，文件体积越小，但细节损失也更明显。",
    compScale: "分辨率缩放",
    compScaleOrig: "原始分辨率 (100%)",
    compPreset: "编码速度预设",
    compUltrafast: "极速 Ultrafast (速度最快, 文件偏大)",
    compVeryfast: "快速 Veryfast (推荐, 速度与大小平衡)",
    compSlow: "标准 Medium (编码较慢, 文件体积优化)",
    
    // settings: convert
    convTarget: "目标封装格式",
    convVideoCodec: "视频编码器",
    convAudioCodec: "音频编码器",
    convVideoH264: "H.264 AVC (高兼容性)",
    convVideoVP9: "VP8 (WebM 兼容编码)",
    convVideoCopy: "直接拷贝 (不重新编码视频流)",
    convAudioAAC: "AAC (标准音频)",
    convAudioOpus: "Vorbis (WebM 兼容音频)",
    convAudioCopy: "直接拷贝 (不重新编码音频流)",

    // settings: gif
    gifFps: "动态图帧率",
    gifFps5: "5 帧/秒 (极小文件)",
    gifFps10: "10 帧/秒 (网页 GIF 标准帧率)",
    gifFps15: "15 帧/秒 (平滑播放)",
    gifFps20: "20 帧/秒 (丝滑动画, 文件较大)",
    gifWidth: "画面缩放宽度",
    gifWidth320: "320px (手机缩略图)",
    gifWidth480: "480px (推荐标准大小)",
    gifWidth640: "640px (高清晰度)",
    gifWidth800: "800px (超大画面)",
    gifHelp: "* 系统会生成专用的高质量调色板色网 (palettegen)。在确保色彩饱满的同时极力缩小 GIF 体积。",

    // settings: extract audio
    audioFormat: "音频导出格式",
    audioKbps: "音频比特率 (Bitrate)",
    audioKbps128: "128 kbps (标准音质)",
    audioKbps192: "192 kbps (高品质音质)",
    audioKbps256: "256 kbps (高保真音乐级别)",
    audioKbps320: "320 kbps (最高 MP3 规格)",

    // settings: crop
    cropRatio: "画面比例预设",
    cropW: "裁切宽度 (像素)",
    cropH: "裁切高度 (像素)",
    cropX: "X 轴偏移量 (像素)",
    cropY: "Y 轴偏移量 (像素)",
    cropHelp: "* 请看右侧播放器画面。紫色虚线网格即为最终裁剪导出的画面范围。",

    // settings: merge
    mergeCardTitle: "待合并片段",
    mergeDragText: "拖入视频片段，或点击此处添加",
    mergeFormatsText: "至少添加两段片段 — MP4、MOV、MKV、WebM",
    mergeOrderHint: "合并严格按下方列表顺序进行，可用 ↑ ↓ 调整次序。",
    mergeAddClips: "继续添加片段",
    mergeStageHelp: "快速合并直接复制现有数据流，是最省资源的路径 — 但只有当所有片段的编码、分辨率、帧率与音轨布局完全一致时才是安全的。规格不一致时 ffmpeg 不一定会告诉你：一个错配的流拷贝合并可能报告成功，同时悄悄丢掉后续片段的帧。所以本工具会在快速合并前先逐段预检，一旦参数对不上就自动改用统一重编码。",
    mergeModeLabel: "合并模式",
    mergeModeCopy: "快速合并 (流拷贝，不重新编码)",
    mergeModeReencode: "统一重编码 (把所有片段对齐规格)",
    mergeHelp: "* 快速合并只是搬运已有压缩数据，快，但仅对规格一致的片段有效。统一重编码会同时解码所有片段，再把每一段缩放、补边、对齐到第 1 段的分辨率与帧率，并把音频统一为 48 kHz 立体声。它更慢、受本机 CPU 限制，而且因为所有片段要同时解码，内存占用明显更高。",
    mergeTargetLabel: "目标画面规格",
    mergeNoClips: "请先添加片段 — 第一个片段的分辨率将作为目标规格。",
    mergeClipCount: "队列中片段数",
    mergeResolving: "正在读取第一个片段...",

    // settings: audio format converter
    audioTargetLabel: "输出格式",
    audioTarget_mp3: "MP3 (有损，通用性最好)",
    audioTarget_m4a: "M4A / AAC (有损，手机友好)",
    audioTarget_wav: "WAV (未压缩 PCM，体积最大)",
    audioTarget_flac: "FLAC (无损压缩)",
    audioTarget_opus: "OGG / Opus (有损，低码率效率高)",
    audioTarget_vorbis: "OGG / Vorbis (有损，较早期)",
    audioTarget_aiff: "AIFF (未压缩 PCM)",
    audioConvertHelp: "* MP3、M4A、Opus、Vorbis 都是有损格式：重新编码会再丢一次细节，提高码率也无法还原之前编码已经移除的内容。WAV 与 FLAC 保留源文件中现有的采样数据。此处的 Opus 输出来自 FFmpeg 内置的 Opus 编码器 —— 同码率下音质不及参考实现 libopus，而后者在这个浏览器版本里无法使用。",

    // player screen
    playerPlaceholderTitle: "媒体工作区预览",
    playerPlaceholderSub: "导入视频或音频文件后即可激活时间轴手柄进行剪辑",

    // timeline
    selectionRange: "所选裁剪区间",
    durationLabel: "总时长",
    playPause: "播放 / 暂停",
    playSelection: "预览裁剪片段",
    setCurrentStart: "[ 捕获当前播放时间为起点",
    setCurrentEnd: "捕获当前播放时间为终点 ]",

    // console & export
    terminalOutput: "终端日志输出",
    toolHelp: "工具指南",
    clearLogs: "清除日志",
    cliPrompt: "HC-WASM:$",
    progressLabel: "任务处理进度",
    runTool: "⚡ 立即开始处理",
    runToolWorking: "⏳ 正在本地极速处理中...",
    
    // gallery
    galleryTitle: "已生成的文件画廊",
    galleryFiles: "个文件",
    galleryEmpty: "当前会话暂未生成导出文件。设定参数后点击上方“一键处理”按钮即可在此处查看成果物。",
    previewBtn: "载入预览",
    downloadBtn: "下载到本地",

    // drag overlay
    dragOverlayTitle: "释放以导入媒体文件",
    dragOverlaySub: "自动将音视频载入本地沙盒进行实时处理",

    // logs messages
    logInit: "系统初始化完毕。拖拽文件或加载测试视频，将自动启动本地 WebAssembly (WASM) 媒体引擎。",
    logNoCloud: "本地处理：所有运算都在您的浏览器中完成，文件不需要上传到服务器。",
    logLoadedFile: "成功加载本地文件",
    logUnloaded: "文件已卸载。",
logWasmSuccess: "FFmpeg WASM 环境初始化成功，本地计算已就绪。",
    logWasmError: "初始化 FFmpeg WASM 引擎失败",
    logWasmTimeout: "加载超时，请检查网络后重试。",
    logTriggerWasm: "正在加载并编译 FFmpeg 核心 WASM 模块...",
    logRunTool: "正在初始化编辑任务",
    logWritingSandbox: "正在将文件写入浏览器沙盒虚拟文件系统...",
    logSuccessFile: "执行成功！已保存输出文件",
    logRemoveExport: "文件已从列表中移除。",
    logPlayExport: "正在播放生成的导出文件预览",
    logCropPreset: "已应用画面比例预设",

    // Marketing Feature cards
    mCardTitle1: "本地处理，隐私友好",
    mCardDesc1: "区别于传统在线音视频转换网站，文件不需要上传到任何云端服务器。所有剪辑、画面裁切、压缩和转码渲染都在浏览器内存中通过 WebAssembly (WASM) 完成。",
    mCardTitle2: "没有云端排队",
    mCardDesc2: "无需付费订阅，也不需要等服务器排队。因为运算都运行在您本机的 CPU 上，导入较大的视频也可以直接在本地处理，不消耗上传流量（为保证浏览器稳定性，推荐 1GB 以内视频）。",
    mCardTitle3: "专业级极客参数控制",
    mCardDesc3: "基于标准 FFmpeg 封装。支持控制封装容器、视频分辨率缩放、视觉损失 CRF、音频剥离以及原始 FFmpeg 命令行参数自定义输入，让资深级极客用户也能游刃有余。",

    // FAQ Section
    faqTitle: "常见问题解答",
    faqQ1: "使用 HappyConvert 是完全免费的吗？需要注册账号或付费订阅吗？",
    faqA1_1: "是的，HappyConvert 免费使用。无需注册账号、无需登录、无需绑定信用卡，打开网页即可使用全部音视频处理功能。",
    faqA1_2: "导出的文件不带水印，也没有转换次数限制，不需要排队等待；实际可处理的体积取决于浏览器内存。我们通过页面上的非侵入式广告维持运营。",
    
    faqQ2: "HappyConvert 真的安全保密吗？视频会上传到云服务器吗？",
    faqA2_1: "多数在线转换网站需要把您的私人视频上传到云端服务器，这会带来您无法核查的隐私风险。我们采用另一种做法：",
    faqA2_2: "HappyConvert 利用 WebAssembly 技术把 FFmpeg 引擎直接装载在您的浏览器本地。读取、转码与保存都在您本机的 CPU 与内存中完成，文件不会被上传到服务器处理。",
    
    faqQ3: "系统支持哪些音频和视频格式的导入与导出？",
    faqA3_1: "得益于 FFmpeg 的封装支持，HappyConvert 可以读取市面上常见的媒体格式，包括 MP4、WebM、MOV、MKV、AVI、FLV、MP3、WAV、M4A 与 OGG 等。",
    faqA3_2: "导出时，您可以转为网页兼容性良好的 MP4 (H.264)、WebM (VP8)、MOV、GIF 动图，或 MP3、M4A、未压缩 WAV/AIFF、无损 FLAC、OGG 等音频格式。",

    faqQ4: "为什么首次加载处理引擎需要一点时间？",
    faqA4_1: "在您第一次打开网页时，浏览器会下载 WebAssembly 本地处理引擎（约 30MB）。具体耗时取决于您的网络带宽。",
    faqA4_2: "加载成功后浏览器会把它放进本地缓存，之后再访问直接从缓存读取；引擎已在本地，断网状态下也可以继续处理文件。",

    faqQ5: "可以在手机、平板或 iPad 上流畅使用吗？",
    faqA5_1: "可以！HappyConvert 采用了现代响应式自适应布局。只要您在 iPhone、iPad 或 Android 设备上的 Chrome、Safari、Edge 等主流浏览器中打开，即可获得同样流畅便捷的触屏修图与转码体验！",

    // Help Text Tab
    helpTitle: "核心工作室功能指南：",
    helpTrim: "剪切 (Trim / Cut)：拖动时间轴选择剪切区间。“流拷贝”不解码、不二次压缩，通常更快完成裁剪。",
    helpCompress: "压缩画面 (Compress)：降低视频分辨率或调高 CRF 牺牲极少细节，实现体积大幅缩减。",
    helpConvert: "格式转码 (Convert)：转换为适合各大平台的 MP4, WebM (VP8) 视频或 MP3, WAV 音频。",
    helpGif: "导出 GIF (Export GIF)：将选中的视频片段导出为经过色彩空间优化的动态 GIF 图像。",
    helpAudio: "剥离音频 (Extract Audio)：自动剔除画面轨，将音频流单独提取输出为 MP3 / WAV 文件。",
    helpCrop: "裁切画面 (Crop)：设定局部像素矩形或直接调用 16:9 / 9:16 等自适应比例，裁剪画面死角。",
    helpMerge: "视频合并 (Merge)：把多段片段加入队列、排好顺序后一次拼接。流拷贝最快；片段参数不一致时工具会自动改用统一重编码重试。",
    helpAudioConvert: "音频转换 (Audio Convert)：导出 MP3、M4A、WAV、FLAC、OGG 或 AIFF，也可直接从视频中导出音轨。WAV 与 FLAC 保留源文件现有采样数据。",
    helpCropGuide: "请看上方播放器画面。紫色虚线网格即为最终裁剪导出的画面范围。",


    // Footer
    aboutUs: "关于我们",
    privacyPolicy: "隐私政策",
    termsOfService: "使用条款",
    modalAboutTitle: "关于 HappyConvert",
    modalPrivacyTitle: "隐私政策",
    modalTermsTitle: "使用条款",
    copyright: "保留所有权利。100% 本地运行。"
  }
};

export const TOOLS = [
  { id: "Trim" },
  { id: "Compress" },
  { id: "Convert" },
  { id: "GIF" },
  { id: "Extract Audio" },
  { id: "Crop" },
  { id: "Merge" },
  { id: "Audio" }
];
