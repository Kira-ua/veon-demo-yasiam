import { c as createComponent, r as renderTemplate, a as renderScript, b as renderSlot, d as renderHead, e as addAttribute, f as createAstro, A as AstroError, E as ExpectedImage, L as LocalImageUsedWrongly, M as MissingImageDimension, U as UnsupportedImageFormat, I as IncompatibleDescriptorOptions, g as UnsupportedImageConversion, t as toStyleString, N as NoImageMetadata, F as FailedToFetchRemoteImageDimensions, h as ExpectedImageOptions, i as ExpectedNotESMImage, j as InvalidImageService, k as ImageMissingAlt, m as maybeRenderHead, s as spreadAttributes, l as ExperimentalFontsNotEnabled, n as FontFamilyNotFound, u as unescapeHTML, o as renderComponent, p as Fragment } from './astro/server_CeOJGbB6.mjs';
import 'kleur/colors';
import 'clsx';
/* empty css                         */
import { joinPaths, isRemotePath } from '@astrojs/internal-helpers/path';
import { isRemoteAllowed } from '@astrojs/internal-helpers/remote';
import * as mime from 'mrmime';
import '../renderers.mjs';

var __freeze$1 = Object.freeze;
var __defProp$1 = Object.defineProperty;
var __template$1 = (cooked, raw) => __freeze$1(__defProp$1(cooked, "raw", { value: __freeze$1(cooked.slice()) }));
var _a$1;
const $$Astro$7 = createAstro();
const $$Base = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$7, $$props, $$slots);
  Astro2.self = $$Base;
  const { lang, title, description, canonical } = Astro2.props;
  return renderTemplate(_a$1 || (_a$1 = __template$1(["<html", '> <head><meta charset="utf-8"><script>document.documentElement.classList.add("js")</script><meta name="viewport" content="width=device-width, initial-scale=1"><title>', '</title><meta name="description"', ' data-rec="SEO-R002">', '<meta property="og:title"', '><meta property="og:description"', '><meta name="robots" content="noindex"><meta property="og:locale" content="uk_UA"><meta property="og:type" content="website"><link rel="preload"', ' as="font" type="font/woff2" crossorigin><link rel="icon"', ' type="image/png">', "", '</head> <body> <a class="skip-link" href="#main">', "</a> ", ' <main id="main" data-rec="SEO-R010">', "</main> ", " ", " ", " </body> </html>"])), addAttribute(lang, "lang"), title, addAttribute(description, "content"), canonical && renderTemplate`<link rel="canonical"${addAttribute(canonical, "href")}>`, addAttribute(title, "content"), addAttribute(description, "content"), addAttribute(`${"/C:/Program Files/Git/veon-demo-yasiam/".replace(/\/?$/, "/")}fonts/shantell-sans-cyrillic-wght-normal.woff2`, "href"), addAttribute(`${"/C:/Program Files/Git/veon-demo-yasiam/".replace(/\/?$/, "/")}favicon.png`, "href"), renderSlot($$result, $$slots["head"]), renderHead(), lang.startsWith("uk") ? "До змісту" : lang.startsWith("ru") ? "К содержанию" : "Skip to content", renderSlot($$result, $$slots["header"]), renderSlot($$result, $$slots["default"]), renderSlot($$result, $$slots["footer"]), renderScript($$result, "C:/Users/aser1/Desktop/VEON/yasiam/site/src/layouts/Base.astro?astro&type=script&index=0&lang.ts"), renderScript($$result, "C:/Users/aser1/Desktop/VEON/yasiam/site/src/layouts/Base.astro?astro&type=script&index=1&lang.ts"));
}, "C:/Users/aser1/Desktop/VEON/yasiam/site/src/layouts/Base.astro", void 0);

const VALID_SUPPORTED_FORMATS = [
  "jpeg",
  "jpg",
  "png",
  "tiff",
  "webp",
  "gif",
  "svg",
  "avif"
];
const DEFAULT_OUTPUT_FORMAT = "webp";
const DEFAULT_HASH_PROPS = [
  "src",
  "width",
  "height",
  "format",
  "quality",
  "fit",
  "position"
];

const DEFAULT_RESOLUTIONS = [
  640,
  // older and lower-end phones
  750,
  // iPhone 6-8
  828,
  // iPhone XR/11
  960,
  // older horizontal phones
  1080,
  // iPhone 6-8 Plus
  1280,
  // 720p
  1668,
  // Various iPads
  1920,
  // 1080p
  2048,
  // QXGA
  2560,
  // WQXGA
  3200,
  // QHD+
  3840,
  // 4K
  4480,
  // 4.5K
  5120,
  // 5K
  6016
  // 6K
];
const LIMITED_RESOLUTIONS = [
  640,
  // older and lower-end phones
  750,
  // iPhone 6-8
  828,
  // iPhone XR/11
  1080,
  // iPhone 6-8 Plus
  1280,
  // 720p
  1668,
  // Various iPads
  2048,
  // QXGA
  2560
  // WQXGA
];
const getWidths = ({
  width,
  layout,
  breakpoints = DEFAULT_RESOLUTIONS,
  originalWidth
}) => {
  const smallerThanOriginal = (w) => !originalWidth || w <= originalWidth;
  if (layout === "full-width") {
    return breakpoints.filter(smallerThanOriginal);
  }
  if (!width) {
    return [];
  }
  const doubleWidth = width * 2;
  const maxSize = originalWidth ? Math.min(doubleWidth, originalWidth) : doubleWidth;
  if (layout === "fixed") {
    return originalWidth && width > originalWidth ? [originalWidth] : [width, maxSize];
  }
  if (layout === "constrained") {
    return [
      // Always include the image at 1x and 2x the specified width
      width,
      doubleWidth,
      ...breakpoints
    ].filter((w) => w <= maxSize).sort((a, b) => a - b);
  }
  return [];
};
const getSizesAttribute = ({
  width,
  layout
}) => {
  if (!width || !layout) {
    return void 0;
  }
  switch (layout) {
    // If screen is wider than the max size then image width is the max size,
    // otherwise it's the width of the screen
    case "constrained":
      return `(min-width: ${width}px) ${width}px, 100vw`;
    // Image is always the same width, whatever the size of the screen
    case "fixed":
      return `${width}px`;
    // Image is always the width of the screen
    case "full-width":
      return `100vw`;
    case "none":
    default:
      return void 0;
  }
};

function isESMImportedImage(src) {
  return typeof src === "object" || typeof src === "function" && "src" in src;
}
function isRemoteImage(src) {
  return typeof src === "string";
}
async function resolveSrc(src) {
  if (typeof src === "object" && "then" in src) {
    const resource = await src;
    return resource.default ?? resource;
  }
  return src;
}

function isLocalService(service) {
  if (!service) {
    return false;
  }
  return "transform" in service;
}
function parseQuality(quality) {
  let result = parseInt(quality);
  if (Number.isNaN(result)) {
    return quality;
  }
  return result;
}
const sortNumeric = (a, b) => a - b;
const baseService = {
  validateOptions(options) {
    if (!options.src || !isRemoteImage(options.src) && !isESMImportedImage(options.src)) {
      throw new AstroError({
        ...ExpectedImage,
        message: ExpectedImage.message(
          JSON.stringify(options.src),
          typeof options.src,
          JSON.stringify(options, (_, v) => v === void 0 ? null : v)
        )
      });
    }
    if (!isESMImportedImage(options.src)) {
      if (options.src.startsWith("/@fs/") || !isRemotePath(options.src) && !options.src.startsWith("/")) {
        throw new AstroError({
          ...LocalImageUsedWrongly,
          message: LocalImageUsedWrongly.message(options.src)
        });
      }
      let missingDimension;
      if (!options.width && !options.height) {
        missingDimension = "both";
      } else if (!options.width && options.height) {
        missingDimension = "width";
      } else if (options.width && !options.height) {
        missingDimension = "height";
      }
      if (missingDimension) {
        throw new AstroError({
          ...MissingImageDimension,
          message: MissingImageDimension.message(missingDimension, options.src)
        });
      }
    } else {
      if (!VALID_SUPPORTED_FORMATS.includes(options.src.format)) {
        throw new AstroError({
          ...UnsupportedImageFormat,
          message: UnsupportedImageFormat.message(
            options.src.format,
            options.src.src,
            VALID_SUPPORTED_FORMATS
          )
        });
      }
      if (options.widths && options.densities) {
        throw new AstroError(IncompatibleDescriptorOptions);
      }
      if (options.src.format === "svg") {
        options.format = "svg";
      }
      if (options.src.format === "svg" && options.format !== "svg" || options.src.format !== "svg" && options.format === "svg") {
        throw new AstroError(UnsupportedImageConversion);
      }
    }
    if (!options.format) {
      options.format = DEFAULT_OUTPUT_FORMAT;
    }
    if (options.width) options.width = Math.round(options.width);
    if (options.height) options.height = Math.round(options.height);
    if (options.layout && options.width && options.height) {
      options.fit ??= "cover";
      delete options.layout;
    }
    if (options.fit === "none") {
      delete options.fit;
    }
    return options;
  },
  getHTMLAttributes(options) {
    const { targetWidth, targetHeight } = getTargetDimensions(options);
    const {
      src,
      width,
      height,
      format,
      quality,
      densities,
      widths,
      formats,
      layout,
      priority,
      fit,
      position,
      ...attributes
    } = options;
    return {
      ...attributes,
      width: targetWidth,
      height: targetHeight,
      loading: attributes.loading ?? "lazy",
      decoding: attributes.decoding ?? "async"
    };
  },
  getSrcSet(options) {
    const { targetWidth, targetHeight } = getTargetDimensions(options);
    const aspectRatio = targetWidth / targetHeight;
    const { widths, densities } = options;
    const targetFormat = options.format ?? DEFAULT_OUTPUT_FORMAT;
    let transformedWidths = (widths ?? []).sort(sortNumeric);
    let imageWidth = options.width;
    let maxWidth = Infinity;
    if (isESMImportedImage(options.src)) {
      imageWidth = options.src.width;
      maxWidth = imageWidth;
      if (transformedWidths.length > 0 && transformedWidths.at(-1) > maxWidth) {
        transformedWidths = transformedWidths.filter((width) => width <= maxWidth);
        transformedWidths.push(maxWidth);
      }
    }
    transformedWidths = Array.from(new Set(transformedWidths));
    const {
      width: transformWidth,
      height: transformHeight,
      ...transformWithoutDimensions
    } = options;
    let allWidths = [];
    if (densities) {
      const densityValues = densities.map((density) => {
        if (typeof density === "number") {
          return density;
        } else {
          return parseFloat(density);
        }
      });
      const densityWidths = densityValues.sort(sortNumeric).map((density) => Math.round(targetWidth * density));
      allWidths = densityWidths.map((width, index) => ({
        width,
        descriptor: `${densityValues[index]}x`
      }));
    } else if (transformedWidths.length > 0) {
      allWidths = transformedWidths.map((width) => ({
        width,
        descriptor: `${width}w`
      }));
    }
    return allWidths.map(({ width, descriptor }) => {
      const height = Math.round(width / aspectRatio);
      const transform = { ...transformWithoutDimensions, width, height };
      return {
        transform,
        descriptor,
        attributes: {
          type: `image/${targetFormat}`
        }
      };
    });
  },
  getURL(options, imageConfig) {
    const searchParams = new URLSearchParams();
    if (isESMImportedImage(options.src)) {
      searchParams.append("href", options.src.src);
    } else if (isRemoteAllowed(options.src, imageConfig)) {
      searchParams.append("href", options.src);
    } else {
      return options.src;
    }
    const params = {
      w: "width",
      h: "height",
      q: "quality",
      f: "format",
      fit: "fit",
      position: "position"
    };
    Object.entries(params).forEach(([param, key]) => {
      options[key] && searchParams.append(param, options[key].toString());
    });
    const imageEndpoint = joinPaths("/C:/Program Files/Git/veon-demo-yasiam/", imageConfig.endpoint.route);
    return `${imageEndpoint}?${searchParams}`;
  },
  parseURL(url) {
    const params = url.searchParams;
    if (!params.has("href")) {
      return void 0;
    }
    const transform = {
      src: params.get("href"),
      width: params.has("w") ? parseInt(params.get("w")) : void 0,
      height: params.has("h") ? parseInt(params.get("h")) : void 0,
      format: params.get("f"),
      quality: params.get("q"),
      fit: params.get("fit"),
      position: params.get("position") ?? void 0
    };
    return transform;
  }
};
function getTargetDimensions(options) {
  let targetWidth = options.width;
  let targetHeight = options.height;
  if (isESMImportedImage(options.src)) {
    const aspectRatio = options.src.width / options.src.height;
    if (targetHeight && !targetWidth) {
      targetWidth = Math.round(targetHeight * aspectRatio);
    } else if (targetWidth && !targetHeight) {
      targetHeight = Math.round(targetWidth / aspectRatio);
    } else if (!targetWidth && !targetHeight) {
      targetWidth = options.src.width;
      targetHeight = options.src.height;
    }
  }
  return {
    targetWidth,
    targetHeight
  };
}

