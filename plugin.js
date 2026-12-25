const MULTIPART_CLASSIC = "grok-imagine-video";
const MULTIPART_15 = "grok-imagine-video-1.5";
const MULTIPART_MODELS = [MULTIPART_CLASSIC, MULTIPART_15];
const REFERENCE_IMAGE_FIELDS = ["reference_image_urls", "images", "image_urls"];
const H3_MODEL = "H3";
const WAN_MODEL = "wan3.0-official";
const MUSE_MODELS = ["muse-video-2.0", "muse-video-2.0-60s"];
const WAN_RATIOS = ["adaptive", "21:9", "16:9", "4:3", "1:1", "3:4", "9:16"];
const EXTENDED_CONFIG = {
  "doubao-seedance-2-0-260128": { maxDuration: 15, resolutions: ["480p", "720p", "1080p", "4k"] },
  "doubao-seedance-2-0-fast-260128": { maxDuration: 15, resolutions: ["480p", "720p"] },
  "doubao-seedance-2-0-mini-260615": { maxDuration: 15, resolutions: ["480p", "720p"] },
  "doubao-seedance-2-5-260628": { maxDuration: 30, resolutions: ["480p", "720p", "1080p", "4k"] },
};
const EXTENDED_MODELS = Object.keys(EXTENDED_CONFIG);
const EXTENDED_ASPECT_RATIOS = ["16:9", "9:16", "1:1", "21:9", "4:3", "3:4"];
const EXTENDED_RESOLUTION_PIXELS = {
  "480p": 854 * 480,
  "720p": 1280 * 720,
  "1080p": 1920 * 1080,
  "4k": 3840 * 2160,
};
const EXTENDED_SIZE_OPTIONS = {
  "480p": { resolution: "480p" },
  "854x480": { resolution: "480p", ratio: "16:9" },
  "480x854": { resolution: "480p", ratio: "9:16" },
  "720p": { resolution: "720p" },
  "1280x720": { resolution: "720p", ratio: "16:9" },
  "720x1280": { resolution: "720p", ratio: "9:16" },
  "1080p": { resolution: "1080p" },
  "1920x1080": { resolution: "1080p", ratio: "16:9" },
  "1080x1920": { resolution: "1080p", ratio: "9:16" },
  "4k": { resolution: "4k" },
  "3840x2160": { resolution: "4k", ratio: "16:9" },
  "2160x3840": { resolution: "4k", ratio: "9:16" },
};

const URL_INPUT_CONFIG = {
  "seedance-2.0": { minDuration: 4, maxDuration: 15, defaultDuration: 4, resolutions: ["480p", "720p", "1080p", "4k"], maxImages: 9, maxVideos: 3, maxAudios: 3 },
  "seedance-2.5": { minDuration: 4, maxDuration: 30, defaultDuration: 4, resolutions: ["480p", "720p", "1080p", "4k"], maxImages: 30, maxVideos: 10, maxAudios: 10 },
  "seedance-2.5-draft": { minDuration: 4, maxDuration: 30, defaultDuration: 4, defaultResolution: "480p", resolutions: ["480p"], maxImages: 30, maxVideos: 10, maxAudios: 10 },
  "seedance-2.5-flash": { minDuration: 4, maxDuration: 30, defaultDuration: 4, resolutions: ["480p", "720p"], maxImages: 10, maxVideos: 5, maxAudios: 5 },
  "seedance-2.0-fast-offical": { minDuration: 4, maxDuration: 15, defaultDuration: 4, resolutions: ["480p", "720p"], maxImages: 9, maxVideos: 3, maxAudios: 3 },
  "seedance-2.0-mini-offical": { minDuration: 4, maxDuration: 15, defaultDuration: 4, resolutions: ["480p", "720p"], maxImages: 9, maxVideos: 3, maxAudios: 3 },
  "seedance-2.0-offical": { minDuration: 4, maxDuration: 15, defaultDuration: 4, resolutions: ["480p", "720p", "1080p"], maxImages: 9, maxVideos: 3, maxAudios: 3 },
  H3: { minDuration: 4, maxDuration: 15, defaultDuration: 4, resolutions: ["720p"], maxImages: 9, maxVideos: 0, maxAudios: 3 },
  "wan3.0-official": { minDuration: 2, maxDuration: 30, defaultDuration: 5, resolutions: ["480p", "720p", "1080p"], maxImages: 10, maxVideos: 5, maxAudios: 5, allowAutoDuration: true },
  "muse-video-2.0": { minDuration: 4, maxDuration: 30, defaultDuration: 4, resolutions: ["720p"], maxImages: 20, maxVideos: 5, maxAudios: 5 },
  "muse-video-2.0-60s": { minDuration: 4, maxDuration: 60, defaultDuration: 4, resolutions: ["720p"], maxImages: 20, maxVideos: 5, maxAudios: 5 },
};
const URL_INPUT_MODELS = Object.keys(URL_INPUT_CONFIG);
const URL_INPUT_480_ONLY_MODELS = URL_INPUT_MODELS.filter(function (model) {
  const available = URL_INPUT_CONFIG[model].resolutions;
  return available.length === 1 && available[0] === "480p";
});
const URL_INPUT_720_ONLY_MODELS = URL_INPUT_MODELS.filter(function (model) { return model !== H3_MODEL && URL_INPUT_CONFIG[model].resolutions.length === 2; });
const URL_INPUT_1080_MODELS = URL_INPUT_MODELS.filter(function (model) { return model !== WAN_MODEL && URL_INPUT_CONFIG[model].resolutions.indexOf("1080p") >= 0; });
const URL_INPUT_RESOLUTIONS = URL_INPUT_CONFIG["seedance-2.5"].resolutions;
const URL_CONTENT_MODELS = ["seedance-2.0-fast-offical", "seedance-2.0-mini-offical", "seedance-2.0-offical"];
const URL_ASPECT_RATIOS = ["9:16", "16:9", "1:1", "3:4", "4:3"];
const URL_CONTENT_FIELDS = { model: true, content: true, duration: true, resolution: true, ratio: true, generate_audio: true, return_last_frame: true, seed: true, output_format: true };

const VIDEO_MODELS = MULTIPART_MODELS.concat(URL_INPUT_MODELS, EXTENDED_MODELS);
const MULTIPART_CLASSIC_RESOLUTIONS = ["480p", "720p"];
const MULTIPART_15_RESOLUTIONS = ["480p", "720p", "1080p"];
const MULTIPART_RESOLUTIONS = MULTIPART_15_RESOLUTIONS;
const ASPECT_RATIOS = ["1:1", "16:9", "9:16", "4:3", "3:4", "3:2", "2:3"];
const SIZE_TO_ASPECT_RATIO = {
  "1024x1024": "1:1",
  "1280x720": "16:9",
  "1920x1080": "16:9",
  "720x1280": "9:16",
  "1080x1920": "9:16",
  "1024x768": "4:3",
  "768x1024": "3:4",
  "1536x1024": "3:2",
  "1024x1536": "2:3",
};

const SUPPORTED_FIELDS = {
  model: true,
  prompt: true,
  duration: true,
  seconds: true,
  size: true,
  resolution: true,
  aspect_ratio: true,
  aspectRatio: true,
  ratio: true,
  input_reference: true,
  image: true,
  image_url: true,
  reference_image_urls: true,
  images: true,
  image_urls: true,
  reference_video_urls: true,
  reference_audio_urls: true,
  first_frame_image_url: true,
  last_frame_image_url: true,
  negative_prompt: true,
  generate_audio: true,
  return_last_frame: true,
  output_format: true,
  seed: true,
  n: true,
  bypass_face_check: true,
  grid_strength: true,
  strength: true,
  auto_face_mask: true,
  prompt_extend: true,
  watermark: true,
};
const MUSE_OPTIONS = ["previous_video", "mute_voice"];

const EXTENDED_SUPPORTED_FIELDS = {
  model: true,
  prompt: true,
  duration: true,
  seconds: true,
  size: true,
  resolution: true,
  aspect_ratio: true,
  aspectRatio: true,
  ratio: true,
  input_reference: true,
  image: true,
  image_url: true,
  reference_image_urls: true,
  images: true,
  image_urls: true,
  reference_video_urls: true,
  reference_audio_urls: true,
  first_frame_image_url: true,
  last_frame_image_url: true,
  generate_audio: true,
  watermark: true,
  seed: true,
};
const EXTENDED_NATIVE_FIELDS = {
  model: true,
  content: true,
  duration: true,
  resolution: true,
  ratio: true,
  generate_audio: true,
  watermark: true,
  seed: true,
};

