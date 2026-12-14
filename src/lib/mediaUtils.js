/* Helper: format seconds to MM:SS or MM:SS.CC */
export function formatTime(seconds, includeMs = false) {
  if (!Number.isFinite(seconds) || seconds <= 0) {
    return includeMs ? "00:00.00" : "00:00";
  }
  const whole = Math.floor(seconds);
  const minutes = Math.floor(whole / 60);
  const restSecs = whole % 60;
  const ms = Math.floor((seconds - Math.floor(seconds)) * 100);
  
  const minStr = String(minutes).padStart(2, "0");
  const secStr = String(restSecs).padStart(2, "0");
  const msStr = String(ms).padStart(2, "0");
  
  return includeMs ? `${minStr}:${secStr}.${msStr}` : `${minStr}:${secStr}`;
}

/* Helper: parse MM:SS or decimal seconds to raw seconds number */
export function parseTime(value) {
  const raw = String(value).trim();
  if (!raw) return 0;
  if (!raw.includes(":")) return Number(raw);
  const parts = raw.split(":").map(Number);
  if (parts.some((part) => Number.isNaN(part))) return NaN;
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  return NaN;
}

/* Helper: extract extension from file */
export function extensionFor(file) {
  const match = file?.name?.match(/\.([a-z0-9]+)$/i);
  return match ? match[1].toLowerCase() : "mp4";
}

export const AUDIO_INPUT_EXTENSIONS = [
  "mp3",
  "m4a",
  "m4b",
  "m4r",
  "aac",
  "wav",
  "flac",
  "ogg",
  "oga",
  "opus",
  "aiff",
  "aif",
  "ape",
  "wma",
  "amr",
  "3ga",
  "caf",
  "wv",
  "tta",
  "ac3",
  "eac3",
  "dts",
  "mka",
  "mp2"
];

export const MEDIA_FILE_ACCEPT = [
  "video/*",
  "audio/*",
  ...AUDIO_INPUT_EXTENSIONS.map((ext) => `.${ext}`),
  ".mp4",
  ".mov",
  ".mkv",
  ".webm",
  ".avi",
  ".flv",
  ".3gp"
].join(",");

/**
 * Detect whether a selected file is audio-only.
 * Many non-mainstream audio formats (.ape, .wma, .amr, .wv, .tta, .ac3, .dts,
 * .caf, .mka, .opus) arrive from the OS with an empty MIME type or
 * application/octet-stream, so MIME alone is not reliable.
 */
export function isAudioFile(file) {
  if (!file) return false;
  if (file.type && file.type.startsWith("audio/")) return true;
  const match = file.name?.match(/\.([a-z0-9]+)$/i);
  if (!match) return false;
  return AUDIO_INPUT_EXTENSIONS.includes(match[1].toLowerCase());
}

export const DRM_PROTECTED_EXTENSIONS = [
  "ncm",
  "mflac",
  "mflac0",
  "mgg",
  "mgg0",
  "mgg1",
  "qmc0",
  "qmc3",
  "qmcflac",
  "qmcogg",
  "kgm",
  "kgma",
  "vpr",
  "kwm",
  "m4p",
  "xm",
  "x2m",
  "x3m",
  "tm0",
  "tm2",
  "tm3",
  "tm6"
];

/** Returns the matched DRM extension (lowercase) if the file is a known platform-encrypted format, else null. */
export function getDrmExtension(file) {
  if (!file?.name) return null;
  const match = file.name.match(/\.([a-z0-9]+)$/i);
  if (!match) return null;
  const ext = match[1].toLowerCase();
  return DRM_PROTECTED_EXTENSIONS.includes(ext) ? ext : null;
}

/* Helper: format bytes to human readable sizes */
export function formatBytes(bytes) {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
}

export function detectBinaryFormat(bytes) {
  if (!bytes || bytes.length < 4) return "unknown";
  const b = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  const ascii = (start, length) => String.fromCharCode(...b.slice(start, start + length));

  if (ascii(0, 3) === "GIF") return "gif";
  if (ascii(0, 4) === "fLaC") return "flac";
  if (ascii(0, 4) === "OggS") return "ogg";
  if (ascii(0, 4) === "FORM" && (ascii(8, 4) === "AIFF" || ascii(8, 4) === "AIFC")) return "aiff";
  if (ascii(0, 3) === "ID3") return "mp3";
  if (ascii(0, 4) === "RIFF" && ascii(8, 4) === "WAVE") return "wav";
  if (ascii(0, 4) === "RIFF" && ascii(8, 4) === "WEBP") return "webp";
  if (b[0] === 0x1a && b[1] === 0x45 && b[2] === 0xdf && b[3] === 0xa3) return "webm";
  if (b.length > 11 && ascii(4, 4) === "ftyp") return "mp4";
  if (b[0] === 0xff && (b[1] & 0xe0) === 0xe0) return "mp3";
  return "unknown";
}

export function isExpectedOutputFormat(bytes, expectedFormat) {
  const detected = detectBinaryFormat(bytes);
  if (detected === "unknown") return true;
  if (expectedFormat === "mov" && detected === "mp4") return true;
  if (expectedFormat === "mkv" && detected === "webm") return true;
  // M4A is an audio-only MP4 container, so the ISO-BMFF magic is the same.
  if (expectedFormat === "m4a" && detected === "mp4") return true;
  return detected === expectedFormat;
}

/* Helper: parse CLI args, preserving double quotes */
export function parseCommandString(cmdStr) {
  let clean = cmdStr.trim();
  if (clean.startsWith("ffmpeg ")) {
    clean = clean.substring(7);
  }
  const matches = clean.match(/(?:[^\s"']+|"[^\s"']+|"[^"]*"|'[^']*')+/g) || [];
  return matches.map(arg => {
    if ((arg.startsWith('"') && arg.endsWith('"')) || (arg.startsWith("'") && arg.endsWith("'"))) {
      return arg.slice(1, -1);
    }
    return arg;
  });
}
