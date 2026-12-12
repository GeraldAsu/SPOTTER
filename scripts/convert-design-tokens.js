"use strict";

const fs = require("node:fs");
const path = require("node:path");

const TOKEN_TYPE = Object.freeze({
  COLOR: "color",
  DIMENSION: "dimension",
  STRING: "string",
  NUMBER: "number",
  CUSTOM_SHADOW: "custom-shadow",
});

const ALIAS_PATTERN = /^\{(.+)\}$/;
const HEX_8_PATTERN = /^#([0-9a-fA-F]{6})([0-9a-fA-F]{2})$/;
const HEX_6_PATTERN = /^#([0-9a-fA-F]{6})$/;

/**
 * Converts a camelCase, space-separated, or mixed string to kebab-case.
 * @param {string} value
 * @returns {string}
 */
function toKebabCase(value) {
  return String(value)
    .trim()
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/[\s_]+/g, "-")
    .replace(/[^a-zA-Z0-9-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase();
}

/**
 * Checks whether an object is a leaf design token node.
 * @param {unknown} node
 * @returns {boolean}
 */
function isTokenLeaf(node) {
  return (
    Boolean(node) &&
    typeof node === "object" &&
    !Array.isArray(node) &&
    Object.prototype.hasOwnProperty.call(node, "type") &&
    Object.prototype.hasOwnProperty.call(node, "value")
  );
}

/**
 * Recursively collects all leaf tokens keyed by their dot-separated path.
 * @param {Record<string, unknown>} root
 * @param {string[]} prefix
 * @param {Map<string, { path: string[], type: string, value: unknown }>} index
 * @returns {Map<string, { path: string[], type: string, value: unknown }>}
 */
function collectLeafTokens(root, prefix = [], index = new Map()) {
  if (!root || typeof root !== "object") {
    return index;
  }

  if (isTokenLeaf(root)) {
    index.set(prefix.join("."), {
      path: prefix,
      type: root.type,
      value: root.value,
    });
    return index;
  }

  for (const [key, child] of Object.entries(root)) {
    if (key === "extensions") {
      continue;
    }
    collectLeafTokens(child, [...prefix, key], index);
  }

  return index;
}

/**
 * Normalizes a hex color string for CSS output.
 * Opaque 8-digit hex (#rrggbbff) becomes #rrggbb; translucent hex stays #rrggbbaa.
 * @param {string} rawColor
 * @returns {string}
 */
function formatColorValue(rawColor) {
  const trimmed = String(rawColor).trim();
  const hex8Match = trimmed.match(HEX_8_PATTERN);
  if (hex8Match) {
    const [, rgb, alpha] = hex8Match;
    return alpha.toLowerCase() === "ff"
      ? `#${rgb.toLowerCase()}`
      : `#${rgb.toLowerCase()}${alpha.toLowerCase()}`;
  }

  const hex6Match = trimmed.match(HEX_6_PATTERN);
  if (hex6Match) {
    return `#${hex6Match[1].toLowerCase()}`;
  }

  return trimmed;
}

/**
 * Formats a numeric dimension value as CSS pixels.
 * @param {number|string} rawValue
 * @returns {string}
 */
function formatDimensionValue(rawValue) {
  if (typeof rawValue === "number") {
    return `${rawValue}px`;
  }
  const trimmed = String(rawValue).trim();
  if (/^-?\d+(\.\d+)?$/.test(trimmed)) {
    return `${trimmed}px`;
  }
  return trimmed;
}

/**
 * Formats a string token value for CSS output.
 * Font families are mapped to a `--font-<family>` custom property with the
 * literal family as a fallback, so `next/font` can supply the loaded face.
 * @param {string} propName
 * @param {string} rawValue
 * @returns {string}
 */
function formatStringValue(propName, rawValue) {
  const value = String(rawValue).trim();

  if (propName === "fontFamily" && !value.startsWith("var(") && !value.includes(",")) {
    const familyName = value.replace(/^["']|["']$/g, "").trim();
    const cssFamily = /\s/.test(familyName)
      ? `"${familyName.replace(/"/g, '\\"')}"`
      : familyName;
    return `var(--font-${toKebabCase(familyName)}, ${cssFamily})`;
  }

  return value;
}

/**
 * Derives the internal CSS custom property name for a primitive token.
 * Uses the `--_primitive-` prefix to mark primitives as internal-only.
 * @param {string[]} tokenPath
 * @returns {string}
 */
function buildPrimitiveCssVarName(tokenPath) {
  const [, group, subGroupOrName, leafName] = tokenPath;

  if (group === "key colors" && subGroupOrName) {
    const stripped = subGroupOrName.replace(/\s+key color$/i, "");
    return `--_primitive-key-${toKebabCase(stripped)}`;
  }

  if (group === "color palette" && subGroupOrName && leafName) {
    const groupKebab = toKebabCase(subGroupOrName);
    const leafKebab = toKebabCase(leafName);
    const combined = leafKebab.startsWith(groupKebab)
      ? leafKebab
      : `${groupKebab}-${leafKebab}`;
    return `--_primitive-${combined}`;
  }

  const rest = tokenPath.slice(1).map(toKebabCase).join("-");
  return `--_primitive-${rest}`;
}

/**
 * Derives the public semantic CSS custom property name for a color role token.
 * @param {string[]} tokenPath
 * @returns {string}
 */
function buildColorRoleCssVarName(tokenPath) {
  const roleParts = tokenPath.slice(1).map(toKebabCase);
  return `--color-${roleParts.join("-")}`;
}

/**
 * Derives the public CSS custom property name for an effect token.
 * @param {string[]} tokenPath
 * @returns {string}
 */
function buildEffectCssVarName(tokenPath) {
  const effectParts = tokenPath.slice(1).map(toKebabCase);
  return `--effect-${effectParts.join("-")}`;
}

/**
 * Derives the public CSS custom property name for a typography token.
 * @param {string[]} tokenPath
 * @returns {string}
 */
function buildTypographyCssVarName(tokenPath) {
  const typeParts = tokenPath.slice(1).map(toKebabCase);
  return `--type-${typeParts.join("-")}`;
}

/**
 * Formats a custom-shadow token value into a CSS box-shadow expression.
 * @param {Record<string, unknown>} shadow
 * @param {(rawValue: unknown, trail?: Set<string>) => string} resolveValue
 * @returns {string}
 */
function formatShadowValue(shadow, resolveValue) {
  const insetPrefix = shadow.shadowType === "innerShadow" ? "inset " : "";
  const offsetX = formatDimensionValue(shadow.offsetX ?? 0);
  const offsetY = formatDimensionValue(shadow.offsetY ?? 0);
  const radius = formatDimensionValue(shadow.radius ?? 0);
  const spread = formatDimensionValue(shadow.spread ?? 0);
  const color = resolveValue(shadow.color);
  return `${insetPrefix}${offsetX} ${offsetY} ${radius} ${spread} ${color}`;
}

/**
 * Registers a CSS variable name and throws on collision to protect the source of truth.
 * @param {Set<string>} seenVars
 * @param {string} cssVarName
 * @param {string} dotPath
 */
function assertUniqueVarName(seenVars, cssVarName, dotPath) {
  if (seenVars.has(cssVarName)) {
    throw new Error(
      `Duplicate CSS custom property "${cssVarName}" generated from token "${dotPath}".`
    );
  }
  seenVars.add(cssVarName);
}

/**
 * Converts a parsed design-tokens JSON object into CSS custom properties.
 * Primitives are emitted with `--_primitive-*` and never intended for direct UI use;
 * color roles (`--color-*`) reference those primitives via `var(--_primitive-*)`.
 *
 * @param {Record<string, unknown>} tokensJson
 * @returns {{
 *   css: string,
 *   variables: {
 *     primitives: Array<{ name: string, value: string, sourcePath: string }>,
 *     colorRoles: Array<{ name: string, value: string, sourcePath: string }>,
 *     effects: Array<{ name: string, value: string, sourcePath: string }>,
 *     typography: Array<{ name: string, value: string, sourcePath: string }>
 *   }
 * }}
 */
function convertDesignTokensToCss(tokensJson) {
  if (!tokensJson || typeof tokensJson !== "object" || Array.isArray(tokensJson)) {
    throw new Error("Design tokens input must be a JSON object.");
  }

  const tokenIndex = collectLeafTokens(tokensJson);
  const pathToCssVar = new Map();
  const seenVarNames = new Set();

  const primitiveEntries = [];
  const colorRoleEntries = [];
  const effectEntries = [];
  const typographyEntries = [];

  for (const [dotPath, token] of tokenIndex.entries()) {
    const topSection = token.path[0];
    let cssVarName;

    if (topSection === "primitives") {
      cssVarName = buildPrimitiveCssVarName(token.path);
    } else if (topSection === "color roles") {
      cssVarName = buildColorRoleCssVarName(token.path);
    } else if (topSection === "effect") {
      cssVarName = buildEffectCssVarName(token.path);
    } else if (topSection === "typography") {
      cssVarName = buildTypographyCssVarName(token.path);
    } else {
      cssVarName = `--${token.path.map(toKebabCase).join("-")}`;
    }

    assertUniqueVarName(seenVarNames, cssVarName, dotPath);
    pathToCssVar.set(dotPath, cssVarName);
  }

  function assertNoReferenceCycle(startPath, trail) {
    let currentPath = startPath;
    const visited = new Set(trail);

    while (currentPath) {
      if (visited.has(currentPath)) {
        throw new Error(`Circular token reference detected at "${currentPath}".`);
      }
      visited.add(currentPath);

      const targetToken = tokenIndex.get(currentPath);
      if (!targetToken || typeof targetToken.value !== "string") {
        break;
      }

      const nextMatch = targetToken.value.trim().match(ALIAS_PATTERN);
      currentPath = nextMatch ? nextMatch[1] : null;
    }
  }

  function resolveScalarValue(rawValue, type, propName, trail = new Set()) {
    if (typeof rawValue === "string") {
      const aliasMatch = rawValue.trim().match(ALIAS_PATTERN);
      if (aliasMatch) {
        const targetPath = aliasMatch[1];
        const targetVarName = pathToCssVar.get(targetPath);
        if (!targetVarName) {
          throw new Error(
            `Broken token reference "{${targetPath}}": target token does not exist.`
          );
        }
        assertNoReferenceCycle(targetPath, trail);
        return `var(${targetVarName})`;
      }
    }

    if (type === TOKEN_TYPE.COLOR) {
      return formatColorValue(String(rawValue));
    }
    if (type === TOKEN_TYPE.DIMENSION) {
      return formatDimensionValue(rawValue);
    }
    if (type === TOKEN_TYPE.NUMBER) {
      return String(rawValue);
    }
    if (type === TOKEN_TYPE.STRING) {
      return formatStringValue(propName, String(rawValue));
    }

    return String(rawValue);
  }

  for (const [dotPath, token] of tokenIndex.entries()) {
    const cssVarName = pathToCssVar.get(dotPath);
    const topSection = token.path[0];

    if (topSection === "primitives") {
      const cssValue = resolveScalarValue(token.value, token.type, token.path.at(-1));
      primitiveEntries.push({ name: cssVarName, value: cssValue, sourcePath: dotPath });
      continue;
    }

    if (topSection === "color roles") {
      const cssValue = resolveScalarValue(
        token.value,
        token.type,
        token.path.at(-1),
        new Set([dotPath])
      );
      colorRoleEntries.push({ name: cssVarName, value: cssValue, sourcePath: dotPath });
      continue;
    }

    if (topSection === "effect") {
      const cssValue =
        token.type === TOKEN_TYPE.CUSTOM_SHADOW
          ? formatShadowValue(token.value, (val) =>
              resolveScalarValue(val, TOKEN_TYPE.COLOR, "color", new Set([dotPath]))
            )
          : resolveScalarValue(token.value, token.type, token.path.at(-1));
      effectEntries.push({ name: cssVarName, value: cssValue, sourcePath: dotPath });
      continue;
    }

    if (topSection === "typography") {
      const propName = token.path.at(-1);
      const cssValue = resolveScalarValue(token.value, token.type, propName);
      typographyEntries.push({ name: cssVarName, value: cssValue, sourcePath: dotPath });
    }
  }

  const lines = [
    "/*",
    " * AUTO-GENERATED FILE — DO NOT EDIT DIRECTLY.",
    " * Source of truth: design-tokens.tokens.json",
    " * Regenerate with: node scripts/convert-design-tokens.js",
    " *",
    " * COLOR SYSTEM ARCHITECTURE:",
    " * 1. Primitives (--_primitive-*): Internal raw palette definitions only.",
    " *    DO NOT reference --_primitive-* directly in UI components or styles.",
    " * 2. Color Roles (--color-*): Semantic UI tokens mapped to primitives.",
    " *    ALWAYS use --color-* tokens directly in UI implementation.",
    " */",
    "",
    ":root {",
    "  /* ------------------------------------------------------------------------",
    "   * 1. INTERNAL PRIMITIVE COLORS (DO NOT USE DIRECTLY IN UI)",
    "   * ------------------------------------------------------------------------ */",
    ...primitiveEntries.map((entry) => `  ${entry.name}: ${entry.value};`),
    "",
    "  /* ------------------------------------------------------------------------",
    "   * 2. SEMANTIC COLOR ROLES (USE THESE DIRECTLY IN UI)",
    "   * ------------------------------------------------------------------------ */",
    ...colorRoleEntries.map((entry) => `  ${entry.name}: ${entry.value};`),
    "",
    "  /* ------------------------------------------------------------------------",
    "   * 3. EFFECTS",
    "   * ------------------------------------------------------------------------ */",
    ...effectEntries.map((entry) => `  ${entry.name}: ${entry.value};`),
    "",
    "  /* ------------------------------------------------------------------------",
    "   * 4. TYPOGRAPHY",
    "   * ------------------------------------------------------------------------ */",
    ...typographyEntries.map((entry) => `  ${entry.name}: ${entry.value};`),
    "}",
    "",
  ];

  return {
    css: lines.join("\n"),
    variables: {
      primitives: primitiveEntries,
      colorRoles: colorRoleEntries,
      effects: effectEntries,
      typography: typographyEntries,
    },
  };
}

/**
 * Reads `inputPath`, converts tokens to CSS variables, and writes `outputPath`
 * (or validates that `outputPath` matches when `check` is true).
 *
 * @param {{ inputPath: string, outputPath: string, check?: boolean }} options
 * @returns {{ outputPath: string, counts: { primitives: number, colorRoles: number, effects: number, typography: number } }}
 */
function convertDesignTokensFile({ inputPath, outputPath, check = false }) {
  const resolvedInput = path.resolve(inputPath);
  const resolvedOutput = path.resolve(outputPath);

  const rawJson = fs.readFileSync(resolvedInput, "utf8");
  const parsedJson = JSON.parse(rawJson);
  const { css, variables } = convertDesignTokensToCss(parsedJson);

  if (check) {
    if (!fs.existsSync(resolvedOutput)) {
      throw new Error(
        `Generated CSS file is missing at "${resolvedOutput}". Run without --check to generate it.`
      );
    }
    const existingCss = fs.readFileSync(resolvedOutput, "utf8");
    if (existingCss !== css) {
      throw new Error(
        `Generated CSS at "${resolvedOutput}" is out of sync with "${resolvedInput}". Run: node scripts/convert-design-tokens.js`
      );
    }
  } else {
    fs.mkdirSync(path.dirname(resolvedOutput), { recursive: true });
    fs.writeFileSync(resolvedOutput, css, "utf8");
  }

  return {
    outputPath: resolvedOutput,
    counts: {
      primitives: variables.primitives.length,
      colorRoles: variables.colorRoles.length,
      effects: variables.effects.length,
      typography: variables.typography.length,
    },
  };
}

/**
 * Parses CLI flags (`--input`, `--output`, `--check`).
 * @param {string[]} argv
 * @returns {{ inputPath: string, outputPath: string, check: boolean }}
 */
function parseCliArgs(argv) {
  const options = {
    inputPath: path.join(process.cwd(), "design-tokens.tokens.json"),
    outputPath: path.join(process.cwd(), "styles", "design-tokens.css"),
    check: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--check") {
      options.check = true;
    } else if (arg === "--input" && argv[i + 1]) {
      options.inputPath = argv[i + 1];
      i += 1;
    } else if (arg === "--output" && argv[i + 1]) {
      options.outputPath = argv[i + 1];
      i += 1;
    } else {
      throw new Error(`Unknown or incomplete argument: "${arg}"`);
    }
  }

  return options;
}

if (require.main === module) {
  try {
    const cliOptions = parseCliArgs(process.argv.slice(2));
    const result = convertDesignTokensFile(cliOptions);
    const total =
      result.counts.primitives +
      result.counts.colorRoles +
      result.counts.effects +
      result.counts.typography;
    const action = cliOptions.check ? "Verified" : "Generated";
    console.log(
      `${action} ${total} CSS variables (${result.counts.primitives} internal primitives, ${result.counts.colorRoles} color roles, ${result.counts.effects} effects, ${result.counts.typography} typography tokens) at ${result.outputPath}`
    );
  } catch (error) {
    console.error("Failed to convert design tokens:", error);
    process.exitCode = 1;
  }
}

module.exports = {
  TOKEN_TYPE,
  toKebabCase,
  formatColorValue,
  formatDimensionValue,
  buildPrimitiveCssVarName,
  buildColorRoleCssVarName,
  buildEffectCssVarName,
  buildTypographyCssVarName,
  convertDesignTokensToCss,
  convertDesignTokensFile,
  parseCliArgs,
};