const DURATION_FIELD = {
  type: "number",
  unit: "second",
  description: { en: "Video generation unit price", zh: "视频生成单价" },
};

const IMAGE_COUNT_FIELD = {
  type: "number",
  unit: "count",
  unitLabel: { en: "image", zh: "张" },
  description: { en: "Input image unit price", zh: "输入图片单价" },
};

const AUDIO_COUNT_FIELD = {
  type: "number",
  unit: "count",
  unitLabel: { en: "audio", zh: "条" },
  description: { en: "Input audio unit price", zh: "输入音频单价" },
};

const INPUT_VIDEO_DURATION_FIELD = {
  type: "number",
  unit: "second",
  description: { en: "Reference video duration unit price", zh: "参考视频时长单价" },
};

const HAS_VIDEO_FIELD = {
  enum: ["true", "false"],
  enumLabels: {
    true: { en: "With reference video", zh: "含参考视频" },
    false: { en: "Without reference video", zh: "不含参考视频" },
  },
  description: { en: "Whether a reference video is supplied", zh: "是否包含参考视频" },
};

const EXTENDED_VIDEO_INPUT_FIELD = {
  enum: ["none", "video"],
  enumLabels: {
    none: { en: "No reference video", zh: "无参考视频" },
    video: { en: "With reference video", zh: "含参考视频" },
  },
  description: { en: "Reference video input", zh: "参考视频输入" },
};

const RESOLUTION_LABELS = {
  "480p": { en: "480p", zh: "480p" },
  "720p": { en: "720p", zh: "720p" },
  "1080p": { en: "1080p", zh: "1080p" },
  "4k": { en: "4K", zh: "4K" },
};

function extendedUsageSchema(resolutions) {
  const schema = {
    tokens: {
      type: "number",
      unit: "token",
      description: { en: "Video generation token unit price", zh: "视频生成 Token 单价" },
    },
    duration: DURATION_FIELD,
    resolution: {
      enum: resolutions.slice(),
      enumLabels: {},
      description: { en: "Output video resolution", zh: "输出视频分辨率" },
    },
    video_input: EXTENDED_VIDEO_INPUT_FIELD,
  };
  for (const resolution of resolutions) schema.resolution.enumLabels[resolution] = RESOLUTION_LABELS[resolution];
  return schema;
}

function extendedUsageExamples(resolutions) {
  const duration = 6;
  const first = resolutions[0];
  const last = resolutions[resolutions.length - 1];
  return [
    {
      label: first + " · 6s · no reference video",
      facts: { tokens: estimateExtendedTokens(duration, first), duration: duration, resolution: first, video_input: "none" },
    },
    {
      label: last + " · 6s · reference video",
      facts: { tokens: estimateExtendedTokens(duration, last), duration: duration, resolution: last, video_input: "video" },
    },
  ];
}

const EXTENDED_USAGE_PROFILES = EXTENDED_MODELS.map(function (model) {
  const resolutions = EXTENDED_CONFIG[model].resolutions;
  return {
    models: [model],
    schema: extendedUsageSchema(resolutions),
    examples: extendedUsageExamples(resolutions),
  };
});

function usageSchema(resolutions, includeVideo, includeInputVideo) {
  const schema = {
    duration: DURATION_FIELD,
    resolution: {
      enum: resolutions.slice(),
      enumLabels: {},
      description: { en: "Output video resolution", zh: "输出视频分辨率" },
    },
    image_count: IMAGE_COUNT_FIELD,
  };
  for (const resolution of resolutions) schema.resolution.enumLabels[resolution] = RESOLUTION_LABELS[resolution];
  if (includeVideo) schema.has_video = HAS_VIDEO_FIELD;
  if (includeInputVideo) schema.input_video_duration = INPUT_VIDEO_DURATION_FIELD;
  return schema;
}

export const meta = {
  apiVersion: 1,
  key: "coder-video-gateway",
  name: "Coder Video Gateway",
  icon: "text:CV",
  description: {
    en: "Video generation through a standard OpenAI-compatible interface",
    zh: "通过标准 OpenAI 兼容接口提供视频生成服务",
  },
  version: "1.3.2",
  author: { name: "QLHazyCoder" },
  website: "https://coderapi.vip",
  baseUrl: "https://coderapi.vip",
  models: VIDEO_MODELS,
  fetchMode: "per_task",
  protocols: ["openai_video"],
  usageProfiles: [
    {
      models: [MULTIPART_CLASSIC],
      schema: usageSchema(MULTIPART_CLASSIC_RESOLUTIONS, false),
      examples: [
        { label: "480p 5s", facts: { duration: 5, resolution: "480p", image_count: 0 } },
        { label: "720p 10s · image", facts: { duration: 10, resolution: "720p", image_count: 1 } },
      ],
    },
    {
      models: [MULTIPART_15],
      schema: usageSchema(MULTIPART_15_RESOLUTIONS, false),
      examples: [
        { label: "480p 5s", facts: { duration: 5, resolution: "480p", image_count: 0 } },
        { label: "1080p 10s · image", facts: { duration: 10, resolution: "1080p", image_count: 1 } },
        { label: "720p 5s · two references", facts: { duration: 5, resolution: "720p", image_count: 2 } },
      ],
    },
    {
      models: URL_INPUT_480_ONLY_MODELS,
      schema: usageSchema(["480p"], true),
      examples: [
        { label: "480p 6s", facts: { duration: 6, resolution: "480p", image_count: 0, has_video: "false" } },
        { label: "480p 8s · reference video", facts: { duration: 8, resolution: "480p", image_count: 0, has_video: "true" } },
      ],
    },
    {
      models: URL_INPUT_720_ONLY_MODELS,
      schema: usageSchema(["480p", "720p"], true),
      examples: [
        { label: "720p 5s", facts: { duration: 5, resolution: "720p", image_count: 0, has_video: "false" } },
        { label: "720p 8s · reference video", facts: { duration: 8, resolution: "720p", image_count: 0, has_video: "true" } },
      ],
    },
    {
      models: URL_INPUT_1080_MODELS,
      schema: usageSchema(URL_INPUT_RESOLUTIONS, true),
      examples: [
        { label: "720p 5s", facts: { duration: 5, resolution: "720p", image_count: 0, has_video: "false" } },
        { label: "1080p 8s · reference video", facts: { duration: 8, resolution: "1080p", image_count: 0, has_video: "true" } },
      ],
    },
    {
      models: [H3_MODEL],
      schema: Object.assign(usageSchema(["720p"], false), { audio_count: AUDIO_COUNT_FIELD }),
      examples: [
        { label: "720p 4s", facts: { duration: 4, resolution: "720p", image_count: 0, audio_count: 0 } },
        { label: "720p 15s · 9 images · 3 audio", facts: { duration: 15, resolution: "720p", image_count: 9, audio_count: 3 } },
      ],
    },
    {
      models: [WAN_MODEL],
      schema: usageSchema(["480p", "720p", "1080p"], false, true),
      examples: [
        { label: "720p 5s", facts: { duration: 5, resolution: "720p", image_count: 0, input_video_duration: 0 } },
        { label: "1080p 10s · reference video", facts: { duration: 10, resolution: "1080p", image_count: 0, input_video_duration: 8 } },
      ],
    },
    { models: MUSE_MODELS, schema: { duration: DURATION_FIELD } },
    ...EXTENDED_USAGE_PROFILES,
  ],
};

function trimmed(value) {
  return String(value === undefined || value === null ? "" : value).trim();
}

function hasOwn(object, key) {
  return Object.prototype.hasOwnProperty.call(object || {}, key);
}