function isImageMetadata(src) {
  return src.fsPath && !("fsPath" in src);
}

const cssFitValues = ["fill", "contain", "cover", "scale-down"];
function addCSSVarsToStyle(vars, styles) {
  const cssVars = Object.entries(vars).filter(([_, value]) => value !== void 0 && value !== false).map(([key, value]) => `--${key}: ${value};`).join(" ");
  if (!styles) {
    return cssVars;
  }
  const style = typeof styles === "string" ? styles : toStyleString(styles);
  return `${cssVars} ${style}`;
}

const decoder = new TextDecoder();
const toUTF8String = (input, start = 0, end = input.length) => decoder.decode(input.slice(start, end));
const toHexString = (input, start = 0, end = input.length) => input.slice(start, end).reduce((memo, i) => memo + ("0" + i.toString(16)).slice(-2), "");
const readInt16LE = (input, offset = 0) => {
  const val = input[offset] + input[offset + 1] * 2 ** 8;
  return val | (val & 2 ** 15) * 131070;
};
const readUInt16BE = (input, offset = 0) => input[offset] * 2 ** 8 + input[offset + 1];
const readUInt16LE = (input, offset = 0) => input[offset] + input[offset + 1] * 2 ** 8;
const readUInt24LE = (input, offset = 0) => input[offset] + input[offset + 1] * 2 ** 8 + input[offset + 2] * 2 ** 16;
const readInt32LE = (input, offset = 0) => input[offset] + input[offset + 1] * 2 ** 8 + input[offset + 2] * 2 ** 16 + (input[offset + 3] << 24);
const readUInt32BE = (input, offset = 0) => input[offset] * 2 ** 24 + input[offset + 1] * 2 ** 16 + input[offset + 2] * 2 ** 8 + input[offset + 3];
const readUInt32LE = (input, offset = 0) => input[offset] + input[offset + 1] * 2 ** 8 + input[offset + 2] * 2 ** 16 + input[offset + 3] * 2 ** 24;
const methods = {
  readUInt16BE,
  readUInt16LE,
  readUInt32BE,
  readUInt32LE
};
function readUInt(input, bits, offset, isBigEndian) {
  offset = offset || 0;
  const endian = isBigEndian ? "BE" : "LE";
  const methodName = "readUInt" + bits + endian;
  return methods[methodName](input, offset);
}
function readBox(buffer, offset) {
  if (buffer.length - offset < 4) return;
  const boxSize = readUInt32BE(buffer, offset);
  if (buffer.length - offset < boxSize) return;
  return {
    name: toUTF8String(buffer, 4 + offset, 8 + offset),
    offset,
    size: boxSize
  };
}
function findBox(buffer, boxName, offset) {
  while (offset < buffer.length) {
    const box = readBox(buffer, offset);
    if (!box) break;
    if (box.name === boxName) return box;
    offset += box.size;
  }
}

const BMP = {
  validate: (input) => toUTF8String(input, 0, 2) === "BM",
  calculate: (input) => ({
    height: Math.abs(readInt32LE(input, 22)),
    width: readUInt32LE(input, 18)
  })
};

const TYPE_ICON = 1;
const SIZE_HEADER$1 = 2 + 2 + 2;
const SIZE_IMAGE_ENTRY = 1 + 1 + 1 + 1 + 2 + 2 + 4 + 4;
function getSizeFromOffset(input, offset) {
  const value = input[offset];
  return value === 0 ? 256 : value;
}
function getImageSize$1(input, imageIndex) {
  const offset = SIZE_HEADER$1 + imageIndex * SIZE_IMAGE_ENTRY;
  return {
    height: getSizeFromOffset(input, offset + 1),
    width: getSizeFromOffset(input, offset)
  };
}
const ICO = {
  validate(input) {
    const reserved = readUInt16LE(input, 0);
    const imageCount = readUInt16LE(input, 4);
    if (reserved !== 0 || imageCount === 0) return false;
    const imageType = readUInt16LE(input, 2);
    return imageType === TYPE_ICON;
  },
  calculate(input) {
    const nbImages = readUInt16LE(input, 4);
    const imageSize = getImageSize$1(input, 0);
    if (nbImages === 1) return imageSize;
    const imgs = [imageSize];
    for (let imageIndex = 1; imageIndex < nbImages; imageIndex += 1) {
      imgs.push(getImageSize$1(input, imageIndex));
    }
    return {
      height: imageSize.height,
      images: imgs,
      width: imageSize.width
    };
  }
};

const TYPE_CURSOR = 2;
const CUR = {
  validate(input) {
    const reserved = readUInt16LE(input, 0);
    const imageCount = readUInt16LE(input, 4);
    if (reserved !== 0 || imageCount === 0) return false;
    const imageType = readUInt16LE(input, 2);
    return imageType === TYPE_CURSOR;
  },
  calculate: (input) => ICO.calculate(input)
};

const DDS = {
  validate: (input) => readUInt32LE(input, 0) === 542327876,
  calculate: (input) => ({
    height: readUInt32LE(input, 12),
    width: readUInt32LE(input, 16)
  })
};

const gifRegexp = /^GIF8[79]a/;
const GIF = {
  validate: (input) => gifRegexp.test(toUTF8String(input, 0, 6)),
  calculate: (input) => ({
    height: readUInt16LE(input, 8),
    width: readUInt16LE(input, 6)
  })
};

const brandMap = {
  avif: "avif",
  avis: "avif",
  // avif-sequence
  mif1: "heif",
  msf1: "heif",
  // heif-sequence
  heic: "heic",
  heix: "heic",
  hevc: "heic",
  // heic-sequence
  hevx: "heic"
  // heic-sequence
};
function detectBrands(buffer, start, end) {
  let brandsDetected = {};
  for (let i = start; i <= end; i += 4) {
    const brand = toUTF8String(buffer, i, i + 4);
    if (brand in brandMap) {
      brandsDetected[brand] = 1;
    }
  }
  if ("avif" in brandsDetected || "avis" in brandsDetected) {
    return "avif";
  } else if ("heic" in brandsDetected || "heix" in brandsDetected || "hevc" in brandsDetected || "hevx" in brandsDetected) {
    return "heic";
  } else if ("mif1" in brandsDetected || "msf1" in brandsDetected) {
    return "heif";
  }
}
const HEIF = {
  validate(buffer) {
    const ftype = toUTF8String(buffer, 4, 8);
    const brand = toUTF8String(buffer, 8, 12);
    return "ftyp" === ftype && brand in brandMap;
  },
  calculate(buffer) {
    const metaBox = findBox(buffer, "meta", 0);
    const iprpBox = metaBox && findBox(buffer, "iprp", metaBox.offset + 12);
    const ipcoBox = iprpBox && findBox(buffer, "ipco", iprpBox.offset + 8);
    const ispeBox = ipcoBox && findBox(buffer, "ispe", ipcoBox.offset + 8);
    if (ispeBox) {
      return {
        height: readUInt32BE(buffer, ispeBox.offset + 16),
        width: readUInt32BE(buffer, ispeBox.offset + 12),
        type: detectBrands(buffer, 8, metaBox.offset)
      };
    }
    throw new TypeError("Invalid HEIF, no size found");
  }
};

const SIZE_HEADER = 4 + 4;
const FILE_LENGTH_OFFSET = 4;
const ENTRY_LENGTH_OFFSET = 4;
const ICON_TYPE_SIZE = {
  ICON: 32,
  "ICN#": 32,
  // m => 16 x 16
  "icm#": 16,
  icm4: 16,
  icm8: 16,
  // s => 16 x 16
  "ics#": 16,
  ics4: 16,
  ics8: 16,
  is32: 16,
  s8mk: 16,
  icp4: 16,
  // l => 32 x 32
  icl4: 32,
  icl8: 32,
  il32: 32,
  l8mk: 32,
  icp5: 32,
  ic11: 32,
  // h => 48 x 48
  ich4: 48,
  ich8: 48,
  ih32: 48,
  h8mk: 48,
  // . => 64 x 64
  icp6: 64,
  ic12: 32,
  // t => 128 x 128
  it32: 128,
  t8mk: 128,
  ic07: 128,
  // . => 256 x 256
  ic08: 256,
  ic13: 256,
  // . => 512 x 512
  ic09: 512,
  ic14: 512,
  // . => 1024 x 1024
  ic10: 1024
};
function readImageHeader(input, imageOffset) {
  const imageLengthOffset = imageOffset + ENTRY_LENGTH_OFFSET;
  return [
    toUTF8String(input, imageOffset, imageLengthOffset),
    readUInt32BE(input, imageLengthOffset)
  ];
}
function getImageSize(type) {
  const size = ICON_TYPE_SIZE[type];
  return { width: size, height: size, type };
}
const ICNS = {
  validate: (input) => toUTF8String(input, 0, 4) === "icns",
  calculate(input) {
    const inputLength = input.length;
    const fileLength = readUInt32BE(input, FILE_LENGTH_OFFSET);
    let imageOffset = SIZE_HEADER;
    let imageHeader = readImageHeader(input, imageOffset);
    let imageSize = getImageSize(imageHeader[0]);
    imageOffset += imageHeader[1];
    if (imageOffset === fileLength) return imageSize;
    const result = {
      height: imageSize.height,
      images: [imageSize],
      width: imageSize.width
    };
    while (imageOffset < fileLength && imageOffset < inputLength) {
      imageHeader = readImageHeader(input, imageOffset);
      imageSize = getImageSize(imageHeader[0]);
      imageOffset += imageHeader[1];
      result.images.push(imageSize);
    }
    return result;
  }
};

const J2C = {
  // TODO: this doesn't seem right. SIZ marker doesn't have to be right after the SOC
  validate: (input) => toHexString(input, 0, 4) === "ff4fff51",
  calculate: (input) => ({
    height: readUInt32BE(input, 12),
    width: readUInt32BE(input, 8)
  })
};

const JP2 = {
  validate(input) {
    if (readUInt32BE(input, 4) !== 1783636e3 || readUInt32BE(input, 0) < 1) return false;
    const ftypBox = findBox(input, "ftyp", 0);
    if (!ftypBox) return false;
    return readUInt32BE(input, ftypBox.offset + 4) === 1718909296;
  },
  calculate(input) {
    const jp2hBox = findBox(input, "jp2h", 0);
    const ihdrBox = jp2hBox && findBox(input, "ihdr", jp2hBox.offset + 8);
    if (ihdrBox) {
      return {
        height: readUInt32BE(input, ihdrBox.offset + 8),
        width: readUInt32BE(input, ihdrBox.offset + 12)
      };
    }
    throw new TypeError("Unsupported JPEG 2000 format");
  }
};

