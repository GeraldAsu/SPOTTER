"use strict";

const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const {
  toKebabCase,
  formatColorValue,
  convertDesignTokensToCss,
  convertDesignTokensFile,
} = require("./convert-design-tokens");

describe("toKebabCase", () => {
  it("converts camelCase and spaces to kebab-case", () => {
    assert.equal(toKebabCase("fontSize"), "font-size");
    assert.equal(toKebabCase("surface container lowest"), "surface-container-lowest");
    assert.equal(toKebabCase("neutral variant 95"), "neutral-variant-95");
  });
});

describe("formatColorValue", () => {
  it("strips ff alpha from 8-digit hex and preserves partial alpha", () => {
    assert.equal(formatColorValue("#315CEBFF"), "#315ceb");
    assert.equal(formatColorValue("#1239BA1F"), "#1239ba1f");
    assert.equal(formatColorValue("#FFFFFF"), "#ffffff");
  });
});

describe("convertDesignTokensToCss", () => {
  it("separates internal primitives from public UI color roles", () => {
    const sample = {
      primitives: {
        "key colors": {
          "primary key color": { type: "color", value: "#315cebff" },
        },
        "color palette": {
          primary: {
            "primary 40": { type: "color", value: "#1239baff" },
            "primary 100": { type: "color", value: "#ffffffff" },
          },
        },
      },
      "color roles": {
        primary: {
          type: "color",
          value: "{primitives.color palette.primary.primary 40}",
        },
        "on primary": {
          type: "color",
          value: "{primitives.color palette.primary.primary 100}",
        },
      },
      effect: {
        "soft shadow": {
          type: "custom-shadow",
          value: {
            shadowType: "dropShadow",
            offsetX: 1.5,
            offsetY: 6,
            radius: 30,
            spread: 0,
            color: "#1239ba1f",
          },
        },
      },
      typography: {
        "body medium": {
          fontFamily: { type: "string", value: "SF Pro Rounded" },
          fontSize: { type: "dimension", value: 14 },
          fontWeight: { type: "number", value: 500 },
          letterSpacing: { type: "dimension", value: -0.14 },
          lineHeight: { type: "dimension", value: 19.6 },
        },
      },
    };

    const { css, variables } = convertDesignTokensToCss(sample);

    assert.equal(variables.primitives.length, 3);
    assert.equal(variables.colorRoles.length, 2);
    assert.equal(variables.effects.length, 1);
    assert.equal(variables.typography.length, 5);

    assert.match(css, /--_primitive-key-primary: #315ceb;/);
    assert.match(css, /--_primitive-primary-40: #1239ba;/);
    assert.match(css, /--color-primary: var\(--_primitive-primary-40\);/);
    assert.match(css, /--color-on-primary: var\(--_primitive-primary-100\);/);
    assert.match(css, /--effect-soft-shadow: 1\.5px 6px 30px 0px #1239ba1f;/);
    assert.match(
      css,
      /--type-body-medium-font-family: var\(--font-sf-pro-rounded, "SF Pro Rounded"\);/
    );
    assert.match(css, /--type-body-medium-font-size: 14px;/);
    assert.match(css, /--type-body-medium-font-weight: 500;/);
    assert.match(css, /--type-body-medium-letter-spacing: -0\.14px;/);
    assert.match(css, /--type-body-medium-line-height: 19\.6px;/);
  });

  it("throws on broken token references", () => {
    const broken = {
      "color roles": {
        primary: {
          type: "color",
          value: "{primitives.color palette.primary.does not exist}",
        },
      },
    };

    assert.throws(() => convertDesignTokensToCss(broken), /Broken token reference/);
  });

  it("throws on circular token references", () => {
    const circular = {
      "color roles": {
        a: { type: "color", value: "{color roles.b}" },
        b: { type: "color", value: "{color roles.a}" },
      },
    };

    assert.throws(() => convertDesignTokensToCss(circular), /Circular token reference/);
  });

  it("throws when two tokens produce the same CSS variable name", () => {
    const duplicate = {
      "color roles": {
        "surface variant": { type: "color", value: "#111111ff" },
        surface_variant: { type: "color", value: "#222222ff" },
      },
    };

    assert.throws(() => convertDesignTokensToCss(duplicate), /Duplicate CSS custom property/);
  });

  it("converts the repository design-tokens.tokens.json faithfully", () => {
    const repoTokensPath = path.resolve(__dirname, "..", "design-tokens.tokens.json");
    const tokensJson = JSON.parse(fs.readFileSync(repoTokensPath, "utf8"));
    const { variables } = convertDesignTokensToCss(tokensJson);

    assert.equal(variables.primitives.length, 118);
    assert.equal(variables.colorRoles.length, 49);
    assert.equal(variables.effects.length, 3);
    assert.equal(variables.typography.length, 165);

    const fontFamilies = variables.typography.filter((token) =>
      token.name.endsWith("-font-family")
    );
    assert.equal(fontFamilies.length, 15);
    for (const token of fontFamilies) {
      assert.equal(token.value, 'var(--font-dm-sans, "DM Sans")');
    }

    for (const primitive of variables.primitives) {
      assert.ok(
        primitive.name.startsWith("--_primitive-"),
        `Expected private prefix on primitive ${primitive.name}`
      );
    }

    for (const role of variables.colorRoles) {
      assert.ok(
        role.name.startsWith("--color-"),
        `Expected --color- prefix on role ${role.name}`
      );
      assert.match(
        role.value,
        /^var\(--_primitive-[a-z0-9-]+\)$/,
        `Expected ${role.name} to reference an internal primitive, got ${role.value}`
      );
    }
  });
});

describe("convertDesignTokensFile", () => {
  it("writes CSS output and validates sync via check mode", () => {
    const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "spotter-tokens-"));
    try {
      const inputPath = path.resolve(__dirname, "..", "design-tokens.tokens.json");
      const outputPath = path.join(tempDir, "design-tokens.css");

      const writeResult = convertDesignTokensFile({ inputPath, outputPath });
      assert.equal(writeResult.counts.colorRoles, 49);
      assert.ok(fs.existsSync(outputPath));

      assert.doesNotThrow(() =>
        convertDesignTokensFile({ inputPath, outputPath, check: true })
      );

      fs.appendFileSync(outputPath, "\n/* manual drift */\n", "utf8");
      assert.throws(
        () => convertDesignTokensFile({ inputPath, outputPath, check: true }),
        /out of sync/
      );
    } finally {
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
  });
});