function isObject(value) {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function assertObject(value, message) {
  if (!isObject(value)) throw new Error(message);
  return value;
}

function hasValue(value) {
  return value !== undefined && value !== null && (typeof value !== "string" || trimmed(value) !== "");
}

function assertSupportedFields(request, model) {
  for (const field of Object.keys(request)) {
    if (!hasOwn(SUPPORTED_FIELDS, field) && !(MUSE_MODELS.includes(model) && MUSE_OPTIONS.includes(field))) {
      throw new Error("unsupported field: " + field);
    }
  }
}

function supportsMultipartInput(model) {
  return MULTIPART_MODELS.indexOf(model) >= 0;
}

function isUrlInputModel(model) {
  return URL_INPUT_MODELS.indexOf(model) >= 0;
}

function isExtended(model) {
  return Object.prototype.hasOwnProperty.call(EXTENDED_CONFIG, model);
}

function clientModelFor(ctx, request) {
  const selected = trimmed(ctx && ctx.model);
  const supplied = trimmed(request && request.model);
  if (selected && supplied && selected !== supplied) throw new Error("request model does not match the selected model");
  const model = selected || supplied;
  if (!model) throw new Error("model is required");
  const upstream = trimmed(ctx && ctx.upstreamModel) || model;
  if (VIDEO_MODELS.indexOf(upstream) < 0) throw new Error("unsupported video model: " + model);
  return model;
}

function upstreamModelFor(ctx, clientModel) {
  const model = trimmed(ctx && ctx.upstreamModel) || clientModel;
  if (VIDEO_MODELS.indexOf(model) < 0) throw new Error("unsupported upstream video model: " + model);
  return model;
}

function integerValue(value, field, min, max) {
  if (typeof value !== "number" && typeof value !== "string") {
    throw new Error(field + " must be an integer");
  }
  if (typeof value === "string" && !/^\s*[+-]?\d+\s*$/.test(value)) {
    throw new Error(field + " must be an integer");
  }
  const number = Number(value);
  if (!Number.isSafeInteger(number) || number < min || (max !== undefined && number > max)) {
    const range = max === undefined ? "at least " + min : "between " + min + " and " + max;
    throw new Error(field + " must be an integer " + range);
  }
  return number;
}

function durationFor(request, model) {
  const values = [];
  const config = URL_INPUT_CONFIG[model];
  const minimum = config ? config.minDuration : isExtended(model) ? 4 : 1;
  const maximum = config ? config.maxDuration : isExtended(model) ? EXTENDED_CONFIG[model].maxDuration : 15;
  const normalizeDuration = function (value, field) {
    if (config && config.allowAutoDuration && (value === -1 || (typeof value === "string" && trimmed(value) === "-1"))) return -1;
    return integerValue(value, field, minimum, maximum);
  };
  if (hasValue(request.seconds)) values.push(normalizeDuration(request.seconds, "seconds"));
  if (hasValue(request.duration)) values.push(normalizeDuration(request.duration, "duration"));
  if (values.length > 1 && values[0] !== values[1]) throw new Error("seconds and duration must match when both are provided");
  if (!values.length) {
    if (config) return config.defaultDuration;
    throw new Error("seconds or duration is required for video generation");
  }
  return values[0];
}

function normalizeResolution(value, model) {
  const raw = trimmed(value).toLowerCase();
  const resolution = raw === "480" ? "480p" : raw === "720" ? "720p" : raw === "1080" ? "1080p" : (raw === "2160" || raw === "2160p") ? "4k" : raw;
  const allowed = isExtended(model) ? EXTENDED_CONFIG[model].resolutions : model === H3_MODEL ? ["720p"] : supportsMultipartInput(model)
    ? model === MULTIPART_CLASSIC
      ? ["480p", "720p"]
      : MULTIPART_RESOLUTIONS
    : URL_INPUT_CONFIG[model].resolutions;
  if (allowed.indexOf(resolution) < 0) throw new Error("resolution is not supported by " + model + "; use " + allowed.join(", "));
  return resolution;
}

function resolutionFor(request, model) {
  const rawSize = trimmed(request.size).toLowerCase().replace(/\s/g, "");
  const pixelSize = supportsMultipartInput(model) && hasOwn(SIZE_TO_ASPECT_RATIO, rawSize) ? /^(\d+)x(\d+)$/.exec(rawSize) : null;
  const shorterSide = pixelSize ? Math.min(Number(pixelSize[1]), Number(pixelSize[2])) : 0;
  let sizeResolution = "";
  if (pixelSize && shorterSide >= 1080) sizeResolution = "1080p";
  else if (pixelSize && shorterSide >= 720) sizeResolution = "720p";
  else if (pixelSize) sizeResolution = "480p";
  const suppliedResolution = hasValue(request.resolution) ? normalizeResolution(request.resolution, model) : "";
  if (sizeResolution && suppliedResolution && sizeResolution !== suppliedResolution) {
    throw new Error("size and resolution must describe the same output resolution");
  }
  if (suppliedResolution) return suppliedResolution;
  if (sizeResolution) return normalizeResolution(sizeResolution, model);
  return supportsMultipartInput(model) ? "480p" : (URL_INPUT_CONFIG[model] && URL_INPUT_CONFIG[model].defaultResolution) || "720p";
}

function stringValue(value, field) {
  if (typeof value !== "string" || !trimmed(value)) throw new Error(field + " must be a non-empty string");
  return trimmed(value);
}

function publicURL(value, field) {
  const url = stringValue(value, field);
  if (!/^https?:\/\/[^\s]+$/i.test(url)) throw new Error(field + " must be a public HTTP(S) URL");
  return url;
}

function publicURLArray(value, field) {
  if (!Array.isArray(value)) throw new Error(field + " must be an array of public HTTP(S) URLs");
  return value.map(function (item, index) {
    return publicURL(item, field + "[" + index + "]");
  });
}

function aliasValue(request, names, label, normalize) {
  let selected;
  let selectedName = "";
  for (const name of names) {
    if (!hasOwn(request, name) || !hasValue(request[name])) continue;
    const value = normalize(request[name], name);
    if (selected !== undefined && JSON.stringify(selected) !== JSON.stringify(value)) {
      throw new Error(names.join(", ") + " must describe the same " + label);
    }
    selected = value;
    selectedName = name;
  }
  return selectedName ? selected : undefined;
}

function booleanValue(value, field) {
  if (typeof value === "boolean") return value;
  const normalized = trimmed(value).toLowerCase();
  if (normalized === "true") return true;
  if (normalized === "false") return false;
  throw new Error(field + " must be true or false");
}

function optionalString(request, field) {
  if (!hasOwn(request, field) || !hasValue(request[field])) return undefined;
  return stringValue(request[field], field);
}

function copyFilePlaceholder(value, expectedRef) {
  const placeholder = assertObject(value, "image file reference is invalid");
  const allowed = { __fileRef: true, encoding: true, mimeType: true, maxBytes: true };
  for (const key of Object.keys(placeholder)) {
    if (!allowed[key]) throw new Error("image file reference is invalid");
  }
  const ref = trimmed(placeholder.__fileRef);
  const encoding = trimmed(placeholder.encoding);
  if (!ref || (encoding !== "base64" && encoding !== "dataUrl")) throw new Error("image file reference is invalid");
  if (expectedRef && ref !== expectedRef) throw new Error("image file reference does not match the uploaded image");
  const copied = { __fileRef: ref, encoding: encoding };
  if (hasValue(placeholder.mimeType)) copied.mimeType = trimmed(placeholder.mimeType);
  if (placeholder.maxBytes !== undefined) copied.maxBytes = placeholder.maxBytes;
  return copied;
}

function imageValue(value, field, model, allowFilePlaceholder, expectedFileRef) {
  if (typeof value === "string") {
    const raw = trimmed(value);
    if (!raw) throw new Error(field + " must not be empty");
    if (isUrlInputModel(model)) return { kind: "public", value: publicURL(raw, field) };
    return { kind: "image", value: { url: raw } };
  }
  const object = assertObject(value, field + " must be a URL, data URL, or image object");
  const keys = Object.keys(object);
  if (keys.length !== 1 || (!hasOwn(object, "url") && !hasOwn(object, "file_id"))) {
    throw new Error(field + " must contain exactly one of url or file_id");
  }
  if (hasOwn(object, "file_id")) {
    const fileID = stringValue(object.file_id, field + ".file_id");
    if (isUrlInputModel(model)) throw new Error(field + ".file_id is not supported; use a public image URL");
    return { kind: "image", value: { file_id: fileID } };
  }
  if (isObject(object.url)) {
    if (!allowFilePlaceholder || isUrlInputModel(model)) throw new Error(field + ".url must be a public HTTP(S) URL for this model");
    return { kind: "image", value: { url: copyFilePlaceholder(object.url, expectedFileRef) } };
  }
  const url = stringValue(object.url, field + ".url");
  if (isUrlInputModel(model)) return { kind: "public", value: publicURL(url, field + ".url") };
  return { kind: "image", value: { url: url } };
}

function imageFromRequest(request, model, uploadedFile) {
  const candidates = [];
  for (const field of ["image", "input_reference", "image_url"]) {
    if (hasOwn(request, field) && hasValue(request[field])) candidates.push(imageValue(request[field], field, model, !!uploadedFile, uploadedFile && uploadedFile.ref));
  }
  if (uploadedFile) {
    if (isUrlInputModel(model)) {
      throw new Error("this model requires a public HTTP(S) image URL; upload the image to an image host first");
    }
    const existing = candidates[0];
    const existingRef = existing && isObject(existing.value) && isObject(existing.value.url) ? trimmed(existing.value.url.__fileRef) : "";
    if (!existing) {
      candidates.push({ kind: "image", value: { url: { __fileRef: uploadedFile.ref, encoding: "dataUrl" } } });
    } else if (existingRef !== trimmed(uploadedFile.ref)) {
      throw new Error("provide at most one image or input_reference");
    }
  }
  if (candidates.length > 1 && candidates.some(function (value) { return JSON.stringify(value) !== JSON.stringify(candidates[0]); })) {
    throw new Error("image, input_reference, and image_url must describe the same input reference");
  }
  return candidates.length ? candidates[0] : null;
}

function normalizeAspectRatio(request, hasImage) {
  const values = [];
  for (const field of ["aspect_ratio", "aspectRatio", "ratio"]) {
    if (!hasValue(request[field])) continue;
    const value = stringValue(request[field], field);
    if (ASPECT_RATIOS.indexOf(value) < 0) throw new Error("aspect_ratio must be one of " + ASPECT_RATIOS.join(", "));
    values.push(value);
  }
  if (hasValue(request.size)) {
    const size = trimmed(request.size).toLowerCase().replace(/\s/g, "");
    const mapped = SIZE_TO_ASPECT_RATIO[size];
    if (!mapped) throw new Error("size is not supported; use aspect_ratio instead");
    values.push(mapped);
  }
  if (values.length > 1 && values.some(function (value) { return value !== values[0]; })) {
    throw new Error("aspect_ratio, aspectRatio, and ratio must describe the same aspect ratio");
  }
  if (values.length) return values[0];
  return hasImage ? "" : "16:9";
}

function imageCount(request) {
  if (Array.isArray(request.content)) {
    return request.content.filter(function (item) { return item.type === "image_url"; }).length;
  }
  let count = 0;
  if (request.image || request.input_reference) count += 1;
  if (Array.isArray(request.reference_image_urls)) count += request.reference_image_urls.length;
  if (request.first_frame_image_url) count += 1;
  if (request.last_frame_image_url) count += 1;
  return count;
}

function audioCount(request) {
  if (Array.isArray(request.content)) {
    return request.content.filter(function (item) { return item.type === "audio_url"; }).length;
  }
  return Array.isArray(request.reference_audio_urls) ? request.reference_audio_urls.length : 0;
}

function estimateExtendedTokens(duration, resolution) {
  const pixels = EXTENDED_RESOLUTION_PIXELS[resolution];
  if (!pixels) throw new Error("unsupported output resolution for token estimate: " + resolution);
  return Math.ceil((duration * pixels * 24) / 1024);
}

function hasReferenceVideo(request) {
  if (Array.isArray(request.content)) {
    return request.content.some(function (item) { return item.type === "video_url" && item.role === "reference_video"; });
  }
  return Array.isArray(request.reference_video_urls) && request.reference_video_urls.length > 0;
}

function actionFor(request, model = request.model) {
  if (request.previous_video) return "video_to_video";
  if (model === MULTIPART_15 && request.reference_image_urls && request.reference_image_urls.length) return "reference_to_video";
  if (MUSE_MODELS.includes(model) && audioCount(request) > 0) return "reference_to_video";
  if (hasReferenceVideo(request)) return "reference_to_video";
  if (imageCount(request) > 0) return "image_to_video";
  return "text_to_video";
}

function normalizeMultipartVideoRequest(request, model, uploadedFile) {
  for (const field of [
    "reference_video_urls",
    "reference_audio_urls",
    "first_frame_image_url",
    "last_frame_image_url",
    "negative_prompt",
    "return_last_frame",
    "output_format",
    "bypass_face_check",
    "seed",
    "n",
    "grid_strength",
    "strength",
    "auto_face_mask",
  ]) {
    if (hasOwn(request, field) && hasValue(request[field])) throw new Error(field + " is not supported by " + model);
  }
  const references = aliasValue(request, REFERENCE_IMAGE_FIELDS, "reference images", function (value, field) {
    if (model !== MULTIPART_15) throw new Error(field + " is not supported by " + model);
    if (Array.isArray(value) && value.length > 14) throw new Error(model + " accepts at most 14 reference images");
    return publicURLArray(value, field);
  });
  const image = imageFromRequest(request, model, uploadedFile);
  const prompt = hasValue(request.prompt) ? stringValue(request.prompt, "prompt") : "";
  if (!prompt && !image) throw new Error("prompt is required when no image is provided");
  const normalized = {
    model: model,
    duration: durationFor(request, model),
    resolution: resolutionFor(request, model),
  };
  if (references && references.length) {
    if (normalized.resolution === "1080p") throw new Error("Reference images require 480p or 720p");
    normalized.reference_image_urls = references;
  }
  if (prompt) normalized.prompt = prompt;
  const aspectRatio = normalizeAspectRatio(request, !!image);
  if (aspectRatio) normalized.aspect_ratio = aspectRatio;
  if (image) normalized.image = image.value;
  if (hasOwn(request, "generate_audio")) {
    if (model === MULTIPART_15) throw new Error("generate_audio is not supported by " + model);
    normalized.generate_audio = booleanValue(request.generate_audio, "generate_audio");
  }
  return normalized;
}

function normalizeUrlInputRequest(request, model, uploadedFile) {
  const muse = MUSE_MODELS.includes(model);
  if (muse) {
    for (const field of ["return_last_frame", "bypass_face_check", "auto_face_mask", "grid_strength", "strength"]) {
      if (hasOwn(request, field)) throw new Error(field + " is not supported by " + model);
    }
  }
  if (model === H3_MODEL) {
    for (const field of ["reference_video_urls", "first_frame_image_url", "last_frame_image_url", "size"]) {
      if (hasOwn(request, field) && hasValue(request[field])) throw new Error(field + " is not supported by H3");
    }
  }
  const image = imageFromRequest(request, model, uploadedFile);
  const normalized = {
    model: model,
    prompt: stringValue(request.prompt, "prompt"),
    duration: durationFor(request, model),
    resolution: resolutionFor(request, model),
  };
  const ratioFields = muse ? ["aspect_ratio", "aspectRatio", "ratio", "size"] : ["aspect_ratio", "aspectRatio", "ratio"];
  const aspectRatio = aliasValue(request, ratioFields, "aspect ratio", function (value, field) {
    return stringValue(value, field);
  });
  if (aspectRatio !== undefined) {
    const allowedRatios = muse ? EXTENDED_ASPECT_RATIOS : model === WAN_MODEL ? WAN_RATIOS : URL_ASPECT_RATIOS;
    if (allowedRatios.indexOf(aspectRatio) < 0) {
      throw new Error("aspect_ratio must be one of " + allowedRatios.join(", ") + " for " + model);
    }
    normalized.aspect_ratio = aspectRatio;
  }
  if (image) normalized.input_reference = image.value;
  const referenceImages = aliasValue(request, REFERENCE_IMAGE_FIELDS, "reference images", function (value, field) {
    return publicURLArray(value, field);
  });
  if (referenceImages !== undefined && referenceImages.length > 0) normalized.reference_image_urls = referenceImages;
  for (const field of ["reference_video_urls", "reference_audio_urls"]) {
    if (hasOwn(request, field) && hasValue(request[field])) normalized[field] = publicURLArray(request[field], field);
  }
  for (const field of ["size", "negative_prompt", "first_frame_image_url", "last_frame_image_url"]) {
    if (muse && field === "size") continue;
    const value = optionalString(request, field);
    if (value !== undefined) normalized[field] = field.endsWith("_url") ? publicURL(value, field) : value;
  }
  for (const field of ["generate_audio", "return_last_frame", "bypass_face_check", "auto_face_mask"]) {
    if (hasOwn(request, field)) normalized[field] = booleanValue(request[field], field);
  }
  if (muse) {
    if (normalized.generate_audio === false) throw new Error(model + " always generates audio");
    if (hasOwn(request, "previous_video")) normalized.previous_video = publicURL(request.previous_video, "previous_video");
    if (hasOwn(request, "mute_voice")) normalized.mute_voice = booleanValue(request.mute_voice, "mute_voice");
  }
  if (hasOwn(request, "prompt_extend")) {
    if (model !== WAN_MODEL) throw new Error("prompt_extend is supported only by " + WAN_MODEL);
    normalized.prompt_extend = booleanValue(request.prompt_extend, "prompt_extend");
  }
  if (hasOwn(request, "watermark")) {
    if (model !== WAN_MODEL) throw new Error("watermark is supported only by " + WAN_MODEL);
    normalized.watermark = booleanValue(request.watermark, "watermark");
  }
  if (hasOwn(request, "seed")) normalized.seed = integerValue(request.seed, "seed", 0);
  if (hasOwn(request, "output_format")) {
    if (stringValue(request.output_format, "output_format").toLowerCase() !== "mp4") throw new Error("output_format must be mp4");
  }
  if (hasOwn(request, "n")) normalized.n = integerValue(request.n, "n", 1, model === H3_MODEL || muse ? 1 : 16);
  if (hasOwn(request, "grid_strength")) {
    if (typeof request.grid_strength !== "number" && typeof request.grid_strength !== "string") {
      throw new Error("grid_strength must be between 0 and 1");
    }
    const strength = Number(request.grid_strength);
    if (!Number.isFinite(strength) || strength < 0 || strength > 1) throw new Error("grid_strength must be between 0 and 1");
    normalized.grid_strength = strength;
  }
  if (hasOwn(request, "strength")) normalized.strength = integerValue(request.strength, "strength", 1, 10);
  const config = URL_INPUT_CONFIG[model];
  if (imageCount(normalized) > config.maxImages) throw new Error(model + " accepts at most " + config.maxImages + " input images");
  if ((normalized.reference_video_urls || []).length > config.maxVideos) throw new Error(model + " accepts at most " + config.maxVideos + " reference videos");
  if (audioCount(normalized) > config.maxAudios) throw new Error(model + " accepts at most " + config.maxAudios + " reference audio URLs");
  if (muse && normalized.last_frame_image_url && !normalized.first_frame_image_url) {
    throw new Error("last_frame_image_url requires first_frame_image_url");
  }
  if (URL_CONTENT_MODELS.indexOf(model) >= 0) {
    const hasFrames = !!(normalized.first_frame_image_url || normalized.last_frame_image_url);
    if (normalized.last_frame_image_url && !normalized.first_frame_image_url) throw new Error("last_frame_image_url requires first_frame_image_url");
    if (hasFrames && (normalized.input_reference || (normalized.reference_image_urls || []).length || hasReferenceVideo(normalized) || audioCount(normalized))) {
      throw new Error("first/last-frame input cannot be mixed with reference images, videos, or audio");
    }
    if (audioCount(normalized) > 0 && !hasReferenceVideo(normalized) && !imageCount(normalized)) {
      throw new Error("this model does not accept audio-only input; include a reference image or video");
    }
  }
  return normalized;
}

function normalizeOfficialContent(value) {
  if (!Array.isArray(value) || value.length === 0) throw new Error("content must be a non-empty array");
  const textParts = [];
  const images = [];
  const videos = [];
  const audios = [];
  for (let index = 0; index < value.length; index += 1) {
    const item = assertObject(value[index], "content[" + index + "] must be an object");
    const field = "content[" + index + "]";
    const type = stringValue(item.type, field + ".type");
    if (type === "text") {
      assertExactKeys(item, { type: true, text: true }, field);
      textParts.push(stringValue(item.text, field + ".text"));
      continue;
    }
    const roleOptions = { image_url: ["reference_image", "first_frame", "last_frame"], video_url: ["reference_video"], audio_url: ["reference_audio"] };
    const roles = hasOwn(roleOptions, type) ? roleOptions[type] : null;
    if (!roles) throw new Error("unsupported content type: " + type);
    const allowed = { type: true, role: true };
    allowed[type] = true;
    assertExactKeys(item, allowed, field);
    const address = assertObject(item[type], field + "." + type + " must be an object");
    assertExactKeys(address, { url: true }, field + "." + type);
    const url = publicURL(address.url, field + "." + type + ".url");
    const role = hasOwn(item, "role") ? stringValue(item.role, field + ".role") : "";
    if (role && roles.indexOf(role) < 0) throw new Error(field + ".role must be one of " + roles.join(", "));
    if (type === "image_url") images.push({ url: url, role: role });
    else (type === "video_url" ? videos : audios).push(url);
  }
  const hasFrameRole = images.some(function (image) { return image.role === "first_frame" || image.role === "last_frame"; });
  for (const image of images) {
    if (image.role) continue;
    if (images.length === 1) image.role = "first_frame";
    else {
      if (hasFrameRole) throw new Error("content[].role must be provided for every image when using first/last-frame input");
      image.role = "reference_image";
    }
  }
  const result = {};
  if (textParts.length) result.prompt = textParts.join("\n").trim();
  const first = images.filter(function (image) { return image.role === "first_frame"; });
  const last = images.filter(function (image) { return image.role === "last_frame"; });
  const references = images.filter(function (image) { return image.role === "reference_image"; });
  if (first.length > 1 || last.length > 1) throw new Error("content accepts at most one first_frame and one last_frame image");
  if (first.length || last.length) {
    if (last.length && !first.length) throw new Error("last_frame requires a first_frame image");
    if (references.length || videos.length || audios.length) throw new Error("first/last-frame input cannot be mixed with reference images, videos, or audio");
    if (first.length) result.first_frame_image_url = first[0].url;
    if (last.length) result.last_frame_image_url = last[0].url;
  } else {
    if (references.length) result.reference_image_urls = references.map(function (image) { return image.url; });
    if (videos.length) result.reference_video_urls = videos;
    if (audios.length) result.reference_audio_urls = audios;
    if (audios.length && !references.length && !videos.length) throw new Error("this model does not accept audio-only content; include a reference image or video");
  }
  return result;
}

function validatedMediaURL(value, field) {
  const url = stringValue(value, field);
  if (/^https:\/\/[^\s]+$/i.test(url)) return url;
  throw new Error(field + " must be a public HTTPS URL");
}

function validatedImageValue(value, field) {
  if (typeof value === "string") return validatedMediaURL(value, field);
  const object = assertObject(value, field + " must be a public HTTPS URL");
  const keys = Object.keys(object);
  if (keys.length !== 1 || !hasOwn(object, "url") || typeof object.url !== "string") {
    throw new Error(field + " must be a public HTTPS URL");
  }
  return validatedMediaURL(object.url, field + ".url");
}

function validatedMediaURLArray(value, field) {
  if (!Array.isArray(value)) throw new Error(field + " must be an array of public HTTPS URLs");
  return value.map(function (item, index) {
    return validatedMediaURL(item, field + "[" + index + "]");
  });
}

function assertExactKeys(value, allowed, field) {
  for (const key of Object.keys(value)) {
    if (!hasOwn(allowed, key)) throw new Error(field + " contains unsupported field: " + key);
  }
}

function normalizeExtendedContent(value) {
  if (!Array.isArray(value) || value.length === 0) throw new Error("content must be a non-empty array");
  const content = value.map(function (item, index) {
    const field = "content[" + index + "]";
    assertObject(item, field + " must be an object");
    const type = stringValue(item.type, field + ".type");
    if (type === "text") {
      assertExactKeys(item, { type: true, text: true }, field);
      return { type: "text", text: stringValue(item.text, field + ".text") };
    }

    const mediaTypes = {
      image_url: { field: "image_url", roles: ["reference_image", "first_frame", "last_frame"] },
      video_url: { field: "video_url", roles: ["reference_video"] },
      audio_url: { field: "audio_url", roles: ["reference_audio"] },
    };
    const media = hasOwn(mediaTypes, type) ? mediaTypes[type] : null;
    if (!media) throw new Error(field + ".type must be text, image_url, video_url, or audio_url");
    const allowed = { type: true, role: true };
    allowed[media.field] = true;
    assertExactKeys(item, allowed, field);
    if (media.roles.indexOf(item.role) < 0) {
      throw new Error(field + ".role must be one of " + media.roles.join(", "));
    }
    const address = assertObject(item[media.field], field + "." + media.field + " must be an object");
    assertExactKeys(address, { url: true }, field + "." + media.field);
    const normalized = { type: type, role: item.role };
    normalized[media.field] = { url: validatedMediaURL(address.url, field + "." + media.field + ".url") };
    return normalized;
  });

  if (!content.some(function (item) { return item.type === "text"; })) {
    throw new Error("content must include at least one non-empty text item");
  }
  const images = content.filter(function (item) { return item.type === "image_url"; });
  const firstFrames = images.filter(function (item) { return item.role === "first_frame"; });
  const lastFrames = images.filter(function (item) { return item.role === "last_frame"; });
  const referenceImages = images.filter(function (item) { return item.role === "reference_image"; });
  const hasFrames = firstFrames.length > 0 || lastFrames.length > 0;
  const hasVideo = content.some(function (item) { return item.role === "reference_video"; });
  if (firstFrames.length > 1 || lastFrames.length > 1 || (hasFrames && images.length > 2)) {
    throw new Error("first/last-frame mode accepts at most two images, with one image per frame role");
  }
  if (hasFrames && referenceImages.length > 0) {
    throw new Error("first/last-frame mode cannot be combined with other reference images");
  }
  if (hasFrames && hasVideo) throw new Error("first/last-frame mode cannot be combined with reference video");
  return content;
}

function normalizeExtendedNativeRequest(request, model, uploadedFile) {
  for (const field of Object.keys(request)) {
    if (!hasOwn(EXTENDED_NATIVE_FIELDS, field)) throw new Error("unsupported field: " + field);
  }
  if (uploadedFile) throw new Error("this model requires public HTTPS reference URLs; local uploads are not supported");
  if (!hasValue(request.model)) throw new Error("model is required");

  const config = EXTENDED_CONFIG[model];
  let duration;
  if (hasOwn(request, "duration")) {
    if (typeof request.duration !== "number") throw new Error("duration must be an integer");
    duration = integerValue(request.duration, "duration", 4, config.maxDuration);
  }
  const resolution = normalizeResolution(stringValue(request.resolution, "resolution"), model);

  let ratio = "16:9";
  if (hasOwn(request, "ratio")) {
    ratio = stringValue(request.ratio, "ratio");
    if (EXTENDED_ASPECT_RATIOS.indexOf(ratio) < 0) {
      throw new Error("ratio must be one of " + EXTENDED_ASPECT_RATIOS.join(", "));
    }
  }
  const normalized = {
    model: model,
    content: normalizeExtendedContent(request.content),
    resolution: resolution,
    ratio: ratio,
  };
  if (duration !== undefined) normalized.duration = duration;
  for (const field of ["generate_audio", "watermark"]) {
    if (!hasOwn(request, field)) continue;
    if (typeof request[field] !== "boolean") throw new Error(field + " must be a boolean");
    normalized[field] = request[field];
  }
  if (hasOwn(request, "seed")) {
    if (typeof request.seed !== "number") throw new Error("seed must be an integer");
    normalized.seed = integerValue(request.seed, "seed", -Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER);
  }
  return normalized;
}

function normalizeExtendedRequest(request, model, uploadedFile) {
  for (const field of Object.keys(request)) {
    if (!hasOwn(EXTENDED_SUPPORTED_FIELDS, field)) throw new Error(field + " is not supported by " + model);
  }
  if (uploadedFile) throw new Error("this model requires a public HTTPS image URL; local uploads are not supported");

  const config = EXTENDED_CONFIG[model];
  const duration = aliasValue(request, ["duration", "seconds"], "duration", function (value, field) {
    return integerValue(value, field, 4, config.maxDuration);
  });
  const size = hasValue(request.size) ? trimmed(request.size).toLowerCase() : "";
  const sizeOption = size ? EXTENDED_SIZE_OPTIONS[size] : undefined;
  if (size && !sizeOption) throw new Error("size must be a supported resolution name or 16:9/9:16 pixel size");
  const suppliedResolution = hasValue(request.resolution) ? normalizeResolution(request.resolution, model) : undefined;
  const sizeResolution = sizeOption ? normalizeResolution(sizeOption.resolution, model) : undefined;
  if (suppliedResolution && sizeResolution && suppliedResolution !== sizeResolution) {
    throw new Error("size and resolution must select the same output resolution");
  }
  const resolution = suppliedResolution || sizeResolution;
  if (!resolution) throw new Error("resolution is required; choose one of " + config.resolutions.join(", "));

  const ratio = aliasValue(request, ["aspect_ratio", "aspectRatio", "ratio"], "aspect ratio", function (value, field) {
    const normalized = stringValue(value, field);
    if (EXTENDED_ASPECT_RATIOS.indexOf(normalized) < 0) {
      throw new Error(field + " must be one of " + EXTENDED_ASPECT_RATIOS.join(", "));
    }
    return normalized;
  });
  if (ratio !== undefined && sizeOption && sizeOption.ratio && ratio !== sizeOption.ratio) {
    throw new Error("size and aspect ratio must describe the same aspect ratio");
  }

  const normalized = {
    model: model,
    prompt: stringValue(request.prompt, "prompt"),
    resolution: resolution,
    aspect_ratio: ratio || (sizeOption && sizeOption.ratio) || "16:9",
  };
  if (duration !== undefined) normalized.duration = duration;

  const referenceImage = aliasValue(request, ["input_reference", "image", "image_url"], "input reference", validatedImageValue);
  if (referenceImage !== undefined) normalized.input_reference = referenceImage;
  const referenceImages = aliasValue(request, ["reference_image_urls", "images", "image_urls"], "reference images", validatedMediaURLArray);
  if (referenceImages !== undefined && referenceImages.length > 0) normalized.reference_image_urls = referenceImages;
  for (const field of ["first_frame_image_url", "last_frame_image_url"]) {
    if (hasValue(request[field])) normalized[field] = validatedMediaURL(request[field], field);
  }
  for (const field of ["reference_video_urls", "reference_audio_urls"]) {
    if (hasValue(request[field])) normalized[field] = validatedMediaURLArray(request[field], field);
  }

  const hasFrame = !!(normalized.first_frame_image_url || normalized.last_frame_image_url);
  const hasVideo = hasReferenceVideo(normalized);
  if (hasFrame && hasVideo) throw new Error("first/last-frame mode cannot be combined with reference video");
  if (hasFrame && (normalized.input_reference || (normalized.reference_image_urls && normalized.reference_image_urls.length))) {
    throw new Error("first/last-frame mode accepts at most two images and cannot include other reference images");
  }

  for (const field of ["generate_audio", "watermark"]) {
    if (hasOwn(request, field)) normalized[field] = booleanValue(request[field], field);
  }
  if (hasOwn(request, "seed")) normalized.seed = integerValue(request.seed, "seed", -Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER);
  return normalized;
}

function normalizeVideoRequest(request, model, uploadedFile) {
  const input = assertObject(request, "request body must be an object");
  if (hasOwn(input, "content")) {
    for (const field of ["prompt", "input_reference", "image", "image_url", "reference_image_urls", "images", "image_urls", "reference_video_urls", "reference_audio_urls", "first_frame_image_url", "last_frame_image_url"]) {
      if (hasOwn(input, field)) throw new Error("content cannot be combined with top-level prompt or reference fields; put text and media in content or use the unified format");
    }
    if (URL_CONTENT_MODELS.indexOf(model) >= 0) {
      assertExactKeys(input, URL_CONTENT_FIELDS, "request");
      const translated = Object.assign({}, input, normalizeOfficialContent(input.content));
      delete translated.content;
      return normalizeUrlInputRequest(translated, model, uploadedFile);
    }
    if (!isExtended(model)) throw new Error("structured content format is only supported for configured models");
    return normalizeExtendedNativeRequest(input, model, uploadedFile);
  }
  assertSupportedFields(input, model);
  if (supportsMultipartInput(model)) return normalizeMultipartVideoRequest(input, model, uploadedFile);
  if (isExtended(model)) return normalizeExtendedRequest(input, model, uploadedFile);
  return normalizeUrlInputRequest(input, model, uploadedFile);
}

function uploadedFileForContext(ctx, request) {
  const files = Array.isArray(ctx && ctx.files) ? ctx.files : [];
  if (!files.length) return null;
  const refs = [];
  for (const field of ["image", "input_reference", "image_url"]) {
    const value = request && request[field];
    if (isObject(value) && isObject(value.url) && hasOwn(value.url, "__fileRef")) {
      refs.push(trimmed(value.url.__fileRef));
    }
  }
  if (refs.length) {
    for (const file of files) {
      if (refs.indexOf(trimmed(file && file.ref)) >= 0) return file;
    }
  }
  return files.length === 1 ? files[0] : null;
}

function normalizedRequestForContext(ctx) {
  const request = assertObject(ctx && ctx.requestBody, "request body must be an object");
  const clientModel = clientModelFor(ctx, request);
  const upstreamModel = upstreamModelFor(ctx, clientModel);
  const normalized = normalizeVideoRequest(request, upstreamModel, uploadedFileForContext(ctx, request));
  normalized.model = clientModel;
  return {
    clientModel: clientModel,
    upstreamModel: upstreamModel,
    request: normalized,
  };
}

function bearerAuthorization(value) {
  const credential = trimmed(value);
  if (!credential) return "";
  return /^Bearer\s+/i.test(credential) ? credential : "Bearer " + credential;
}

function authorizationFor(ctx) {
  const apiKey = bearerAuthorization(ctx && ctx.apiKey);
  if (apiKey) return apiKey;
  const authHeader = bearerAuthorization(ctx && ctx.authHeader);
  if (authHeader) return authHeader;
  throw new Error("video gateway API key is missing");
}

function baseURLFor(ctx) {
  const baseURL = trimmed(ctx && ctx.baseUrl).replace(/\/+$/, "");
  if (!baseURL) throw new Error("video gateway base URL is missing");
  return baseURL;
}

function objectBody(response) {
  const body = response && response.body;
  if (!isObject(body)) return {};
  if (isObject(body.task)) return body.task;
  if (!hasOwn(body, "id") && !hasOwn(body, "task_id") && !hasOwn(body, "request_id") && !hasOwn(body, "status") && isObject(body.data)) return body.data;
  return body;
}

function taskBody(body) {
  if (!isObject(body)) return {};
  if (isObject(body.task)) return body.task;
  if (!hasOwn(body, "status") && isObject(body.data)) return body.data;
  return body;
}

function failureReason(body, fallback) {
  if (isObject(body && body.error)) {
    if (trimmed(body.error.message)) return trimmed(body.error.message);
    if (trimmed(body.error.code)) return trimmed(body.error.code);
  }
  if (trimmed(body && body.message)) return trimmed(body.message);
  return fallback;
}

function progressFor(data) {
  const value = Number(data && data.progress);
  if (!Number.isFinite(value) || value < 0 || value > 100) return "";
  return String(value) + "%";
}

function videoURL(data) {
  if (!isObject(data)) return "";
  if (isObject(data.video) && trimmed(data.video.url)) return trimmed(data.video.url);
  if (trimmed(data.url)) return trimmed(data.url);
  if (trimmed(data.content_url)) return trimmed(data.content_url);
  return "";
}

export function buildSubmitRequest(ctx) {
  const normalized = normalizedRequestForContext(ctx);
  const body = Object.assign({}, normalized.request, { model: normalized.upstreamModel });
  return {
    url: baseURLFor(ctx) + "/v1/videos",
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: authorizationFor(ctx) },
    body: body,
    action: actionFor(body),
  };
}