const EXIF_MARKER = "45786966";
const APP1_DATA_SIZE_BYTES = 2;
const EXIF_HEADER_BYTES = 6;
const TIFF_BYTE_ALIGN_BYTES = 2;
const BIG_ENDIAN_BYTE_ALIGN = "4d4d";
const LITTLE_ENDIAN_BYTE_ALIGN = "4949";
const IDF_ENTRY_BYTES = 12;
const NUM_DIRECTORY_ENTRIES_BYTES = 2;
function isEXIF(input) {
  return toHexString(input, 2, 6) === EXIF_MARKER;
}
function extractSize(input, index) {
  return {
    height: readUInt16BE(input, index),
    width: readUInt16BE(input, index + 2)
  };
}
function extractOrientation(exifBlock, isBigEndian) {
  const idfOffset = 8;
  const offset = EXIF_HEADER_BYTES + idfOffset;
  const idfDirectoryEntries = readUInt(exifBlock, 16, offset, isBigEndian);
  for (let directoryEntryNumber = 0; directoryEntryNumber < idfDirectoryEntries; directoryEntryNumber++) {
    const start = offset + NUM_DIRECTORY_ENTRIES_BYTES + directoryEntryNumber * IDF_ENTRY_BYTES;
    const end = start + IDF_ENTRY_BYTES;
    if (start > exifBlock.length) {
      return;
    }
    const block = exifBlock.slice(start, end);
    const tagNumber = readUInt(block, 16, 0, isBigEndian);
    if (tagNumber === 274) {
      const dataFormat = readUInt(block, 16, 2, isBigEndian);
      if (dataFormat !== 3) {
        return;
      }
      const numberOfComponents = readUInt(block, 32, 4, isBigEndian);
      if (numberOfComponents !== 1) {
        return;
      }
      return readUInt(block, 16, 8, isBigEndian);
    }
  }
}
function validateExifBlock(input, index) {
  const exifBlock = input.slice(APP1_DATA_SIZE_BYTES, index);
  const byteAlign = toHexString(
    exifBlock,
    EXIF_HEADER_BYTES,
    EXIF_HEADER_BYTES + TIFF_BYTE_ALIGN_BYTES
  );
  const isBigEndian = byteAlign === BIG_ENDIAN_BYTE_ALIGN;
  const isLittleEndian = byteAlign === LITTLE_ENDIAN_BYTE_ALIGN;
  if (isBigEndian || isLittleEndian) {
    return extractOrientation(exifBlock, isBigEndian);
  }
}
function validateInput(input, index) {
  if (index > input.length) {
    throw new TypeError("Corrupt JPG, exceeded buffer limits");
  }
}
const JPG = {
  validate: (input) => toHexString(input, 0, 2) === "ffd8",
  calculate(input) {
    input = input.slice(4);
    let orientation;
    let next;
    while (input.length) {
      const i = readUInt16BE(input, 0);
      if (input[i] !== 255) {
        input = input.slice(i);
        continue;
      }
      if (isEXIF(input)) {
        orientation = validateExifBlock(input, i);
      }
      validateInput(input, i);
      next = input[i + 1];
      if (next === 192 || next === 193 || next === 194) {
        const size = extractSize(input, i + 5);
        if (!orientation) {
          return size;
        }
        return {
          height: size.height,
          orientation,
          width: size.width
        };
      }
      input = input.slice(i + 2);
    }
    throw new TypeError("Invalid JPG, no size found");
  }
};

const KTX = {
  validate: (input) => {
    const signature = toUTF8String(input, 1, 7);
    return ["KTX 11", "KTX 20"].includes(signature);
  },
  calculate: (input) => {
    const type = input[5] === 49 ? "ktx" : "ktx2";
    const offset = type === "ktx" ? 36 : 20;
    return {
      height: readUInt32LE(input, offset + 4),
      width: readUInt32LE(input, offset),
      type
    };
  }
};

const pngSignature = "PNG\r\n\n";
const pngImageHeaderChunkName = "IHDR";
const pngFriedChunkName = "CgBI";
const PNG = {
  validate(input) {
    if (pngSignature === toUTF8String(input, 1, 8)) {
      let chunkName = toUTF8String(input, 12, 16);
      if (chunkName === pngFriedChunkName) {
        chunkName = toUTF8String(input, 28, 32);
      }
      if (chunkName !== pngImageHeaderChunkName) {
        throw new TypeError("Invalid PNG");
      }
      return true;
    }
    return false;
  },
  calculate(input) {
    if (toUTF8String(input, 12, 16) === pngFriedChunkName) {
      return {
        height: readUInt32BE(input, 36),
        width: readUInt32BE(input, 32)
      };
    }
    return {
      height: readUInt32BE(input, 20),
      width: readUInt32BE(input, 16)
    };
  }
};

const PNMTypes = {
  P1: "pbm/ascii",
  P2: "pgm/ascii",
  P3: "ppm/ascii",
  P4: "pbm",
  P5: "pgm",
  P6: "ppm",
  P7: "pam",
  PF: "pfm"
};
const handlers = {
  default: (lines) => {
    let dimensions = [];
    while (lines.length > 0) {
      const line = lines.shift();
      if (line[0] === "#") {
        continue;
      }
      dimensions = line.split(" ");
      break;
    }
    if (dimensions.length === 2) {
      return {
        height: parseInt(dimensions[1], 10),
        width: parseInt(dimensions[0], 10)
      };
    } else {
      throw new TypeError("Invalid PNM");
    }
  },
  pam: (lines) => {
    const size = {};
    while (lines.length > 0) {
      const line = lines.shift();
      if (line.length > 16 || line.charCodeAt(0) > 128) {
        continue;
      }
      const [key, value] = line.split(" ");
      if (key && value) {
        size[key.toLowerCase()] = parseInt(value, 10);
      }
      if (size.height && size.width) {
        break;
      }
    }
    if (size.height && size.width) {
      return {
        height: size.height,
        width: size.width
      };
    } else {
      throw new TypeError("Invalid PAM");
    }
  }
};
const PNM = {
  validate: (input) => toUTF8String(input, 0, 2) in PNMTypes,
  calculate(input) {
    const signature = toUTF8String(input, 0, 2);
    const type = PNMTypes[signature];
    const lines = toUTF8String(input, 3).split(/[\r\n]+/);
    const handler = handlers[type] || handlers.default;
    return handler(lines);
  }
};

const PSD = {
  validate: (input) => toUTF8String(input, 0, 4) === "8BPS",
  calculate: (input) => ({
    height: readUInt32BE(input, 14),
    width: readUInt32BE(input, 18)
  })
};