export function parseSubmitResponse(_ctx, response) {
  const body = objectBody(response);
  const taskId = trimmed(body.id || body.task_id || body.request_id);
  if (!taskId) throw new Error(failureReason(body, "video gateway response did not include a task id"));
  const result = { taskId: taskId, taskData: response && response.body ? response.body : body };
  const model = trimmed(_ctx && _ctx.upstreamModel) || trimmed(_ctx && _ctx.model);
  if (isExtended(model)) {
    const normalized = normalizedRequestForContext(_ctx).request;
    result.state = {
      duration: normalized.duration || EXTENDED_CONFIG[model].maxDuration,
      resolution: normalized.resolution,
      video_input: hasReferenceVideo(normalized) ? "video" : "none",
    };
  }
  return result;
}

function reservedDurationForUsage(duration, model) {
  if (duration === -1 && URL_INPUT_CONFIG[model]) return URL_INPUT_CONFIG[model].maxDuration;
  return duration;
}

function numericFact(value) {
  if (typeof value === "number" && Number.isFinite(value) && value >= 0) return value;
  if (typeof value === "string" && trimmed(value) !== "" && Number.isFinite(Number(value)) && Number(value) >= 0) return Number(value);
  return undefined;
}

function usageObjects(data) {
  const objects = [];
  if (!isObject(data)) return objects;
  objects.push(data);
  if (isObject(data.usage)) objects.push(data.usage);
  if (isObject(data.metadata)) objects.push(data.metadata);
  if (isObject(data.metadata) && isObject(data.metadata.usage)) objects.push(data.metadata.usage);
  if (isObject(data.result)) objects.push(data.result);
  if (isObject(data.result) && isObject(data.result.usage)) objects.push(data.result.usage);
  return objects;
}