const svgReg = /<svg\s([^>"']|"[^"]*"|'[^']*')*>/;
const extractorRegExps = {
  height: /\sheight=(['"])([^%]+?)\1/,
  root: svgReg,
  viewbox: /\sviewBox=(['"])(.+?)\1/i,
  width: /\swidth=(['"])([^%]+?)\1/
};
const INCH_CM = 2.54;
const units = {
  in: 96,
  cm: 96 / INCH_CM,
  em: 16,
  ex: 8,
  m: 96 / INCH_CM * 100,
  mm: 96 / INCH_CM / 10,
  pc: 96 / 72 / 12,
  pt: 96 / 72,
  px: 1
};
const unitsReg = new RegExp(
  `^([0-9.]+(?:e\\d+)?)(${Object.keys(units).join("|")})?$`
);
function parseLength(len) {
  const m = unitsReg.exec(len);
  if (!m) {
    return void 0;
  }
  return Math.round(Number(m[1]) * (units[m[2]] || 1));
}
function parseViewbox(viewbox) {
  const bounds = viewbox.split(" ");
  return {
    height: parseLength(bounds[3]),
    width: parseLength(bounds[2])
  };
}
function parseAttributes(root) {
  const width = extractorRegExps.width.exec(root);
  const height = extractorRegExps.height.exec(root);
  const viewbox = extractorRegExps.viewbox.exec(root);
  return {
    height: height && parseLength(height[2]),
    viewbox: viewbox && parseViewbox(viewbox[2]),
    width: width && parseLength(width[2])
  };
}
function calculateByDimensions(attrs) {
  return {
    height: attrs.height,
    width: attrs.width
  };
}
function calculateByViewbox(attrs, viewbox) {
  const ratio = viewbox.width / viewbox.height;
  if (attrs.width) {
    return {
      height: Math.floor(attrs.width / ratio),
      width: attrs.width
    };
  }
  if (attrs.height) {
    return {
      height: attrs.height,
      width: Math.floor(attrs.height * ratio)
    };
  }
  return {
    height: viewbox.height,
    width: viewbox.width
  };
}
const SVG = {
  // Scan only the first kilo-byte to speed up the check on larger files
  validate: (input) => svgReg.test(toUTF8String(input, 0, 1e3)),
  calculate(input) {
    const root = extractorRegExps.root.exec(toUTF8String(input));
    if (root) {
      const attrs = parseAttributes(root[0]);
      if (attrs.width && attrs.height) {
        return calculateByDimensions(attrs);
      }
      if (attrs.viewbox) {
        return calculateByViewbox(attrs, attrs.viewbox);
      }
    }
    throw new TypeError("Invalid SVG");
  }
};

const TGA = {
  validate(input) {
    return readUInt16LE(input, 0) === 0 && readUInt16LE(input, 4) === 0;
  },
  calculate(input) {
    return {
      height: readUInt16LE(input, 14),
      width: readUInt16LE(input, 12)
    };
  }
};

function readIFD(input, isBigEndian) {
  const ifdOffset = readUInt(input, 32, 4, isBigEndian);
  return input.slice(ifdOffset + 2);
}
function readValue(input, isBigEndian) {
  const low = readUInt(input, 16, 8, isBigEndian);
  const high = readUInt(input, 16, 10, isBigEndian);
  return (high << 16) + low;
}
function nextTag(input) {
  if (input.length > 24) {
    return input.slice(12);
  }
}
function extractTags(input, isBigEndian) {
  const tags = {};
  let temp = input;
  while (temp && temp.length) {
    const code = readUInt(temp, 16, 0, isBigEndian);
    const type = readUInt(temp, 16, 2, isBigEndian);
    const length = readUInt(temp, 32, 4, isBigEndian);
    if (code === 0) {
      break;
    } else {
      if (length === 1 && (type === 3 || type === 4)) {
        tags[code] = readValue(temp, isBigEndian);
      }
      temp = nextTag(temp);
    }
  }
  return tags;
}
function determineEndianness(input) {
  const signature = toUTF8String(input, 0, 2);
  if ("II" === signature) {
    return "LE";
  } else if ("MM" === signature) {
    return "BE";
  }
}
const signatures = [
  // '492049', // currently not supported
  "49492a00",
  // Little endian
  "4d4d002a"
  // Big Endian
  // '4d4d002a', // BigTIFF > 4GB. currently not supported
];
const TIFF = {
  validate: (input) => signatures.includes(toHexString(input, 0, 4)),
  calculate(input) {
    const isBigEndian = determineEndianness(input) === "BE";
    const ifdBuffer = readIFD(input, isBigEndian);
    const tags = extractTags(ifdBuffer, isBigEndian);
    const width = tags[256];
    const height = tags[257];
    if (!width || !height) {
      throw new TypeError("Invalid Tiff. Missing tags");
    }
    return { height, width };
  }
};

function calculateExtended(input) {
  return {
    height: 1 + readUInt24LE(input, 7),
    width: 1 + readUInt24LE(input, 4)
  };
}
function calculateLossless(input) {
  return {
    height: 1 + ((input[4] & 15) << 10 | input[3] << 2 | (input[2] & 192) >> 6),
    width: 1 + ((input[2] & 63) << 8 | input[1])
  };
}
function calculateLossy(input) {
  return {
    height: readInt16LE(input, 8) & 16383,
    width: readInt16LE(input, 6) & 16383
  };
}
const WEBP = {
  validate(input) {
    const riffHeader = "RIFF" === toUTF8String(input, 0, 4);
    const webpHeader = "WEBP" === toUTF8String(input, 8, 12);
    const vp8Header = "VP8" === toUTF8String(input, 12, 15);
    return riffHeader && webpHeader && vp8Header;
  },
  calculate(input) {
    const chunkHeader = toUTF8String(input, 12, 16);
    input = input.slice(20, 30);
    if (chunkHeader === "VP8X") {
      const extendedHeader = input[0];
      const validStart = (extendedHeader & 192) === 0;
      const validEnd = (extendedHeader & 1) === 0;
      if (validStart && validEnd) {
        return calculateExtended(input);
      } else {
        throw new TypeError("Invalid WebP");
      }
    }
    if (chunkHeader === "VP8 " && input[0] !== 47) {
      return calculateLossy(input);
    }
    const signature = toHexString(input, 3, 6);
    if (chunkHeader === "VP8L" && signature !== "9d012a") {
      return calculateLossless(input);
    }
    throw new TypeError("Invalid WebP");
  }
};

const typeHandlers = /* @__PURE__ */ new Map([
  ["bmp", BMP],
  ["cur", CUR],
  ["dds", DDS],
  ["gif", GIF],
  ["heif", HEIF],
  ["icns", ICNS],
  ["ico", ICO],
  ["j2c", J2C],
  ["jp2", JP2],
  ["jpg", JPG],
  ["ktx", KTX],
  ["png", PNG],
  ["pnm", PNM],
  ["psd", PSD],
  ["svg", SVG],
  ["tga", TGA],
  ["tiff", TIFF],
  ["webp", WEBP]
]);
const types = Array.from(typeHandlers.keys());

const firstBytes = /* @__PURE__ */ new Map([
  [56, "psd"],
  [66, "bmp"],
  [68, "dds"],
  [71, "gif"],
  [73, "tiff"],
  [77, "tiff"],
  [82, "webp"],
  [105, "icns"],
  [137, "png"],
  [255, "jpg"]
]);
function detector(input) {
  const byte = input[0];
  const type = firstBytes.get(byte);
  if (type && typeHandlers.get(type).validate(input)) {
    return type;
  }
  return types.find((fileType) => typeHandlers.get(fileType).validate(input));
}

function lookup(input) {
  const type = detector(input);
  if (typeof type !== "undefined") {
    const size = typeHandlers.get(type).calculate(input);
    if (size !== void 0) {
      size.type = size.type ?? type;
      return size;
    }
  }
  throw new TypeError("unsupported file type: " + type);
}

async function imageMetadata(data, src) {
  let result;
  try {
    result = lookup(data);
  } catch {
    throw new AstroError({
      ...NoImageMetadata,
      message: NoImageMetadata.message(src)
    });
  }
  if (!result.height || !result.width || !result.type) {
    throw new AstroError({
      ...NoImageMetadata,
      message: NoImageMetadata.message(src)
    });
  }
  const { width, height, type, orientation } = result;
  const isPortrait = (orientation || 0) >= 5;
  return {
    width: isPortrait ? height : width,
    height: isPortrait ? width : height,
    format: type,
    orientation
  };
}

async function inferRemoteSize(url) {
  const response = await fetch(url);
  if (!response.body || !response.ok) {
    throw new AstroError({
      ...FailedToFetchRemoteImageDimensions,
      message: FailedToFetchRemoteImageDimensions.message(url)
    });
  }
  const reader = response.body.getReader();
  let done, value;
  let accumulatedChunks = new Uint8Array();
  while (!done) {
    const readResult = await reader.read();
    done = readResult.done;
    if (done) break;
    if (readResult.value) {
      value = readResult.value;
      let tmp = new Uint8Array(accumulatedChunks.length + value.length);
      tmp.set(accumulatedChunks, 0);
      tmp.set(value, accumulatedChunks.length);
      accumulatedChunks = tmp;
      try {
        const dimensions = await imageMetadata(accumulatedChunks, url);
        if (dimensions) {
          await reader.cancel();
          return dimensions;
        }
      } catch {
      }
    }
  }
  throw new AstroError({
    ...NoImageMetadata,
    message: NoImageMetadata.message(url)
  });
}

async function getConfiguredImageService() {
  if (!globalThis?.astroAsset?.imageService) {
    const { default: service } = await import(
      // @ts-expect-error
      './sharp_B6TFvzgC.mjs'
    ).catch((e) => {
      const error = new AstroError(InvalidImageService);
      error.cause = e;
      throw error;
    });
    if (!globalThis.astroAsset) globalThis.astroAsset = {};
    globalThis.astroAsset.imageService = service;
    return service;
  }
  return globalThis.astroAsset.imageService;
}
async function getImage$1(options, imageConfig) {
  if (!options || typeof options !== "object") {
    throw new AstroError({
      ...ExpectedImageOptions,
      message: ExpectedImageOptions.message(JSON.stringify(options))
    });
  }
  if (typeof options.src === "undefined") {
    throw new AstroError({
      ...ExpectedImage,
      message: ExpectedImage.message(
        options.src,
        "undefined",
        JSON.stringify(options)
      )
    });
  }
  if (isImageMetadata(options)) {
    throw new AstroError(ExpectedNotESMImage);
  }
  const service = await getConfiguredImageService();
  const resolvedOptions = {
    ...options,
    src: await resolveSrc(options.src)
  };
  let originalWidth;
  let originalHeight;
  if (options.inferSize && isRemoteImage(resolvedOptions.src) && isRemotePath(resolvedOptions.src)) {
    const result = await inferRemoteSize(resolvedOptions.src);
    resolvedOptions.width ??= result.width;
    resolvedOptions.height ??= result.height;
    originalWidth = result.width;
    originalHeight = result.height;
    delete resolvedOptions.inferSize;
  }
  const originalFilePath = isESMImportedImage(resolvedOptions.src) ? resolvedOptions.src.fsPath : void 0;
  const clonedSrc = isESMImportedImage(resolvedOptions.src) ? (
    // @ts-expect-error - clone is a private, hidden prop
    resolvedOptions.src.clone ?? resolvedOptions.src
  ) : resolvedOptions.src;
  if (isESMImportedImage(clonedSrc)) {
    originalWidth = clonedSrc.width;
    originalHeight = clonedSrc.height;
  }
  if (originalWidth && originalHeight) {
    const aspectRatio = originalWidth / originalHeight;
    if (resolvedOptions.height && !resolvedOptions.width) {
      resolvedOptions.width = Math.round(resolvedOptions.height * aspectRatio);
    } else if (resolvedOptions.width && !resolvedOptions.height) {
      resolvedOptions.height = Math.round(resolvedOptions.width / aspectRatio);
    } else if (!resolvedOptions.width && !resolvedOptions.height) {
      resolvedOptions.width = originalWidth;
      resolvedOptions.height = originalHeight;
    }
  }
  resolvedOptions.src = clonedSrc;
  const layout = options.layout ?? imageConfig.layout ?? "none";
  if (resolvedOptions.priority) {
    resolvedOptions.loading ??= "eager";
    resolvedOptions.decoding ??= "sync";
    resolvedOptions.fetchpriority ??= "high";
    delete resolvedOptions.priority;
  } else {
    resolvedOptions.loading ??= "lazy";
    resolvedOptions.decoding ??= "async";
    resolvedOptions.fetchpriority ??= "auto";
  }
  if (layout !== "none") {
    resolvedOptions.widths ||= getWidths({
      width: resolvedOptions.width,
      layout,
      originalWidth,
      breakpoints: imageConfig.breakpoints?.length ? imageConfig.breakpoints : isLocalService(service) ? LIMITED_RESOLUTIONS : DEFAULT_RESOLUTIONS
    });
    resolvedOptions.sizes ||= getSizesAttribute({ width: resolvedOptions.width, layout });
    delete resolvedOptions.densities;
    resolvedOptions.style = addCSSVarsToStyle(
      {
        fit: cssFitValues.includes(resolvedOptions.fit ?? "") && resolvedOptions.fit,
        pos: resolvedOptions.position
      },
      resolvedOptions.style
    );
    resolvedOptions["data-astro-image"] = layout;
  }
  const validatedOptions = service.validateOptions ? await service.validateOptions(resolvedOptions, imageConfig) : resolvedOptions;
  const srcSetTransforms = service.getSrcSet ? await service.getSrcSet(validatedOptions, imageConfig) : [];
  let imageURL = await service.getURL(validatedOptions, imageConfig);
  const matchesValidatedTransform = (transform) => transform.width === validatedOptions.width && transform.height === validatedOptions.height && transform.format === validatedOptions.format;
  let srcSets = await Promise.all(
    srcSetTransforms.map(async (srcSet) => {
      return {
        transform: srcSet.transform,
        url: matchesValidatedTransform(srcSet.transform) ? imageURL : await service.getURL(srcSet.transform, imageConfig),
        descriptor: srcSet.descriptor,
        attributes: srcSet.attributes
      };
    })
  );
  if (isLocalService(service) && globalThis.astroAsset.addStaticImage && !(isRemoteImage(validatedOptions.src) && imageURL === validatedOptions.src)) {
    const propsToHash = service.propertiesToHash ?? DEFAULT_HASH_PROPS;
    imageURL = globalThis.astroAsset.addStaticImage(
      validatedOptions,
      propsToHash,
      originalFilePath
    );
    srcSets = srcSetTransforms.map((srcSet) => {
      return {
        transform: srcSet.transform,
        url: matchesValidatedTransform(srcSet.transform) ? imageURL : globalThis.astroAsset.addStaticImage(srcSet.transform, propsToHash, originalFilePath),
        descriptor: srcSet.descriptor,
        attributes: srcSet.attributes
      };
    });
  }
  return {
    rawOptions: resolvedOptions,
    options: validatedOptions,
    src: imageURL,
    srcSet: {
      values: srcSets,
      attribute: srcSets.map((srcSet) => `${srcSet.url} ${srcSet.descriptor}`).join(", ")
    },
    attributes: service.getHTMLAttributes !== void 0 ? await service.getHTMLAttributes(validatedOptions, imageConfig) : {}
  };
}

const $$Astro$6 = createAstro();
const $$Image = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$6, $$props, $$slots);
  Astro2.self = $$Image;
  const props = Astro2.props;
  if (props.alt === void 0 || props.alt === null) {
    throw new AstroError(ImageMissingAlt);
  }
  if (typeof props.width === "string") {
    props.width = parseInt(props.width);
  }
  if (typeof props.height === "string") {
    props.height = parseInt(props.height);
  }
  const layout = props.layout ?? imageConfig.layout ?? "none";
  if (layout !== "none") {
    props.layout ??= imageConfig.layout;
    props.fit ??= imageConfig.objectFit ?? "cover";
    props.position ??= imageConfig.objectPosition ?? "center";
  }
  const image = await getImage(props);
  const additionalAttributes = {};
  if (image.srcSet.values.length > 0) {
    additionalAttributes.srcset = image.srcSet.attribute;
  }
  const { class: className, ...attributes } = { ...additionalAttributes, ...image.attributes };
  return renderTemplate`${maybeRenderHead()}<img${addAttribute(image.src, "src")}${spreadAttributes(attributes)}${addAttribute(className, "class")}>`;
}, "C:/Users/aser1/Desktop/VEON/yasiam/site/node_modules/astro/components/Image.astro", void 0);

const $$Astro$5 = createAstro();
const $$Picture = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$5, $$props, $$slots);
  Astro2.self = $$Picture;
  const defaultFormats = ["webp"];
  const defaultFallbackFormat = "png";
  const specialFormatsFallback = ["gif", "svg", "jpg", "jpeg"];
  const { formats = defaultFormats, pictureAttributes = {}, fallbackFormat, ...props } = Astro2.props;
  if (props.alt === void 0 || props.alt === null) {
    throw new AstroError(ImageMissingAlt);
  }
  const scopedStyleClass = props.class?.match(/\bastro-\w{8}\b/)?.[0];
  if (scopedStyleClass) {
    if (pictureAttributes.class) {
      pictureAttributes.class = `${pictureAttributes.class} ${scopedStyleClass}`;
    } else {
      pictureAttributes.class = scopedStyleClass;
    }
  }
  const layout = props.layout ?? imageConfig.layout ?? "none";
  const useResponsive = layout !== "none";
  if (useResponsive) {
    props.layout ??= imageConfig.layout;
    props.fit ??= imageConfig.objectFit ?? "cover";
    props.position ??= imageConfig.objectPosition ?? "center";
  }
  for (const key in props) {
    if (key.startsWith("data-astro-cid")) {
      pictureAttributes[key] = props[key];
    }
  }
  const originalSrc = await resolveSrc(props.src);
  const optimizedImages = await Promise.all(
    formats.map(
      async (format) => await getImage({
        ...props,
        src: originalSrc,
        format,
        widths: props.widths,
        densities: props.densities
      })
    )
  );
  let resultFallbackFormat = fallbackFormat ?? defaultFallbackFormat;
  if (!fallbackFormat && isESMImportedImage(originalSrc) && specialFormatsFallback.includes(originalSrc.format)) {
    resultFallbackFormat = originalSrc.format;
  }
  const fallbackImage = await getImage({
    ...props,
    format: resultFallbackFormat,
    widths: props.widths,
    densities: props.densities
  });
  const imgAdditionalAttributes = {};
  const sourceAdditionalAttributes = {};
  if (props.sizes) {
    sourceAdditionalAttributes.sizes = props.sizes;
  }
  if (fallbackImage.srcSet.values.length > 0) {
    imgAdditionalAttributes.srcset = fallbackImage.srcSet.attribute;
  }
  const { class: className, ...attributes } = {
    ...imgAdditionalAttributes,
    ...fallbackImage.attributes
  };
  return renderTemplate`${maybeRenderHead()}<picture${spreadAttributes(pictureAttributes)}> ${Object.entries(optimizedImages).map(([_, image]) => {
    const srcsetAttribute = props.densities || !props.densities && !props.widths && !useResponsive ? `${image.src}${image.srcSet.values.length > 0 ? ", " + image.srcSet.attribute : ""}` : image.srcSet.attribute;
    return renderTemplate`<source${addAttribute(srcsetAttribute, "srcset")}${addAttribute(mime.lookup(image.options.format ?? image.src) ?? `image/${image.options.format}`, "type")}${spreadAttributes(sourceAdditionalAttributes)}>`;
  })}  <img${addAttribute(fallbackImage.src, "src")}${spreadAttributes(attributes)}${addAttribute(className, "class")}> </picture>`;
}, "C:/Users/aser1/Desktop/VEON/yasiam/site/node_modules/astro/components/Picture.astro", void 0);

const fontsMod = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null
}, Symbol.toStringTag, { value: 'Module' }));