function firstNumericUsage(data, fields) {
  for (const object of usageObjects(data)) {
    for (const field of fields) {
      const value = numericFact(object[field]);
      if (value !== undefined) return value;
    }
  }
  return undefined;
}

export function extractUsage(ctx) {
  const resolved = normalizedRequestForContext(ctx);
  const normalized = resolved.request;
  if (MUSE_MODELS.includes(resolved.upstreamModel)) {
    return ctx.usagePurpose === "billing_ratios" ? null : { duration: normalized.duration };
  }
  if (resolved.upstreamModel === MULTIPART_15 && ctx.usagePurpose === "billing_ratios") {
    return { duration: normalized.duration };
  }
  if (isExtended(resolved.upstreamModel)) {
    const duration = normalized.duration || EXTENDED_CONFIG[resolved.upstreamModel].maxDuration;
    return {
      tokens: estimateExtendedTokens(duration, normalized.resolution),
      duration: duration,
      resolution: normalized.resolution,
      video_input: hasReferenceVideo(normalized) ? "video" : "none",
    };
  }
  const facts = {
    duration: reservedDurationForUsage(normalized.duration, resolved.upstreamModel),
    resolution: normalized.resolution,
    image_count: imageCount(normalized),
  };
  if (resolved.upstreamModel === WAN_MODEL) {
    const maxDuration = URL_INPUT_CONFIG[WAN_MODEL].maxDuration;
    facts.input_video_duration = hasReferenceVideo(normalized) ? Math.max(0, maxDuration - facts.duration) : 0;
  } else if (resolved.upstreamModel === H3_MODEL) facts.audio_count = audioCount(normalized);
  else if (isUrlInputModel(resolved.upstreamModel)) facts.has_video = hasReferenceVideo(normalized) ? "true" : "false";
  return facts;
}