const $$Astro$4 = createAstro();
const $$Font = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$4, $$props, $$slots);
  Astro2.self = $$Font;
  const { internalConsumableMap } = fontsMod;
  if (!internalConsumableMap) {
    throw new AstroError(ExperimentalFontsNotEnabled);
  }
  const { cssVariable, preload = false } = Astro2.props;
  const data = internalConsumableMap.get(cssVariable);
  if (!data) {
    throw new AstroError({
      ...FontFamilyNotFound,
      message: FontFamilyNotFound.message(cssVariable)
    });
  }
  return renderTemplate`${preload && data.preloadData.map(({ url, type }) => renderTemplate`<link rel="preload"${addAttribute(url, "href")} as="font"${addAttribute(`font/${type}`, "type")} crossorigin>`)}<style>${unescapeHTML(data.css)}</style>`;
}, "C:/Users/aser1/Desktop/VEON/yasiam/site/node_modules/astro/components/Font.astro", void 0);

const imageConfig = {"endpoint":{"route":"/_image"},"service":{"entrypoint":"astro/assets/services/sharp","config":{}},"domains":[],"remotePatterns":[],"responsiveStyles":false};
							const getImage = async (options) => await getImage$1(options, imageConfig);

const logo = new Proxy({"src":"/C:/Program%20Files/Git/veon-demo-yasiam/_astro/logo-yasiam.Me6VpZTY.png","width":1318,"height":398,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/aser1/Desktop/VEON/yasiam/site/src/assets/logo-yasiam.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/aser1/Desktop/VEON/yasiam/site/src/assets/logo-yasiam.png");
							return target[name];
						}
					});

const $$Astro$3 = createAstro();
const $$Icon = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$3, $$props, $$slots);
  Astro2.self = $$Icon;
  const { name, size = 20 } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<svg class="icon"${addAttribute(size, "width")}${addAttribute(size, "height")} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"> ${name === "phone" && renderTemplate`<path d="M5 4h3.2l1.6 4-2.1 1.3a11 11 0 0 0 7 7l1.3-2.1 4 1.6V19a1.9 1.9 0 0 1-2 1.9A16.5 16.5 0 0 1 3.1 6 1.9 1.9 0 0 1 5 4z"></path>`} ${name === "telegram" && renderTemplate`<path d="M21 4 3.5 10.8c-.8.3-.8 1.4 0 1.7l4.3 1.5 1.6 5.1c.2.7 1.1.9 1.6.4l2.4-2.3 4.3 3.2c.6.4 1.4.1 1.6-.6L22 5.2c.2-.8-.4-1.4-1-1.2zM7.8 14l9.7-6.5-7 7.5"></path>`} ${name === "instagram" && renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result2) => renderTemplate`<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"></rect><circle cx="12" cy="12" r="4"></circle><path d="M17.3 6.7h.01"></path>` })}`} ${name === "facebook" && renderTemplate`<path d="M14 21v-7.5h2.6l.4-3H14V8.7c0-.9.3-1.5 1.6-1.5H17V4.5a19 19 0 0 0-2.2-.1c-2.2 0-3.7 1.3-3.7 3.8v2.3H8.5v3h2.6V21"></path>`} ${name === "route" && renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result2) => renderTemplate`<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"></path><circle cx="12" cy="10" r="2.3"></circle>` })}`} ${name === "menu" && renderTemplate`<path d="M4 7h16M4 12h16M4 17h16"></path>`} ${name === "close" && renderTemplate`<path d="M6 6l12 12M18 6 6 18"></path>`} ${name === "arrow" && renderTemplate`<path d="M5 12h14M13 6l6 6-6 6"></path>`} </svg>`;
}, "C:/Users/aser1/Desktop/VEON/yasiam/site/src/components/Icon.astro", void 0);

const PHONE_DISPLAY = "+38 (099) 558 55 77";
const PHONE_HREF = "tel:+380995585577";
const TELEGRAM = "https://t.me/+380995585577";
const INSTAGRAM = "https://www.instagram.com/ya.syam.uz/";
const FACEBOOK = "https://www.facebook.com/yasyamsyam/";
const NOTE = "Розділ у розробці";
const maps = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
const LOCATIONS = [
  {
    id: "petefi",
    short: "Петефі, 28",
    street: "пл. Петефі, 28",
    hours: [
      { label: "Садок", value: "9:00–18:00" },
      { label: "Міні садок", value: "9:00–13:00" }
    ],
    programs: ["mini", "povnyi", "yasla", "nulovyi"],
    map: maps("Ужгород, площа Петефі, 28")
  },
  {
    id: "bohomoltsia",
    short: "Богомольця, 20",
    street: "вул. Богомольця, 20",
    hours: [{ label: "Садок", value: "9:00–18:00" }],
    programs: ["povnyi", "yasla", "nulovyi"],
    map: maps("Ужгород, вулиця Богомольця, 20")
  },
  {
    id: "korytnianska",
    short: "Коритнянська, 8А",
    street: "вул. Коритнянська, 8А",
    hours: [{ label: "Садок", value: "9:00–18:00" }],
    programs: ["povnyi", "yasla", "nulovyi"],
    map: maps("Ужгород, вулиця Коритнянська, 8А")
  }
];
const PROGRAMS = [
  {
    id: "yasla",
    name: "Ясельна група",
    short: "Ясла",
    figure: "з 1,5 року",
    figureNote: "адаптація малюків",
    meals: "5-разове",
    where: ["petefi", "bohomoltsia", "korytnianska"],
    items: ["Ритуали догляду", "Медична сестра та тьютори", "Адаптація з 1,5 року"]
  },
  {
    id: "mini",
    name: "Міні садок",
    short: "Міні садок",
    figure: "9:00–13:00",
    figureNote: "неповний день",
    meals: "3-разове",
    where: ["petefi"],
    items: ["Сон і прогулянки", "Творчі майстерні", "Заняття зі спеціалістами", "Психологічний супровід"]
  },
  {
    id: "povnyi",
    name: "Садок повного дня",
    short: "Повний день",
    figure: "9:00–18:00",
    figureNote: "повний день",
    meals: "5-разове",
    where: ["petefi", "bohomoltsia", "korytnianska"],
    items: ["Профільні заняття і гуртки", "Відеоспостереження 24/7"]
  },
  {
    id: "nulovyi",
    name: "0 клас",
    short: "0 клас",
    figure: "9:30–18:00",
    figureNote: "перед школою",
    meals: "4-разове",
    where: ["petefi", "bohomoltsia", "korytnianska"],
    items: ["Поглиблена англійська", "Проєктне навчання", "Споріднена школа ЦО «My School», спільна сімейна знижка"]
  }
];
const locById = (id) => LOCATIONS.find((l) => l.id === id);
const progById = (id) => PROGRAMS.find((p) => p.id === id);
const TARIFFS = [
  { id: "friend", name: "Friend", term: "до 1 року разом", a: "18 500", b: "16 000" },
  { id: "old", name: "Old friend", term: "1–3 роки разом", a: "17 500", b: "15 000" },
  { id: "family", name: "Family", term: "понад 3 роки разом", a: "16 000", b: "14 000" }
];
const DISCOUNTS = [
  "Діти військовослужбовців",
  "Двоє і більше дітей з однієї сім'ї (ПЗДО «Я Сям» та/або ЦО «My School»)",
  "Діти з інвалідністю",
  "Статус матері-одиначки"
];
const ACTIVITIES = [
  { title: "Рух", items: ["Карате шидокан", "Сучасні танці"] },
  { title: "Мистецтво", items: ["Вокал і фортепіано", "Арт-мікс"] },
  { title: "Розвиток", items: ["Робототехніка", "Наукові заняття", "Шахи", "Англійська", "Логоритміка"] },
  { title: "Підготовка до школи", items: ["Підготовка до школи (2 роки)", "Експрес-підготовка"] },
  { title: "Вихідні", items: ["«Субота разом»", "Садок вихідного дня"] },
  { title: "Спеціалісти", items: ["Логопед", "Дефектолог", "Психолог"] }
];
const NAV = [
  { href: "#programy", label: "Програми" },
  { href: "#lokatsii", label: "Локації" },
  { href: "#vartist", label: "Вартість" },
  { href: "#pro-nas", label: "Про нас" },
  { href: "#kontakty", label: "Контакти" }
];

const $$Header = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<header id="header" class="site-header" data-header> <div class="container site-header__row"> <a class="site-header__logo" href="#top" aria-label="Я Сям, на початок сторінки"> ${renderComponent($$result, "Image", $$Image, { "src": logo, "alt": "\u042F \u0421\u044F\u043C", "width": 146, "height": 44, "widths": [146, 292], "sizes": "146px", "loading": "eager", "format": "webp" })} </a> <nav class="site-nav" aria-label="Розділи сторінки" data-rec="R-002"> <ul> ${NAV.map((n) => renderTemplate`<li><a${addAttribute(n.href, "href")}>${n.label}</a></li>`)} </ul> </nav> <div class="site-header__actions"> <a class="site-header__phone"${addAttribute(PHONE_HREF, "href")}>${PHONE_DISPLAY}</a> <a class="btn btn--primary btn--compact"${addAttribute(TELEGRAM, "href")} target="_blank" rel="noopener">${renderComponent($$result, "Icon", $$Icon, { "name": "telegram" })}<span>Написати в Telegram</span></a> </div> <div class="site-header__mobile" data-rec="R-003"> <a class="icon-btn"${addAttribute(PHONE_HREF, "href")}${addAttribute(`\u0417\u0430\u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0443\u0432\u0430\u0442\u0438: ${PHONE_DISPLAY}`, "aria-label")}>${renderComponent($$result, "Icon", $$Icon, { "name": "phone", "size": 22 })}</a> <button class="icon-btn icon-btn--menu" type="button" aria-expanded="false" aria-controls="menu" data-menu-toggle aria-label="Меню"><span class="i-open">${renderComponent($$result, "Icon", $$Icon, { "name": "menu", "size": 22 })}</span><span class="i-close">${renderComponent($$result, "Icon", $$Icon, { "name": "close", "size": 22 })}</span></button> </div> </div> <div class="menu" id="menu" data-menu> <div class="container menu__inner"> <nav aria-label="Меню"> <ul class="menu__list"> ${NAV.map((n) => renderTemplate`<li><a${addAttribute(n.href, "href")} data-menu-link>${n.label}</a></li>`)} </ul> </nav> <ul class="menu__channels" aria-label="Зв'язатися"> <li><a class="btn btn--primary"${addAttribute(PHONE_HREF, "href")}>${renderComponent($$result, "Icon", $$Icon, { "name": "phone" })}<span>Зателефонувати</span></a></li> <li><a class="btn btn--primary"${addAttribute(TELEGRAM, "href")} target="_blank" rel="noopener">${renderComponent($$result, "Icon", $$Icon, { "name": "telegram" })}<span>Написати в Telegram</span></a></li> <li><a class="btn btn--secondary"${addAttribute(INSTAGRAM, "href")} target="_blank" rel="noopener">${renderComponent($$result, "Icon", $$Icon, { "name": "instagram" })}<span>Instagram</span></a></li> <li><a class="btn btn--secondary"${addAttribute(FACEBOOK, "href")} target="_blank" rel="noopener">${renderComponent($$result, "Icon", $$Icon, { "name": "facebook" })}<span>Facebook</span></a></li> </ul> </div> </div> </header>`;
}, "C:/Users/aser1/Desktop/VEON/yasiam/site/src/components/Header.astro", void 0);

const hero = new Proxy({"src":"/C:/Program%20Files/Git/veon-demo-yasiam/_astro/hero.Bzf4KUsT.jpg","width":1600,"height":1067,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/aser1/Desktop/VEON/yasiam/site/src/assets/photos/hero.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/aser1/Desktop/VEON/yasiam/site/src/assets/photos/hero.jpg");
							return target[name];
						}
					});

const $$Astro$2 = createAstro();
const $$LocMark = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$2, $$props, $$slots);
  Astro2.self = $$LocMark;
  const { id, size = "m", ring = false } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<span${addAttribute(["loc-mark", `loc-mark--${size}`, { "loc-mark--ring": ring }], "class:list")}${addAttribute(`--loc: var(--color-loc-${id})`, "style")} aria-hidden="true"></span>`;
}, "C:/Users/aser1/Desktop/VEON/yasiam/site/src/components/LocMark.astro", void 0);