export function extractUsageOnComplete(ctx, _result, body) {
  const data = taskBody(body);
  const modelCandidates = [
    trimmed(ctx && ctx.upstreamModel),
    trimmed(ctx && ctx.model),
    trimmed(ctx && ctx.properties && (ctx.properties.upstreamModelName || ctx.properties.UpstreamModelName)),
    trimmed(data && data.upstreamModel),
    trimmed(data && data.model),
  ];
  const model = modelCandidates.find(function (candidate) { return VIDEO_MODELS.indexOf(candidate) >= 0; }) || MULTIPART_15;
  if (MUSE_MODELS.includes(model)) return {};
  const facts = {};
  const status = trimmed(data && data.status).toLowerCase();
  if (isExtended(model) && ["succeeded", "success", "completed", "complete", "done"].indexOf(status) >= 0) {
    const config = EXTENDED_CONFIG[model];
    const state = isObject(ctx && ctx.state) ? ctx.state : {};
    const tokens = data && isObject(data.usage) ? data.usage.total_tokens : undefined;
    if (typeof tokens === "number" && Number.isSafeInteger(tokens) && tokens >= 0 && tokens <= 2147483647) {
      facts.tokens = tokens;
    }
    const durationCandidates = [
      data.duration,
      data.seconds,
      isObject(data.video) ? data.video.duration : undefined,
      state.duration,
    ];
    for (const raw of durationCandidates) {
      if (!hasValue(raw)) continue;
      try {
        facts.duration = integerValue(raw, "upstream video duration", 4, config.maxDuration);
        break;
      } catch (_error) {
        // Keep the reserved request duration when the upstream returns an invalid value.
      }
    }
    if (hasValue(data.resolution)) {
      try {
        facts.resolution = normalizeResolution(data.resolution, model);
      } catch (_error) {
        // Keep the reserved request resolution when the upstream returns an invalid value.
      }
    }
    if (!facts.resolution && hasValue(state.resolution)) {
      try {
        facts.resolution = normalizeResolution(state.resolution, model);
      } catch (_error) {
        // Ignore an invalid reserved resolution from an older task state.
      }
    }
    if (state.video_input === "video" || state.video_input === "none") facts.video_input = state.video_input;
  }
  if (isExtended(model)) return facts;
  if (model === WAN_MODEL) {
    const duration = firstNumericUsage(data, ["output_video_duration", "outputVideoDuration", "duration", "seconds"]);
    if (duration !== undefined) {
      try {
        facts.duration = integerValue(duration, "upstream video duration", URL_INPUT_CONFIG[WAN_MODEL].minDuration, URL_INPUT_CONFIG[WAN_MODEL].maxDuration);
      } catch (_error) {
        // Keep the reserved request duration when the upstream returns an invalid value.
      }
    }
    if (hasValue(data.resolution)) {
      try {
        facts.resolution = normalizeResolution(data.resolution, model);
      } catch (_error) {
        // Keep the request resolution when the upstream returns an invalid value.
      }
    }
    const inputVideoDuration = firstNumericUsage(data, [
      "input_video_duration",
      "inputVideoDuration",
      "reference_video_duration",
      "referenceVideoDuration",
    ]);
    if (inputVideoDuration !== undefined) facts.input_video_duration = inputVideoDuration;
    return facts;
  }
  const durationCandidates = [
    data.duration,
    data.seconds,
    isObject(data.video) ? data.video.duration : undefined,
  ];
  for (const raw of durationCandidates) {
    if (!hasValue(raw)) continue;
    try {
      const config = URL_INPUT_CONFIG[model];
      facts.duration = integerValue(raw, "upstream video duration", config ? config.minDuration : 1, config ? config.maxDuration : 15);
      break;
    } catch (_error) {
      // An invalid task fact must not replace the reserved request fact.
    }
  }
  if (hasValue(data.resolution)) {
    try {
      facts.resolution = normalizeResolution(data.resolution, model);
    } catch (_error) {
      // Keep the request resolution when the upstream returns an invalid value.
    }
  }
  return facts;
}