const $$Astro$1 = createAstro();
const $$Stroke = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$Stroke;
  const { id, variant = 1 } = Astro2.props;
  const paths = {
    1: "M3 9c22-4 46-6 70-5s52 3 76 1 34-3 48-2",
    2: "M3 8c18-3 40-5 66-3s56 4 80 2 30-2 48-1",
    3: "M3 10c26-5 50-6 74-4s48 3 72 0 28-2 48-1"
  };
  return renderTemplate`${maybeRenderHead()}<svg class="stroke" data-stroke viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true" focusable="false"${addAttribute(`--loc: var(--color-loc-${id})`, "style")}> <path${addAttribute(paths[variant], "d")}></path> </svg>`;
}, "C:/Users/aser1/Desktop/VEON/yasiam/site/src/components/Stroke.astro", void 0);

const $$Hero = createComponent(($$result, $$props, $$slots) => {
  const order = ["yasla", "povnyi", "mini", "nulovyi"];
  const progs = order.map((id) => PROGRAMS.find((p) => p.id === id));
  return renderTemplate`${maybeRenderHead()}<section id="top" class="hero" data-rec="R-001,SEO-R001" aria-labelledby="hero-title"> <div class="container hero__grid"> <h1 id="hero-title" class="hero__title">Приватний садочок в Ужгороді, куди дитина хоче повертатися щодня</h1> <div class="hero__panel"> <ul class="hero__programs" aria-label="Програми"> ${progs.map((p) => renderTemplate`<li> <a href="#programy"${addAttribute(p.id, "data-prog-link")}> <span class="hero__prog-name">${p.short}</span> <span class="hero__prog-fig">${p.figure}</span> </a> </li>`)} </ul> <div class="hero__actions"> <a class="btn btn--primary"${addAttribute(PHONE_HREF, "href")}>${renderComponent($$result, "Icon", $$Icon, { "name": "phone" })}<span>Зателефонувати</span></a> <a class="btn btn--primary"${addAttribute(TELEGRAM, "href")} target="_blank" rel="noopener">${renderComponent($$result, "Icon", $$Icon, { "name": "telegram" })}<span>Написати в Telegram</span></a> </div> <ul class="hero__places" aria-label="Три адреси"> ${LOCATIONS.map((l, i) => renderTemplate`<li> <a${addAttribute(`#loc-${l.id}`, "href")} class="hero__place"> ${renderComponent($$result, "LocMark", $$LocMark, { "id": l.id })} <span class="hero__place-text"> <span class="hero__place-street">${l.street}</span> <span class="hero__place-hours">${l.hours.map((h) => `${h.label.toLowerCase()} ${h.value}`).join(", ")}</span> </span> ${renderComponent($$result, "Stroke", $$Stroke, { "id": l.id, "variant": i + 1 })} </a> </li>`)} </ul> </div> <figure class="hero__photo"> ${renderComponent($$result, "Picture", $$Picture, { "src": hero, "formats": ["avif", "webp"], "fallbackFormat": "jpg", "widths": [480, 760, 1040, 1520], "sizes": "(min-width: 60rem) 700px, 100vw", "alt": "\u0414\u0456\u0442\u0438 \u0442\u0430 \u0432\u0438\u0445\u043E\u0432\u0430\u0442\u0435\u043B\u0456 \u0431\u0456\u043B\u044F \u0432\u0445\u043E\u0434\u0443 \u0432 \u0441\u0430\u0434\u043E\u0447\u043E\u043A \u043F\u0456\u0434 \u0432\u0438\u0432\u0456\u0441\u043A\u043E\u044E \xAB\u042F \u0421\u044F\u043C\xBB", "loading": "eager", "fetchpriority": "high", "data-rec": "R-011" })} </figure> </div> </section>`;
}, "C:/Users/aser1/Desktop/VEON/yasiam/site/src/components/Hero.astro", void 0);

const $$Astro = createAstro();
const $$FutureLink = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$FutureLink;
  const { note, class: cls } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<span${addAttribute(["future-link", cls], "class:list")} role="link" aria-disabled="true" tabindex="0"> ${renderSlot($$result, $$slots["default"])} <span class="future-link__note" aria-hidden="true">${note}</span> <span class="visually-hidden">(${note})</span> </span>`;
}, "C:/Users/aser1/Desktop/VEON/yasiam/site/src/components/FutureLink.astro", void 0);

const $$Programs = createComponent(($$result, $$props, $$slots) => {
  const order = ["yasla", "mini", "povnyi", "nulovyi"];
  const progs = order.map((id) => PROGRAMS.find((p) => p.id === id));
  const rows = ["\u0413\u043E\u0434\u0438\u043D\u0438 \u0456 \u0432\u0456\u043A", "\u0425\u0430\u0440\u0447\u0443\u0432\u0430\u043D\u043D\u044F", "\u0414\u0435", "\u0429\u043E \u0432\u0445\u043E\u0434\u0438\u0442\u044C", ""];
  return renderTemplate`${maybeRenderHead()}<section id="programy" class="section programs" data-rec="R-004" aria-labelledby="programy-title"> <div class="container"> <div class="section-head"> <h2 id="programy-title" class="section-title">Програми: ясла, міні садок, повний день і 0 клас</h2> </div> <div class="seg" role="group" aria-label="Оберіть програму" data-switch="prog"> ${progs.map((p, i) => renderTemplate`<button type="button" class="seg__btn"${addAttribute(i === 0 ? "true" : "false", "aria-pressed")}${addAttribute(p.id, "data-switch-btn")}${addAttribute(`prog-${p.id}`, "aria-controls")}>${p.short}</button>`)} </div> <div class="compare" data-switch-area="prog"> <div class="compare__labels" aria-hidden="true"> <span></span> ${rows.map((r) => renderTemplate`<span>${r}</span>`)} </div> ${progs.map((p, i) => renderTemplate`<article${addAttribute(["compare__col", { "is-active": i === 0 }], "class:list")}${addAttribute(`prog-${p.id}`, "id")}${addAttribute(p.id, "data-switch-panel")}${addAttribute(`prog-${p.id}-title`, "aria-labelledby")}> <h3${addAttribute(`prog-${p.id}-title`, "id")} class="compare__name">${p.name}</h3> <div class="compare__cell compare__cell--fig"> <span class="compare__label">Години і вік</span> <span class="compare__fig">${p.figure}</span> <span class="compare__fig-note">${p.figureNote}</span> </div> <div class="compare__cell"> <span class="compare__label">Харчування</span> <span>${p.meals} харчування</span> </div> <div class="compare__cell"> <span class="compare__label">Де</span> <ul class="compare__where"> ${p.where.map((id) => {
    const l = locById(id);
    return renderTemplate`<li><a${addAttribute(`#loc-${id}`, "href")}>${renderComponent($$result, "LocMark", $$LocMark, { "id": id, "size": "s" })}${l.short}</a></li>`;
  })} </ul> </div> <div class="compare__cell"> <span class="compare__label">Що входить</span> <ul class="compare__items"> ${p.items.map((it) => renderTemplate`<li>${it}</li>`)} </ul> </div> <div class="compare__cell compare__cell--act"> <a class="btn btn--secondary"${addAttribute(TELEGRAM, "href")} target="_blank" rel="noopener">${renderComponent($$result, "Icon", $$Icon, { "name": "telegram" })}<span>Запитати про місце</span></a> ${renderComponent($$result, "FutureLink", $$FutureLink, { "note": NOTE, "class": "future" }, { "default": ($$result2) => renderTemplate`Детальніше про програму` })} </div> </article>`)} </div> </div> </section>`;
}, "C:/Users/aser1/Desktop/VEON/yasiam/site/src/components/Programs.astro", void 0);

const petefi = new Proxy({"src":"/C:/Program%20Files/Git/veon-demo-yasiam/_astro/loc-petefi.Cyq-2lnk.jpg","width":1333,"height":2000,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/aser1/Desktop/VEON/yasiam/site/src/assets/photos/loc-petefi.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/aser1/Desktop/VEON/yasiam/site/src/assets/photos/loc-petefi.jpg");
							return target[name];
						}
					});

const bohomoltsia = new Proxy({"src":"/C:/Program%20Files/Git/veon-demo-yasiam/_astro/loc-bohomoltsia.DyfxeCsd.jpg","width":1600,"height":1200,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/aser1/Desktop/VEON/yasiam/site/src/assets/photos/loc-bohomoltsia.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/aser1/Desktop/VEON/yasiam/site/src/assets/photos/loc-bohomoltsia.jpg");
							return target[name];
						}
					});

const korytnianska = new Proxy({"src":"/C:/Program%20Files/Git/veon-demo-yasiam/_astro/loc-korytnianska.CTkdlzHF.jpg","width":1500,"height":2000,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/aser1/Desktop/VEON/yasiam/site/src/assets/photos/loc-korytnianska.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/aser1/Desktop/VEON/yasiam/site/src/assets/photos/loc-korytnianska.jpg");
							return target[name];
						}
					});

const $$Locations = createComponent(($$result, $$props, $$slots) => {
  const photos = {
    petefi: { src: petefi, alt: "\u0411\u0443\u0434\u0438\u043D\u043E\u043A \u043D\u0430 \u043F\u043B\u043E\u0449\u0456 \u041F\u0435\u0442\u0435\u0444\u0456, 28: \u0436\u043E\u0432\u0442\u0438\u0439 \u0444\u0430\u0441\u0430\u0434 \u0437\u0430 \u043A\u0432\u0456\u0442\u0443\u0447\u0438\u043C \u043A\u0430\u0448\u0442\u0430\u043D\u043E\u043C" },
    bohomoltsia: { src: bohomoltsia, alt: "\u0414\u0432\u043E\u043F\u043E\u0432\u0435\u0440\u0445\u043E\u0432\u0430 \u0431\u0443\u0434\u0456\u0432\u043B\u044F \u0441\u0430\u0434\u043E\u0447\u043A\u0430 \u043D\u0430 \u0432\u0443\u043B\u0438\u0446\u0456 \u0411\u043E\u0433\u043E\u043C\u043E\u043B\u044C\u0446\u044F, 20 \u0437 \u0432\u0438\u0432\u0456\u0441\u043A\u043E\u044E \xAB\u042F \u0421\u044F\u043C\xBB \u0456 \u043E\u0433\u043E\u0440\u043E\u0434\u0436\u0435\u043D\u0438\u043C \u043F\u043E\u0434\u0432\u0456\u0440'\u044F\u043C" },
    korytnianska: { src: korytnianska, alt: "\u0411\u0443\u0434\u0456\u0432\u043B\u044F \u043D\u0430 \u0432\u0443\u043B\u0438\u0446\u0456 \u041A\u043E\u0440\u0438\u0442\u043D\u044F\u043D\u0441\u044C\u043A\u0456\u0439, 8\u0410 \u0437 \u0432\u0438\u0432\u0456\u0441\u043A\u0430\u043C\u0438 \xAB\u042F \u0421\u044F\u043C, \u0441\u0430\u0434\u043E\u043A\xBB \u0456 \xABmyschool, \u0448\u043A\u043E\u043B\u0430\xBB" }
  };
  return renderTemplate`${maybeRenderHead()}<section id="lokatsii" class="section places" data-rec="R-004" aria-labelledby="lokatsii-title"> <div class="container"> <div class="section-head section-head--split"> <h2 id="lokatsii-title" class="section-title">Три адреси в Ужгороді</h2> <p class="section-lead">Власні майданчики та кухня в кожному садочку.</p> </div> <ol class="places__list"> ${LOCATIONS.map((l, i) => renderTemplate`<li class="place"${addAttribute(`loc-${l.id}`, "id")}${addAttribute(`--loc: var(--color-loc-${l.id})`, "style")}> <div class="place__head"> <h3 class="place__title"><span class="place__prefix">${l.street.replace(l.short, "").trim()}</span> ${l.short}</h3> ${renderComponent($$result, "Stroke", $$Stroke, { "id": l.id, "variant": i + 1 })} </div> <figure class="place__photo"> ${renderComponent($$result, "Picture", $$Picture, { "src": photos[l.id].src, "formats": ["avif", "webp"], "fallbackFormat": "jpg", "widths": [400, 640, 960], "sizes": "(min-width: 60rem) 400px, 100vw", "alt": photos[l.id].alt, "loading": "lazy", "decoding": "async" })} </figure> <div class="place__facts"> <dl class="place__hours"> ${l.hours.map((h) => renderTemplate`<div><dt>${h.label}</dt><dd>${h.value}</dd></div>`)} </dl> <p class="place__progs"><span class="muted">Тут:</span> ${l.programs.map((id) => progById(id).short.toLowerCase()).join(", ")}</p> <div class="place__actions"> <a class="btn btn--secondary"${addAttribute(l.map, "href")} target="_blank" rel="noopener">${renderComponent($$result, "Icon", $$Icon, { "name": "route" })}<span>Маршрут</span></a> <a class="btn btn--primary"${addAttribute(PHONE_HREF, "href")}>${renderComponent($$result, "Icon", $$Icon, { "name": "phone" })}<span>Зателефонувати</span></a> </div> ${renderComponent($$result, "FutureLink", $$FutureLink, { "note": NOTE, "class": "future" }, { "default": ($$result2) => renderTemplate`Сторінка локації` })} </div> </li>`)} </ol> </div> </section>`;
}, "C:/Users/aser1/Desktop/VEON/yasiam/site/src/components/Locations.astro", void 0);

const $$Pricing = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<section id="vartist" class="section pricing" data-rec="R-005,S-R103,SEO-R004" aria-labelledby="vartist-title"> <div class="container pricing__grid"> <div class="pricing__head"> <h2 id="vartist-title" class="section-title">Вартість і знижки</h2> <p class="hand-quote">час разом = довіра, а довіра = приємні умови</p> <p class="pricing__intro">Ми цінуємо довготривалі стосунки, тому чим довше ви з нами, тим вигідніші умови отримує ваша родина.</p> <a class="btn btn--primary"${addAttribute(TELEGRAM, "href")} target="_blank" rel="noopener">${renderComponent($$result, "Icon", $$Icon, { "name": "telegram" })}<span>Уточнити вартість</span></a> </div> <div class="pricing__body"> <div class="seg seg--addr" role="group" aria-label="Оберіть адресу" data-switch="price"> <button type="button" class="seg__btn" aria-pressed="true" data-switch-btn="bohomoltsia" data-switch-value="a">${renderComponent($$result, "LocMark", $$LocMark, { "id": "bohomoltsia", "size": "s" })}Богомольця</button> <button type="button" class="seg__btn" aria-pressed="false" data-switch-btn="korytnianska" data-switch-value="a">${renderComponent($$result, "LocMark", $$LocMark, { "id": "korytnianska", "size": "s" })}Коритнянська</button> <button type="button" class="seg__btn" aria-pressed="false" data-switch-btn="petefi" data-switch-value="b">${renderComponent($$result, "LocMark", $$LocMark, { "id": "petefi", "size": "s" })}Петефі</button> </div> <div class="price-table" data-switch-area="price" data-active="a"> <table> <caption>Вартість на місяць, за прайсом садочка</caption> <thead> <tr> <th scope="col">Тариф</th> <th scope="col" class="col-a"><span class="price-table__loc">${renderComponent($$result, "LocMark", $$LocMark, { "id": "bohomoltsia", "size": "s" })}${renderComponent($$result, "LocMark", $$LocMark, { "id": "korytnianska", "size": "s" })}</span>Богомольця, 20 і Коритнянська, 8А</th> <th scope="col" class="col-b"><span class="price-table__loc">${renderComponent($$result, "LocMark", $$LocMark, { "id": "petefi", "size": "s" })}</span>Петефі, 28</th> </tr> </thead> <tbody> ${TARIFFS.map((t) => renderTemplate`<tr${addAttribute({ "is-friend": t.id === "friend" }, "class:list")}> <th scope="row"><span class="price-table__name">${t.name}</span><span class="price-table__term">${t.term}</span></th> <td class="col-a"><span class="num">${t.a}</span> грн</td> <td class="col-b"><span class="num">${t.b}</span> грн</td> </tr>`)} <tr class="price-table__extra"> <th scope="row"><span class="price-table__name">Ясельна група</span><span class="price-table__term">доплата до тарифу</span></th> <td class="col-a"><span class="num">+2 000</span> грн</td> <td class="col-b"><span class="num">+2 000</span> грн</td> </tr> </tbody> </table> </div> </div> <div class="discounts"> <h3 class="discounts__title">Знижка −10 %</h3> <ul> ${DISCOUNTS.map((d) => renderTemplate`<li>${d}</li>`)} </ul> <p class="muted">За підтвердними документами. Знижки не сумуються.</p> </div> </div> </section>`;
}, "C:/Users/aser1/Desktop/VEON/yasiam/site/src/components/Pricing.astro", void 0);

const founders = new Proxy({"src":"/C:/Program%20Files/Git/veon-demo-yasiam/_astro/founders.C_7kTA3p.jpg","width":1333,"height":2000,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/aser1/Desktop/VEON/yasiam/site/src/assets/photos/founders.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/aser1/Desktop/VEON/yasiam/site/src/assets/photos/founders.jpg");
							return target[name];
						}
					});

const $$About = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<section id="pro-nas" class="section about" aria-labelledby="pro-nas-title"> <div class="container about__grid"> <figure class="about__photo"> ${renderComponent($$result, "Picture", $$Picture, { "src": founders, "formats": ["avif", "webp"], "fallbackFormat": "jpg", "widths": [400, 640, 900], "sizes": "(min-width: 60rem) 460px, 100vw", "alt": "\u041D\u0435\u043B\u044F \u0442\u0430 \u0406\u043B\u043B\u044F \u0413\u043E\u043B\u0456\u043D\u0438 \u0431\u0456\u043B\u044F \u0431\u0443\u0434\u0456\u0432\u043B\u0456 \u0441\u0430\u0434\u043E\u0447\u043A\u0430", "loading": "lazy", "decoding": "async" })} <figcaption>Неля та Ілля Голіни, засновники</figcaption> </figure> <div class="about__text"> <h2 id="pro-nas-title" class="section-title">Про нас: Неля та Ілля Голіни</h2> <p class="about__years">10 років разом з дітьми</p> <blockquote class="about__quote"> <p class="about__lead">Ми створили «Я Сям», бо самі були батьками у пошуку:</p> <ul class="hand-lines"> <li>простору без криків і примусу,</li> <li>вихователів із серцем, а не за інструкцією,</li> <li>середовища, де дитина не «має» — а хоче.</li> </ul> </blockquote> <div class="care"> <h3 class="care__title">Хто поруч з дитиною</h3> <dl class="care__list"> <div><dt>Відеоспостереження</dt><dd>24/7 у садку повного дня</dd></div> <div><dt>Медична сестра та тьютори</dt><dd>у ясельній групі</dd></div> <div><dt>Психологічний супровід</dt><dd>у міні садку</dd></div> <div><dt>Спеціалісти</dt><dd>логопед, дефектолог, психолог</dd></div> </dl> </div> </div> </div> </section>`;
}, "C:/Users/aser1/Desktop/VEON/yasiam/site/src/components/About.astro", void 0);

const $$Activities = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<section id="zaniattia" class="section activities" aria-labelledby="zaniattia-title"> <div class="container activities__grid"> <div class="activities__head"> <h2 id="zaniattia-title" class="section-title">Заняття і спеціалісти</h2> <p class="section-lead">Гуртки, підготовка до школи, вихідні та фахівці.</p> </div> <div class="activities__list" data-acts> ${ACTIVITIES.map((g, i) => renderTemplate`<details class="acts" open${addAttribute(i, "data-acts-group")}> <summary><h3 class="acts__title">${g.title}</h3></summary> <ul> ${g.items.map((it) => renderTemplate`<li>${it}</li>`)} </ul> </details>`)} </div> </div> </section>`;
}, "C:/Users/aser1/Desktop/VEON/yasiam/site/src/components/Activities.astro", void 0);

const m1 = new Proxy({"src":"/C:/Program%20Files/Git/veon-demo-yasiam/_astro/media-1.GKmgJnMr.jpg","width":1600,"height":1067,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/aser1/Desktop/VEON/yasiam/site/src/assets/photos/media-1.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/aser1/Desktop/VEON/yasiam/site/src/assets/photos/media-1.jpg");
							return target[name];
						}
					});

const m2 = new Proxy({"src":"/C:/Program%20Files/Git/veon-demo-yasiam/_astro/media-2.DsbAMnSO.jpg","width":1600,"height":1067,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/aser1/Desktop/VEON/yasiam/site/src/assets/photos/media-2.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/aser1/Desktop/VEON/yasiam/site/src/assets/photos/media-2.jpg");
							return target[name];
						}
					});

const m3 = new Proxy({"src":"/C:/Program%20Files/Git/veon-demo-yasiam/_astro/media-3.DBVNg9Jl.jpg","width":1600,"height":1067,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/aser1/Desktop/VEON/yasiam/site/src/assets/photos/media-3.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/aser1/Desktop/VEON/yasiam/site/src/assets/photos/media-3.jpg");
							return target[name];
						}
					});

const m4 = new Proxy({"src":"/C:/Program%20Files/Git/veon-demo-yasiam/_astro/media-4.4X3S1Eaw.jpg","width":1600,"height":1066,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/aser1/Desktop/VEON/yasiam/site/src/assets/photos/media-4.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/aser1/Desktop/VEON/yasiam/site/src/assets/photos/media-4.jpg");
							return target[name];
						}
					});

const m5 = new Proxy({"src":"/C:/Program%20Files/Git/veon-demo-yasiam/_astro/media-5.BSIrQZEi.jpg","width":1600,"height":1067,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/aser1/Desktop/VEON/yasiam/site/src/assets/photos/media-5.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/aser1/Desktop/VEON/yasiam/site/src/assets/photos/media-5.jpg");
							return target[name];
						}
					});

const m6 = new Proxy({"src":"/C:/Program%20Files/Git/veon-demo-yasiam/_astro/media-6.BEFy8JXf.jpg","width":1600,"height":1067,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/aser1/Desktop/VEON/yasiam/site/src/assets/photos/media-6.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/aser1/Desktop/VEON/yasiam/site/src/assets/photos/media-6.jpg");
							return target[name];
						}
					});