export function buildQueryRequest(ctx) {
  const taskId = trimmed(ctx && ctx.taskId);
  if (!taskId) throw new Error("video gateway task id is missing");
  return {
    url: baseURLFor(ctx) + "/v1/videos/" + encodeURIComponent(taskId),
    method: "GET",
    headers: { Authorization: authorizationFor(ctx) },
  };
}

export function parseTaskResult(_ctx, body) {
  const data = taskBody(body);
  const status = trimmed(data.status).toLowerCase();
  if (["queued", "pending", "submitted", "created"].indexOf(status) >= 0) return { status: "QUEUED" };
  if (["in_progress", "processing", "running"].indexOf(status) >= 0) {
    const result = { status: "IN_PROGRESS" };
    const progress = progressFor(data);
    if (progress) result.progress = progress;
    return result;
  }
  if (["succeeded", "success", "completed", "complete", "done"].indexOf(status) >= 0) {
    const result = { status: "SUCCESS" };
    const url = videoURL(data);
    if (url) result.remoteUrl = url;
    result.progress = "100%";
    return result;
  }
  if (["failed", "failure", "cancelled", "canceled", "expired"].indexOf(status) >= 0) {
    return { status: "FAILURE", reason: failureReason(data, "video gateway task " + status) };
  }
  return { status: "UNKNOWN", reason: "unrecognized video gateway task status: " + (status || "empty") };
}