const $$Life = createComponent(($$result, $$props, $$slots) => {
  const photos = [
    { src: m6, alt: "\u0412\u0438\u0445\u043E\u0432\u0430\u0442\u0435\u043B\u0456 \u0441\u0438\u0434\u044F\u0442\u044C \u043D\u0430 \u043A\u0438\u043B\u0438\u043C\u0456 \u0437 \u043C\u0430\u043B\u044E\u043A\u0430\u043C\u0438 \u0432 \u0456\u0433\u0440\u043E\u0432\u0456\u0439 \u043A\u0456\u043C\u043D\u0430\u0442\u0456", shape: "big" },
    { src: m1, alt: "\u0414\u0432\u0456 \u0434\u0456\u0432\u0447\u0438\u043D\u043A\u0438 \u0437\u0430 \u043F\u0430\u0440\u0442\u0430\u043C\u0438 \u0447\u0438\u0442\u0430\u044E\u0442\u044C \u0437\u0430\u0432\u0434\u0430\u043D\u043D\u044F", shape: "small" },
    { src: m4, alt: "\u0423\u0441\u043C\u0456\u0445\u043D\u0435\u043D\u0430 \u0434\u0456\u0432\u0447\u0438\u043D\u043A\u0430 \u043D\u0430 \u043F\u043E\u0434\u0432\u0456\u0440'\u0457 \u0441\u0430\u0434\u043E\u0447\u043A\u0430", shape: "tall" },
    { src: m5, alt: "\u0411\u0456\u0440\u044E\u0437\u043E\u0432\u0430 \u0433\u0456\u0440\u043A\u0430-\u0442\u0443\u043D\u0435\u043B\u044C \u043D\u0430 \u043C\u0430\u0439\u0434\u0430\u043D\u0447\u0438\u043A\u0443 \u0441\u0430\u0434\u043E\u0447\u043A\u0430", shape: "small" },
    { src: m2, alt: "\u0406\u0433\u0440\u043E\u0432\u0438\u0439 \u043C\u0430\u0439\u0434\u0430\u043D\u0447\u0438\u043A \u0437 \u0433\u0456\u0440\u043A\u043E\u044E \u0456 \u0433\u043E\u0439\u0434\u0430\u043B\u043A\u043E\u044E \u0437\u0430 \u0431\u0456\u043B\u0438\u043C \u043F\u0430\u0440\u043A\u0430\u043D\u043E\u043C", shape: "wide" },
    { src: m3, alt: "\u041A\u0443\u043F\u0430 \u043D\u043E\u0432\u0438\u0445 \u0456\u0433\u0440\u0430\u0448\u043E\u043A \u043D\u0430 \u0442\u0440\u0430\u0432\u0456", shape: "wide" }
  ];
  return renderTemplate`${maybeRenderHead()}<section id="zhyttia" class="section life" data-rec="R-007" aria-labelledby="zhyttia-title"> <div class="container"> <div class="section-head section-head--split"> <h2 id="zhyttia-title" class="section-title">Життя садочка</h2> <ul class="life__links"> <li><a class="text-link"${addAttribute(INSTAGRAM, "href")} target="_blank" rel="noopener">${renderComponent($$result, "Icon", $$Icon, { "name": "instagram" })}<span>Більше в Instagram @ya.syam.uz</span></a></li> <li><a class="text-link"${addAttribute(FACEBOOK, "href")} target="_blank" rel="noopener">${renderComponent($$result, "Icon", $$Icon, { "name": "facebook" })}<span>Facebook: рекомендують 96 % (46 відгуків)</span></a></li> </ul> </div> <ul class="mosaic"> ${photos.map((p, i) => renderTemplate`<li${addAttribute(["mosaic__item", `mosaic__item--${p.shape}`], "class:list")} data-reveal${addAttribute(`--reveal-delay:${i * 60}ms`, "style")}> ${renderComponent($$result, "Picture", $$Picture, { "src": p.src, "formats": ["avif", "webp"], "fallbackFormat": "jpg", "widths": p.shape === "small" ? [360, 600] : [480, 800, 1200], "sizes": p.shape === "small" ? "(min-width: 60rem) 300px, 50vw" : "(min-width: 60rem) 600px, 100vw", "alt": p.alt, "loading": "lazy", "decoding": "async" })} </li>`)} </ul> </div> </section>`;
}, "C:/Users/aser1/Desktop/VEON/yasiam/site/src/components/Life.astro", void 0);

const $$Contacts = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<section id="kontakty" class="contacts" data-rec="R-006,R-007,S-R101" aria-labelledby="kontakty-title"> <div class="container contacts__grid"> <div class="contacts__main"> <h2 id="kontakty-title" class="section-title">Контакти</h2> <a class="contacts__phone"${addAttribute(PHONE_HREF, "href")}>${PHONE_DISPLAY}</a> <p class="contacts__hint">Напишіть вік дитини і зручну адресу, так відповімо швидше.</p> <div class="contacts__btns"> <a class="btn btn--primary"${addAttribute(TELEGRAM, "href")} target="_blank" rel="noopener">${renderComponent($$result, "Icon", $$Icon, { "name": "telegram" })}<span>Написати в Telegram</span></a> <a class="btn btn--secondary"${addAttribute(INSTAGRAM, "href")} target="_blank" rel="noopener">${renderComponent($$result, "Icon", $$Icon, { "name": "instagram" })}<span>Instagram</span></a> <a class="btn btn--secondary"${addAttribute(FACEBOOK, "href")} target="_blank" rel="noopener">${renderComponent($$result, "Icon", $$Icon, { "name": "facebook" })}<span>Facebook</span></a> </div> </div> <ul class="contacts__places" aria-label="Адреси садочків"> ${LOCATIONS.map((l) => renderTemplate`<li> ${renderComponent($$result, "LocMark", $$LocMark, { "id": l.id, "ring": true })} <div> <p class="contacts__street">м. Ужгород, ${l.street}</p> <p class="contacts__hours">${l.hours.map((h) => `${h.label} ${h.value}`).join("; ")}</p> </div> <a class="text-link"${addAttribute(l.map, "href")} target="_blank" rel="noopener">${renderComponent($$result, "Icon", $$Icon, { "name": "route" })}<span>Маршрут</span></a> </li>`)} </ul> </div> </section>`;
}, "C:/Users/aser1/Desktop/VEON/yasiam/site/src/components/Contacts.astro", void 0);

const $$Footer = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<footer id="footer" class="site-footer" data-rec="R-006"> <div class="container site-footer__grid"> <div class="site-footer__brand"> <a href="#top" aria-label="Я Сям, на початок сторінки">${renderComponent($$result, "Image", $$Image, { "src": logo, "alt": "\u042F \u0421\u044F\u043C", "width": 132, "height": 40, "widths": [132, 264], "sizes": "132px", "format": "webp", "loading": "lazy" })}</a> <p>ТОВ «ПЗДО «Я СЯМ»<br>ЄДРПОУ 45340725</p> </div> <ul class="site-footer__col" aria-label="Зв'язок"> <li><a${addAttribute(PHONE_HREF, "href")}>${PHONE_DISPLAY}</a></li> <li><a${addAttribute(TELEGRAM, "href")} target="_blank" rel="noopener">Telegram</a></li> <li><a${addAttribute(INSTAGRAM, "href")} target="_blank" rel="noopener">Instagram</a></li> <li><a${addAttribute(FACEBOOK, "href")} target="_blank" rel="noopener">Facebook</a></li> </ul> <ul class="site-footer__col" aria-label="Інші розділи"> <li>${renderComponent($$result, "FutureLink", $$FutureLink, { "note": NOTE, "class": "future" }, { "default": ($$result2) => renderTemplate`Вакансії` })}</li> <li>${renderComponent($$result, "FutureLink", $$FutureLink, { "note": NOTE, "class": "future" }, { "default": ($$result2) => renderTemplate`Блог` })}</li> <li>${renderComponent($$result, "FutureLink", $$FutureLink, { "note": NOTE, "class": "future" }, { "default": ($$result2) => renderTemplate`Політика конфіденційності` })}</li> </ul> </div> <div class="container site-footer__legal"> <p>© 2026 Я Сям, мережа приватних садочків в Ужгороді</p> </div> </footer> <div class="action-bar" data-action-bar data-rec="R-003"> <a class="btn btn--primary"${addAttribute(PHONE_HREF, "href")}><svg class="icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h3.2l1.6 4-2.1 1.3a11 11 0 0 0 7 7l1.3-2.1 4 1.6V19a1.9 1.9 0 0 1-2 1.9A16.5 16.5 0 0 1 3.1 6 1.9 1.9 0 0 1 5 4z"></path></svg><span>Подзвонити</span></a> <a class="btn btn--primary"${addAttribute(TELEGRAM, "href")} target="_blank" rel="noopener"><svg class="icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 4 3.5 10.8c-.8.3-.8 1.4 0 1.7l4.3 1.5 1.6 5.1c.2.7 1.1.9 1.6.4l2.4-2.3 4.3 3.2c.6.4 1.4.1 1.6-.6L22 5.2c.2-.8-.4-1.4-1-1.2zM7.8 14l9.7-6.5-7 7.5"></path></svg><span>Написати в Telegram</span></a> </div>`;
}, "C:/Users/aser1/Desktop/VEON/yasiam/site/src/components/Footer.astro", void 0);

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Index = createComponent(($$result, $$props, $$slots) => {
  const title = "\u041F\u0440\u0438\u0432\u0430\u0442\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0447\u043E\u043A \xAB\u042F \u0421\u044F\u043C\xBB \u0432 \u0423\u0436\u0433\u043E\u0440\u043E\u0434\u0456: \u044F\u0441\u043B\u0430, \u0441\u0430\u0434\u043E\u043A, 0 \u043A\u043B\u0430\u0441";
  const description = "\u0422\u0440\u0438 \u043F\u0440\u0438\u0432\u0430\u0442\u043D\u0456 \u0441\u0430\u0434\u043E\u0447\u043A\u0438 \xAB\u042F \u0421\u044F\u043C\xBB \u0432 \u0423\u0436\u0433\u043E\u0440\u043E\u0434\u0456: \u044F\u0441\u043B\u0430 \u0437 1,5 \u0440\u043E\u043A\u0443, \u0441\u0430\u0434\u043E\u043A \u043F\u043E\u0432\u043D\u043E\u0433\u043E \u0434\u043D\u044F 9:00\u201318:00, \u043C\u0456\u043D\u0456 \u0441\u0430\u0434\u043E\u043A \u0456 0 \u043A\u043B\u0430\u0441 \u0437 \u0430\u043D\u0433\u043B\u0456\u0439\u0441\u044C\u043A\u043E\u044E. \u0426\u0456\u043D\u0438, \u0430\u0434\u0440\u0435\u0441\u0438, \u0442\u0435\u043B\u0435\u0444\u043E\u043D.";
  const tel = "+380995585577";
  const streets = { petefi: "\u043F\u043B\u043E\u0449\u0430 \u041F\u0435\u0442\u0435\u0444\u0456, 28", bohomoltsia: "\u0432\u0443\u043B\u0438\u0446\u044F \u0411\u043E\u0433\u043E\u043C\u043E\u043B\u044C\u0446\u044F, 20", korytnianska: "\u0432\u0443\u043B\u0438\u0446\u044F \u041A\u043E\u0440\u0438\u0442\u043D\u044F\u043D\u0441\u044C\u043A\u0430, 8\u0410" };
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Preschool",
        "@id": "#org",
        name: "\u042F \u0421\u044F\u043C",
        legalName: "\u0422\u041E\u0412 \xAB\u041F\u0417\u0414\u041E \xAB\u042F \u0421\u042F\u041C\xBB",
        telephone: tel,
        areaServed: "\u0423\u0436\u0433\u043E\u0440\u043E\u0434",
        sameAs: [INSTAGRAM, FACEBOOK, TELEGRAM]
      },
      ...LOCATIONS.map((l) => ({
        "@type": "ChildCare",
        name: `\u042F \u0421\u044F\u043C, ${l.street}`,
        parentOrganization: { "@id": "#org" },
        telephone: tel,
        address: { "@type": "PostalAddress", streetAddress: streets[l.id], addressLocality: "\u0423\u0436\u0433\u043E\u0440\u043E\u0434", addressCountry: "UA" },
        description: l.id === "petefi" ? "\u0421\u0430\u0434\u043E\u043A 9:00\u201318:00; \u043C\u0456\u043D\u0456 \u0441\u0430\u0434\u043E\u043A 9:00\u201313:00" : "\u0421\u0430\u0434\u043E\u043A 9:00\u201318:00"
      }))
    ]
  };
  return renderTemplate`${renderComponent($$result, "Base", $$Base, { "lang": "uk", "title": title, "description": description }, { "default": ($$result2) => renderTemplate`   ${renderComponent($$result2, "Hero", $$Hero, {})} ${renderComponent($$result2, "Programs", $$Programs, {})} ${renderComponent($$result2, "Locations", $$Locations, {})} ${renderComponent($$result2, "Pricing", $$Pricing, {})} ${renderComponent($$result2, "About", $$About, {})} ${renderComponent($$result2, "Activities", $$Activities, {})} ${renderComponent($$result2, "Life", $$Life, {})} ${renderComponent($$result2, "Contacts", $$Contacts, {})}  `, "footer": ($$result2) => renderTemplate`${renderComponent($$result2, "Footer", $$Footer, { "slot": "footer" })}`, "head": ($$result2) => renderTemplate(_a || (_a = __template(['<script type="application/ld+json" data-rec="SEO-R003,S-R102">', "<\/script>"])), unescapeHTML(JSON.stringify(jsonLd))), "header": ($$result2) => renderTemplate`${renderComponent($$result2, "Header", $$Header, { "slot": "header" })}` })}`;
}, "C:/Users/aser1/Desktop/VEON/yasiam/site/src/pages/index.astro", void 0);

const $$file = "C:/Users/aser1/Desktop/VEON/yasiam/site/src/pages/index.astro";
const $$url = "/C:/Program Files/Git/veon-demo-yasiam";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page as a, baseService as b, parseQuality as p };