export function listArtifacts(task) {
  return task && task.status === "SUCCESS" ? [{ key: "video", type: "video", mimeType: "video/mp4" }] : [];
}

export function buildContentRequest(ctx) {
  if (!ctx || ctx.artifactKey !== "video") throw new Error("artifact_not_found");
  const taskId = trimmed(ctx.upstreamTaskId || ctx.taskId);
  if (!taskId) throw new Error("video gateway task id is missing");
  return {
    url: baseURLFor(ctx) + "/v1/videos/" + encodeURIComponent(taskId) + "/content",
    method: ctx.clientRequest && ctx.clientRequest.method ? ctx.clientRequest.method : "GET",
    headers: { Authorization: authorizationFor(ctx) },
  };
}

function requestFromBody(body) {
  if (!body || (body.kind !== "json" && body.kind !== "multipart")) {
    throw new Error("JSON or multipart body required");
  }
  if (body.kind === "json") return { request: assertObject(body.value, "JSON object required"), uploadedFile: null };
  const request = {};
  for (const field of Object.keys(body.fields || {})) {
    const values = body.fields[field] || [];
    if (!Array.isArray(values) || values.length === 0) throw new Error(field + " must be provided once");
    const arrayField = REFERENCE_IMAGE_FIELDS.includes(field) || field === "reference_video_urls" || field === "reference_audio_urls";
    if (!arrayField && values.length !== 1) throw new Error(field + " must be provided once");
    if (arrayField) {
      if (values.length === 1 && /^\s*\[/.test(values[0])) {
        try {
          request[field] = JSON.parse(values[0]);
        } catch (_error) {
          throw new Error(field + " must be a JSON array or repeated field");
        }
      } else {
        request[field] = values.slice();
      }
    } else {
      request[field] = values[0];
    }
  }
  let uploadedFile = null;
  for (const file of body.files || []) {
    if (file.field !== "image" && file.field !== "input_reference") throw new Error("unexpected video image file field");
    if (uploadedFile) throw new Error("provide at most one image or input_reference");
    uploadedFile = file;
  }
  return { request: request, uploadedFile: uploadedFile };
}

export const protocols = {
  openai_video: {
    decodeRequest: function (ctx) {
      const parsed = requestFromBody(ctx.body);
      const clientModel = clientModelFor(ctx, parsed.request);
      const upstreamModel = upstreamModelFor(ctx, clientModel);
      const normalized = normalizeVideoRequest(parsed.request, upstreamModel, parsed.uploadedFile);
      normalized.model = clientModel;
      return {
        kind: "submit",
        model: clientModel,
        action: actionFor(normalized, upstreamModel),
        requestBody: normalized,
      };
    },
    render: function (_ctx, task) {
      const data = isObject(task && task.data) ? Object.assign({}, task.data) : { object: "video" };
      if (task && task.status === "SUCCESS") {
        data.content_url = "/v1/videos/" + encodeURIComponent(task.task_id) + "/content";
      }
      if (task && task.status === "FAILURE" && !data.error) {
        data.error = {
          code: "video_generation_failed",
          message: trimmed(task.fail_reason) || "The video generation task failed.",
        };
      }
      return data;
    },
  },
};
