/* @ds-bundle: {"format":4,"namespace":"DesignSystem_981b84","components":[{"name":"Badge","sourcePath":"components/badges/Badge.jsx"},{"name":"Button","sourcePath":"components/buttons/Button.jsx"},{"name":"Card","sourcePath":"components/cards/Card.jsx"},{"name":"PricingTier","sourcePath":"components/cards/PricingTier.jsx"},{"name":"Chart","sourcePath":"components/charts/Chart.jsx"},{"name":"Sparkline","sourcePath":"components/charts/Sparkline.jsx"},{"name":"SearchInput","sourcePath":"components/forms/SearchInput.jsx"},{"name":"TextInput","sourcePath":"components/forms/TextInput.jsx"},{"name":"TopNav","sourcePath":"components/navigation/TopNav.jsx"},{"name":"AssetIcon","sourcePath":"components/trading/AssetIcon.jsx"},{"name":"AssetRow","sourcePath":"components/trading/AssetRow.jsx"},{"name":"PriceCell","sourcePath":"components/trading/PriceCell.jsx"}],"sourceHashes":{"components/badges/Badge.jsx":"48f4e176d4f2","components/buttons/Button.jsx":"b44d13ad0509","components/cards/Card.jsx":"28bdf8185916","components/cards/PricingTier.jsx":"02068e88cb3f","components/charts/Chart.jsx":"71e3ad96f7c1","components/charts/Sparkline.jsx":"9d9f707257c9","components/forms/SearchInput.jsx":"59215bd5bce6","components/forms/TextInput.jsx":"7d54d78d101a","components/navigation/TopNav.jsx":"4088a2cdc6a0","components/trading/AssetIcon.jsx":"548de401245d","components/trading/AssetRow.jsx":"0e2501ab4293","components/trading/PriceCell.jsx":"e29b5cde1154","ui_kits/marketing/Explore.jsx":"c861edb88bfd","ui_kits/marketing/Home.jsx":"5eb7f2e54b9b","ui_kits/marketing/Pricing.jsx":"2ea607cdedf8"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.DesignSystem_981b84 = window.DesignSystem_981b84 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/badges/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Small uppercase section-label pill ("INSTITUTIONAL", "REGULATED").
 * Soft-gray by default; tone="brand" tints it Coinbase Blue.
 */
function Badge({
  tone = "neutral",
  children,
  style,
  ...rest
}) {
  const brand = tone === "brand";
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      height: 24,
      padding: "0 12px",
      borderRadius: "var(--radius-pill)",
      background: brand ? "rgba(0,82,255,0.10)" : "var(--color-surface-strong)",
      color: brand ? "var(--color-primary)" : "var(--color-ink)",
      fontFamily: "var(--font-sans)",
      fontSize: "var(--type-caption-strong-size)",
      fontWeight: "var(--type-caption-strong-weight)",
      letterSpacing: "0.06em",
      textTransform: "uppercase",
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/badges/Badge.jsx", error: String((e && e.message) || e) }); }

// components/buttons/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const TYPO = {
  fontFamily: "var(--font-sans)",
  fontSize: "var(--type-button-size)",
  lineHeight: "var(--type-button-lh)",
  fontWeight: "var(--type-button-weight)"
};
const GEOMETRY = {
  standard: {
    height: 44,
    padding: "0 20px"
  },
  cta: {
    height: 56,
    padding: "0 32px"
  } // homepage hero "Get started"
};

/**
 * The signature Coinbase Blue pill and its full family of variants.
 * Pill geometry (100px radius) on every variant. Blue stays scarce —
 * one primary per band.
 */
function Button({
  variant = "primary",
  size = "standard",
  disabled = false,
  onDark = false,
  children,
  style,
  ...rest
}) {
  const geo = GEOMETRY[size] || GEOMETRY.standard;
  const base = {
    ...TYPO,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    height: geo.height,
    padding: geo.padding,
    borderRadius: "var(--radius-pill)",
    border: "1px solid transparent",
    cursor: disabled ? "not-allowed" : "pointer",
    whiteSpace: "nowrap",
    transition: "background-color .15s ease, color .15s ease, opacity .15s ease",
    textDecoration: "none",
    boxSizing: "border-box"
  };
  const variants = {
    primary: {
      background: disabled ? "var(--color-primary-disabled)" : "var(--color-primary)",
      color: "var(--color-on-primary)"
    },
    "secondary-light": {
      background: "var(--color-surface-strong)",
      color: "var(--color-ink)"
    },
    "secondary-dark": {
      background: "var(--color-surface-dark-elevated)",
      color: "var(--color-on-dark)"
    },
    "outline-on-dark": {
      background: "transparent",
      color: "var(--color-on-dark)",
      border: "1px solid rgba(255,255,255,0.4)"
    },
    "tertiary-text": {
      background: "transparent",
      color: onDark ? "var(--color-on-dark)" : "var(--color-primary)",
      padding: "0 4px",
      height: "auto"
    }
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    disabled: disabled,
    style: {
      ...base,
      ...(variants[variant] || variants.primary),
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/Button.jsx", error: String((e && e.message) || e) }); }

// components/cards/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * The brand's container card. One component, four surface treatments:
 *   feature        — white canvas, hairline border (3-up / 2-up grids)
 *   product-light  — white canvas asset card, hairline border
 *   product-dark   — floating dark mockup card (dark heroes)
 *   soft           — soft-gray elevation band card
 * 24px radius, 32px padding, single soft-shadow tier on hover.
 */
function Card({
  variant = "feature",
  hoverLift = true,
  children,
  style,
  ...rest
}) {
  const dark = variant === "product-dark";
  const surfaces = {
    feature: {
      background: "var(--color-canvas)",
      color: "var(--color-ink)",
      border: "var(--border-hairline)"
    },
    "product-light": {
      background: "var(--color-canvas)",
      color: "var(--color-ink)",
      border: "var(--border-hairline)"
    },
    "product-dark": {
      background: "var(--color-surface-dark-elevated)",
      color: "var(--color-on-dark)",
      border: "1px solid rgba(255,255,255,0.06)"
    },
    soft: {
      background: "var(--color-surface-soft)",
      color: "var(--color-ink)",
      border: "1px solid transparent"
    }
  };
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", _extends({
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      borderRadius: "var(--radius-xl)",
      padding: "var(--card-padding)",
      fontFamily: "var(--font-sans)",
      boxSizing: "border-box",
      transition: "box-shadow .15s ease, transform .15s ease",
      boxShadow: hoverLift && hover && !dark ? "var(--shadow-soft)" : "none",
      transform: hoverLift && hover ? "translateY(-2px)" : "none",
      ...surfaces[variant],
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/Card.jsx", error: String((e && e.message) || e) }); }

// components/cards/PricingTier.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Developer-platform pricing tier. Standard = white + hairline border;
 * featured = dark-surface inversion (no colored ribbons).
 */
function PricingTier({
  name,
  price,
  period = "/mo",
  features = [],
  cta = "Get started",
  featured = false,
  style,
  ...rest
}) {
  const dark = featured;
  const sub = dark ? "var(--color-on-dark-soft)" : "var(--color-muted)";
  const fg = dark ? "var(--color-on-dark)" : "var(--color-ink)";
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-lg)",
      borderRadius: "var(--radius-xl)",
      padding: "var(--card-padding)",
      fontFamily: "var(--font-sans)",
      boxSizing: "border-box",
      background: dark ? "var(--color-surface-dark)" : "var(--color-canvas)",
      color: fg,
      border: dark ? "1px solid transparent" : "var(--border-hairline)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--type-title-md-size)",
      fontWeight: 600
    }
  }, name), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 40,
      fontWeight: 500,
      letterSpacing: "-1px"
    }
  }, price), /*#__PURE__*/React.createElement("span", {
    style: {
      color: sub,
      fontSize: 14
    }
  }, period)), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: dark ? "rgba(255,255,255,0.12)" : "var(--color-hairline)"
    }
  }), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: "none",
      margin: 0,
      padding: 0,
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-sm)",
      flex: 1
    }
  }, features.map((f, i) => /*#__PURE__*/React.createElement("li", {
    key: i,
    style: {
      display: "flex",
      gap: 10,
      fontSize: 16,
      lineHeight: 1.5,
      color: dark ? "var(--color-on-dark)" : "var(--color-body)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--color-primary)",
      fontWeight: 700
    }
  }, "\u2713"), /*#__PURE__*/React.createElement("span", null, f)))), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: dark ? "secondary-dark" : "primary",
    style: {
      width: "100%"
    }
  }, cta));
}
Object.assign(__ds_scope, { PricingTier });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/PricingTier.jsx", error: String((e && e.message) || e) }); }

// components/charts/Chart.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function build(values, w, h, padX, padTop, padBot) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const innerW = w - padX * 2;
  const innerH = h - padTop - padBot;
  const stepX = innerW / (values.length - 1);
  const pts = values.map((v, i) => [padX + i * stepX, padTop + innerH * (1 - (v - min) / span)]);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(2)} ${y.toFixed(2)}`).join(" ");
  const area = `${line} L${pts[pts.length - 1][0].toFixed(2)} ${padTop + innerH} L${pts[0][0].toFixed(2)} ${padTop + innerH} Z`;
  return {
    line,
    area,
    pts,
    min,
    max
  };
}

/**
 * Editorial line / area price chart. SVG, responsive width. Uses the
 * single brand blue by default; pass tone="up"/"down" for trading
 * green/red (line + faint area wash — never a solid fill). Optional
 * gridlines + last-point dot. Numbers rendered in mono.
 */
function Chart({
  values = [],
  height = 220,
  tone = "brand",
  area = true,
  grid = true,
  dot = true,
  label,
  valueText,
  changeValue,
  style,
  ...rest
}) {
  const W = 600; // viewBox width; scales to container
  const padX = 8;
  const padTop = 12;
  const padBot = 12;
  const uid = React.useId ? React.useId().replace(/:/g, "") : "cbchart" + Math.random().toString(36).slice(2, 8);
  const stroke = tone === "up" ? "var(--color-semantic-up)" : tone === "down" ? "var(--color-semantic-down)" : "var(--color-primary)";
  const wash = tone === "up" ? "rgba(5,177,105,0.10)" : tone === "down" ? "rgba(207,32,47,0.10)" : "rgba(0,82,255,0.08)";
  const ready = values && values.length > 1;
  const {
    line,
    area: areaPath,
    pts
  } = ready ? build(values, W, height, padX, padTop, padBot) : {
    line: "",
    area: "",
    pts: []
  };
  const last = pts.length ? pts[pts.length - 1] : null;
  const gridLines = grid ? [0.25, 0.5, 0.75] : [];
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      fontFamily: "var(--font-sans)",
      ...style
    }
  }, rest), (label || valueText) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: "var(--space-sm)",
      marginBottom: "var(--space-sm)"
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      color: "var(--color-muted)"
    }
  }, label), valueText && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 24,
      fontWeight: 500,
      color: "var(--color-ink)",
      letterSpacing: "-0.5px"
    }
  }, valueText), changeValue != null && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "var(--type-number-size)",
      fontWeight: 500,
      color: changeValue >= 0 ? "var(--color-semantic-up)" : "var(--color-semantic-down)"
    }
  }, changeValue >= 0 ? "+" : "", changeValue, "%")), /*#__PURE__*/React.createElement("svg", {
    width: "100%",
    height: height,
    viewBox: `0 0 ${W} ${height}`,
    preserveAspectRatio: "none",
    style: {
      display: "block",
      overflow: "visible"
    }
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
    id: `g-${uid}`,
    x1: "0",
    y1: "0",
    x2: "0",
    y2: "1"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0%",
    stopColor: wash
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "100%",
    stopColor: "rgba(0,0,0,0)"
  }))), gridLines.map(g => /*#__PURE__*/React.createElement("line", {
    key: g,
    x1: padX,
    x2: W - padX,
    y1: padTop + (height - padTop - padBot) * g,
    y2: padTop + (height - padTop - padBot) * g,
    stroke: "var(--color-hairline)",
    strokeWidth: "1",
    strokeDasharray: "1 5",
    strokeLinecap: "round"
  })), ready && area && /*#__PURE__*/React.createElement("path", {
    d: areaPath,
    fill: `url(#g-${uid})`,
    stroke: "none"
  }), ready && /*#__PURE__*/React.createElement("path", {
    d: line,
    fill: "none",
    stroke: stroke,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    vectorEffect: "non-scaling-stroke"
  }), ready && dot && last && /*#__PURE__*/React.createElement("circle", {
    cx: last[0],
    cy: last[1],
    r: "3.5",
    fill: stroke
  })));
}
Object.assign(__ds_scope, { Chart });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/charts/Chart.jsx", error: String((e && e.message) || e) }); }

// components/charts/Sparkline.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Build a smooth-ish polyline path from values within a viewbox.
function buildPath(values, w, h, pad = 2) {
  if (!values || values.length < 2) return {
    line: "",
    area: ""
  };
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const stepX = (w - pad * 2) / (values.length - 1);
  const pts = values.map((v, i) => {
    const x = pad + i * stepX;
    const y = pad + (h - pad * 2) * (1 - (v - min) / span);
    return [x, y];
  });
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(2)} ${y.toFixed(2)}`).join(" ");
  const area = `${line} L${pts[pts.length - 1][0].toFixed(2)} ${h - pad} L${pts[0][0].toFixed(2)} ${h - pad} Z`;
  return {
    line,
    area
  };
}

/**
 * Tiny inline sparkline for asset rows. Auto-colors green/red from
 * net direction (first→last) unless `direction` is given. No axes.
 */
function Sparkline({
  values = [],
  direction,
  width = 88,
  height = 28,
  strokeWidth = 1.5,
  style,
  ...rest
}) {
  const dir = direction || (values.length > 1 && values[values.length - 1] >= values[0] ? "up" : "down");
  const color = dir === "up" ? "var(--color-semantic-up)" : "var(--color-semantic-down)";
  const {
    line
  } = buildPath(values, width, height);
  return /*#__PURE__*/React.createElement("svg", _extends({
    width: width,
    height: height,
    viewBox: `0 0 ${width} ${height}`,
    style: {
      display: "block",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("path", {
    d: line,
    fill: "none",
    stroke: color,
    strokeWidth: strokeWidth,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }));
}
Object.assign(__ds_scope, { Sparkline });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/charts/Sparkline.jsx", error: String((e && e.message) || e) }); }

// components/forms/SearchInput.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Pill-shaped search bar. Soft-gray fill, 44px, leading search glyph.
 */
function SearchInput({
  placeholder = "Search",
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      height: 44,
      padding: "0 20px",
      borderRadius: "var(--radius-pill)",
      background: "var(--color-surface-strong)",
      fontFamily: "var(--font-sans)",
      boxSizing: "border-box",
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--color-muted)",
      fontSize: 18
    },
    "aria-hidden": true
  }, "\u2315"), /*#__PURE__*/React.createElement("input", _extends({
    placeholder: placeholder,
    style: {
      border: "none",
      background: "transparent",
      outline: "none",
      fontFamily: "var(--font-sans)",
      fontSize: 16,
      color: "var(--color-ink)",
      width: "100%"
    }
  }, rest)));
}
Object.assign(__ds_scope, { SearchInput });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/SearchInput.jsx", error: String((e && e.message) || e) }); }

// components/forms/TextInput.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Standard text input. 48px, 12px radius, hairline border that
 * thickens to 2px Coinbase Blue on focus.
 */
function TextInput({
  label,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const input = /*#__PURE__*/React.createElement("input", _extends({
    onFocus: e => {
      setFocus(true);
      rest.onFocus && rest.onFocus(e);
    },
    onBlur: e => {
      setFocus(false);
      rest.onBlur && rest.onBlur(e);
    },
    style: {
      height: 48,
      padding: "14px 16px",
      borderRadius: "var(--radius-md)",
      border: focus ? "2px solid var(--color-primary)" : "1px solid var(--color-hairline)",
      background: "var(--color-canvas)",
      color: "var(--color-ink)",
      fontFamily: "var(--font-sans)",
      fontSize: 16,
      outline: "none",
      boxSizing: "border-box",
      width: "100%",
      ...style
    }
  }, rest));
  if (!label) return input;
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 6,
      fontFamily: "var(--font-sans)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: "var(--color-ink)"
    }
  }, label), input);
}
Object.assign(__ds_scope, { TextInput });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/TextInput.jsx", error: String((e && e.message) || e) }); }

// components/navigation/TopNav.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const NAV_ITEMS = ["Cryptocurrencies", "Individuals", "Businesses", "Institutions", "Developers", "Company"];

/**
 * Marketing top navigation — light on white pages, on-dark over dark heroes.
 * 64px tall. Wordmark left, menu center-left, utilities + CTAs right.
 * NOTE: renders the brand name as a plain wordmark — no proprietary logo asset.
 */
function TopNav({
  variant = "light",
  brand = "coinbase",
  items = NAV_ITEMS,
  style,
  ...rest
}) {
  const dark = variant === "on-dark";
  const fg = dark ? "var(--color-on-dark)" : "var(--color-ink)";
  const bg = dark ? "var(--color-surface-dark)" : "var(--color-canvas)";
  const linkColor = dark ? "var(--color-on-dark)" : "var(--color-ink)";
  const link = {
    fontFamily: "var(--font-sans)",
    fontSize: "var(--type-nav-link-size)",
    fontWeight: "var(--type-nav-link-weight)",
    lineHeight: "var(--type-nav-link-lh)",
    color: linkColor,
    textDecoration: "none",
    cursor: "pointer",
    whiteSpace: "nowrap"
  };
  const pill = primary => ({
    fontFamily: "var(--font-sans)",
    fontSize: "var(--type-button-size)",
    fontWeight: "var(--type-button-weight)",
    height: 40,
    padding: "0 16px",
    borderRadius: "var(--radius-pill)",
    border: "none",
    cursor: "pointer",
    background: primary ? "var(--color-primary)" : dark ? "var(--color-surface-dark-elevated)" : "var(--color-surface-strong)",
    color: primary ? "var(--color-on-primary)" : fg
  });
  return /*#__PURE__*/React.createElement("nav", _extends({
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-xl)",
      height: 64,
      padding: "0 24px",
      background: bg,
      color: fg,
      boxSizing: "border-box",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontSize: 22,
      fontWeight: 600,
      letterSpacing: "-0.6px",
      color: fg
    }
  }, brand), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-lg)",
      flex: 1
    }
  }, items.map(it => /*#__PURE__*/React.createElement("a", {
    key: it,
    style: link
  }, it))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-base)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      ...link,
      fontSize: 18
    },
    "aria-label": "Search"
  }, "\u2315"), /*#__PURE__*/React.createElement("a", {
    style: link
  }, "Sign in"), /*#__PURE__*/React.createElement("button", {
    style: pill(true)
  }, "Sign up")));
}
Object.assign(__ds_scope, { TopNav });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/TopNav.jsx", error: String((e && e.message) || e) }); }

// components/trading/AssetIcon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Circular plate behind an asset glyph. 32px default. Soft-gray plate.
 * Pass a `symbol` (letter/glyph) or children (e.g. an <img> logo).
 */
function AssetIcon({
  symbol,
  color,
  size = 32,
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: size,
      height: size,
      borderRadius: "var(--radius-full)",
      background: color || "var(--color-surface-strong)",
      color: color ? "#fff" : "var(--color-ink)",
      fontFamily: "var(--font-sans)",
      fontWeight: 700,
      fontSize: size * 0.44,
      flex: "none",
      ...style
    }
  }, rest), children || symbol);
}
Object.assign(__ds_scope, { AssetIcon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/trading/AssetIcon.jsx", error: String((e && e.message) || e) }); }

// components/trading/PriceCell.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Inline price-change cell — COLOR ONLY, never a background fill.
 * Green up / red down, rendered in mono number type.
 */
function PriceCell({
  value,
  direction,
  showSign = true,
  style,
  ...rest
}) {
  const dir = direction || (typeof value === "number" ? value >= 0 ? "up" : "down" : "up");
  const up = dir === "up";
  const text = typeof value === "number" ? `${showSign ? value >= 0 ? "+" : "" : ""}${value.toFixed(2)}%` : value;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "var(--type-number-size)",
      fontWeight: "var(--type-number-weight)",
      lineHeight: "var(--type-number-lh)",
      color: up ? "var(--color-semantic-up)" : "var(--color-semantic-down)",
      ...style
    }
  }, rest), text);
}
Object.assign(__ds_scope, { PriceCell });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/trading/PriceCell.jsx", error: String((e && e.message) || e) }); }

// components/trading/AssetRow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Horizontal asset list row (Explore / Wealth). Hairline divider,
 * 32px circular glyph, name + ticker, optional sparkline, mono price,
 * green/red 24h change cell. Set last to drop the bottom divider.
 */
function AssetRow({
  name,
  ticker,
  price,
  change,
  spark,
  color,
  symbol,
  last = false,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "grid",
      gridTemplateColumns: "auto 1fr auto auto auto",
      alignItems: "center",
      gap: "var(--space-base)",
      padding: "16px 8px",
      borderBottom: last ? "none" : "var(--border-hairline)",
      fontFamily: "var(--font-sans)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.AssetIcon, {
    symbol: symbol || (name ? name[0] : "?"),
    color: color
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 2,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--type-title-md-size)",
      fontWeight: 600,
      color: "var(--color-ink)",
      lineHeight: 1.2
    }
  }, name), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      color: "var(--color-muted)"
    }
  }, ticker)), spark ? /*#__PURE__*/React.createElement(__ds_scope.Sparkline, {
    values: spark
  }) : /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "var(--type-number-size)",
      fontWeight: 500,
      color: "var(--color-ink)",
      textAlign: "right"
    }
  }, price), /*#__PURE__*/React.createElement(__ds_scope.PriceCell, {
    value: change,
    style: {
      textAlign: "right",
      minWidth: 72
    }
  }));
}
Object.assign(__ds_scope, { AssetRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/trading/AssetRow.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/Explore.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Explore — light editorial page: big price chart + asset list. */
const {
  Button,
  TopNav,
  Card,
  Badge,
  Chart,
  AssetRow,
  SearchInput
} = window.DesignSystem_981b84;
const ASSETS = [{
  name: "Bitcoin",
  ticker: "BTC",
  price: "$61,240.55",
  change: 4.2,
  color: "#f4b000",
  symbol: "₿",
  spark: [40, 42, 41, 45, 48, 47, 52, 54]
}, {
  name: "Ethereum",
  ticker: "ETH",
  price: "$3,410.12",
  change: -1.8,
  color: "#627eea",
  symbol: "Ξ",
  spark: [60, 58, 59, 55, 54, 56, 52, 50]
}, {
  name: "Solana",
  ticker: "SOL",
  price: "$146.03",
  change: 7.6,
  color: "#14f195",
  symbol: "◎",
  spark: [20, 24, 22, 28, 30, 34, 33, 38]
}, {
  name: "USD Coin",
  ticker: "USDC",
  price: "$1.00",
  change: 0.01,
  color: "#2775ca",
  symbol: "$",
  spark: [30, 30, 30, 30, 30, 30, 30, 30]
}, {
  name: "Cardano",
  ticker: "ADA",
  price: "$0.44",
  change: -3.1,
  color: "#0033ad",
  symbol: "₳",
  spark: [50, 49, 48, 46, 45, 44, 43, 42]
}];
function Explore() {
  const big = [42, 46, 44, 48, 52, 50, 54, 58, 55, 60, 64, 62, 66, 70, 68, 74];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-sans)",
      background: "var(--color-canvas)",
      minHeight: "100%"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      borderBottom: "1px solid var(--color-hairline)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement(TopNav, {
    variant: "light"
  }))), /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: 1200,
      margin: "0 auto",
      padding: "64px 24px 96px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement(Badge, null, "Explore")), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 400,
      fontSize: 64,
      letterSpacing: "-1.6px",
      lineHeight: 1,
      margin: "0 0 40px"
    }
  }, "Prices"), /*#__PURE__*/React.createElement(Card, {
    variant: "feature",
    hoverLift: false,
    style: {
      marginBottom: 48,
      padding: 32
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      fontWeight: 600,
      color: "var(--color-ink)"
    }
  }, "Bitcoin \xB7 BTC"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 40,
      fontWeight: 500,
      letterSpacing: "-1px",
      marginTop: 6
    }
  }, "$61,240.55")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 18,
      fontWeight: 500,
      color: "var(--color-semantic-up)"
    }
  }, "+4.20% (24h)")), /*#__PURE__*/React.createElement(Chart, {
    values: big,
    tone: "up",
    height: 220
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 400,
      fontSize: 32,
      letterSpacing: "-0.4px",
      margin: 0
    }
  }, "Top assets"), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 280
    }
  }, /*#__PURE__*/React.createElement(SearchInput, {
    placeholder: "Search assets"
  }))), /*#__PURE__*/React.createElement("div", null, ASSETS.map((a, i) => /*#__PURE__*/React.createElement(AssetRow, _extends({
    key: a.ticker
  }, a, {
    last: i === ASSETS.length - 1
  }))))));
}
window.Explore = Explore;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/Explore.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/Home.jsx
try { (() => {
/* Marketing homepage — signature dark hero + floating product-UI cards,
   feature grid, soft-gray band. Composes DS primitives from the bundle. */
const {
  Button,
  TopNav,
  Card,
  Badge,
  Chart,
  AssetRow,
  Sparkline
} = window.DesignSystem_981b84;
function HeroDark() {
  const series = [42, 45, 44, 49, 52, 50, 58, 55, 61, 64, 62, 70];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--color-surface-dark)",
      color: "var(--color-on-dark)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement(TopNav, {
    variant: "on-dark"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: "0 auto",
      padding: "96px 24px",
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 48,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "brand"
  }, "Institutional grade")), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 400,
      fontSize: 80,
      lineHeight: 1,
      letterSpacing: "-2px",
      margin: 0
    }
  }, "The future of money is here"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 18,
      lineHeight: 1.5,
      color: "var(--color-on-dark-soft)",
      maxWidth: 440,
      margin: "24px 0 32px"
    }
  }, "Buy, sell, and manage hundreds of assets on the most trusted crypto platform. Quiet, secure, built to last."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "cta"
  }, "Get started"), /*#__PURE__*/React.createElement(Button, {
    variant: "outline-on-dark",
    size: "cta",
    onDark: true
  }, "See pricing"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: 420
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      right: 0,
      top: 20,
      width: 380,
      transform: "rotate(2deg)"
    }
  }, /*#__PURE__*/React.createElement(Card, {
    variant: "product-dark",
    hoverLift: false
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "var(--color-on-dark-soft)"
    }
  }, "Portfolio balance"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 34,
      fontWeight: 500,
      letterSpacing: "-0.5px",
      margin: "4px 0 2px"
    }
  }, "$128,904.22"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 15,
      color: "var(--color-semantic-up)",
      marginBottom: 16
    }
  }, "+$4,182.19 (3.35%) today"), /*#__PURE__*/React.createElement(Chart, {
    values: series,
    tone: "up",
    grid: false,
    height: 120
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 0,
      bottom: 0,
      width: 300,
      transform: "rotate(-3deg)"
    }
  }, /*#__PURE__*/React.createElement(Card, {
    variant: "product-dark",
    hoverLift: false
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "var(--color-on-dark-soft)",
      marginBottom: 12
    }
  }, "Watchlist"), /*#__PURE__*/React.createElement(AssetRow, {
    name: "Bitcoin",
    ticker: "BTC",
    price: "$61,240",
    change: 4.2,
    color: "#f4b000",
    symbol: "\u20BF"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: -1
    }
  }), /*#__PURE__*/React.createElement(AssetRow, {
    name: "Ethereum",
    ticker: "ETH",
    price: "$3,410",
    change: -1.8,
    color: "#627eea",
    symbol: "\u039E",
    last: true
  }))))));
}
function FeatureGrid() {
  const items = [{
    t: "Trade in minutes",
    d: "Get started with as little as $1. Buy and sell hundreds of assets instantly."
  }, {
    t: "Bank-grade security",
    d: "Cold storage, insurance, and 24/7 monitoring keep your assets protected."
  }, {
    t: "Earn while you hold",
    d: "Put your crypto to work with staking rewards on eligible assets."
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: 1200,
      margin: "0 auto",
      padding: "96px 24px"
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 400,
      fontSize: 52,
      letterSpacing: "-1.3px",
      lineHeight: 1,
      margin: "0 0 48px",
      maxWidth: 640
    }
  }, "A calm place to build your wealth"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr 1fr",
      gap: 24
    }
  }, items.map(it => /*#__PURE__*/React.createElement(Card, {
    key: it.t,
    variant: "feature"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 48,
      height: 48,
      borderRadius: "var(--radius-full)",
      background: "rgba(0,82,255,0.10)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 20,
      color: "var(--color-primary)",
      fontWeight: 700
    }
  }, "\u25C6"), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 18,
      fontWeight: 600,
      margin: "0 0 8px",
      color: "var(--color-ink)"
    }
  }, it.t), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 16,
      lineHeight: 1.5,
      color: "var(--color-body)",
      margin: 0
    }
  }, it.d)))));
}
function Home() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-sans)",
      background: "var(--color-canvas)"
    }
  }, /*#__PURE__*/React.createElement(HeroDark, null), /*#__PURE__*/React.createElement(FeatureGrid, null));
}
window.Home = Home;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/Home.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/Pricing.jsx
try { (() => {
/* Developer pricing + pre-footer CTA band + footer. */
const {
  Button,
  PricingTier,
  Badge
} = window.DesignSystem_981b84;
const FOOTER = {
  Company: ["About", "Careers", "Press", "Blog"],
  Individuals: ["Buy & sell", "Wallet", "Card", "Earn"],
  Businesses: ["Prime", "Custody", "Payments"],
  Developers: ["Docs", "APIs", "Status", "GitHub"],
  Legal: ["Privacy", "Terms", "Cookies"],
  Support: ["Help", "Contact", "Security"]
};
function Pricing() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-sans)",
      background: "var(--color-canvas)"
    }
  }, /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: 1200,
      margin: "0 auto",
      padding: "96px 24px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      marginBottom: 48
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement(Badge, null, "Developer platform")), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 400,
      fontSize: 52,
      letterSpacing: "-1.3px",
      lineHeight: 1,
      margin: 0
    }
  }, "Build on Coinbase")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr 1fr",
      gap: 24,
      alignItems: "stretch"
    }
  }, /*#__PURE__*/React.createElement(PricingTier, {
    name: "Starter",
    price: "$0",
    features: ["1 project", "10k requests / mo", "Community support"],
    cta: "Start free"
  }), /*#__PURE__*/React.createElement(PricingTier, {
    name: "Scale",
    price: "$99",
    featured: true,
    features: ["Unlimited projects", "5M requests / mo", "99.9% uptime SLA", "Priority support"],
    cta: "Get started"
  }), /*#__PURE__*/React.createElement(PricingTier, {
    name: "Enterprise",
    price: "Custom",
    period: "",
    features: ["Volume pricing", "Dedicated infra", "Solutions engineer", "SSO & audit logs"],
    cta: "Contact sales"
  }))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--color-surface-dark)",
      color: "var(--color-on-dark)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 900,
      margin: "0 auto",
      padding: "96px 24px",
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 400,
      fontSize: 44,
      lineHeight: 1.09,
      letterSpacing: "-1px",
      margin: "0 0 24px"
    }
  }, "Take control of your money"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 16,
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "cta"
  }, "Get started"), /*#__PURE__*/React.createElement(Button, {
    variant: "outline-on-dark",
    size: "cta",
    onDark: true
  }, "Talk to sales")))), /*#__PURE__*/React.createElement("footer", {
    style: {
      maxWidth: 1200,
      margin: "0 auto",
      padding: "64px 24px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(6, 1fr)",
      gap: 24
    }
  }, Object.entries(FOOTER).map(([col, links]) => /*#__PURE__*/React.createElement("div", {
    key: col
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: "var(--color-ink)",
      marginBottom: 16
    }
  }, col), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: "none",
      margin: 0,
      padding: 0,
      display: "flex",
      flexDirection: "column",
      gap: 12
    }
  }, links.map(l => /*#__PURE__*/React.createElement("li", {
    key: l
  }, /*#__PURE__*/React.createElement("a", {
    style: {
      fontSize: 14,
      color: "var(--color-body)",
      textDecoration: "none",
      cursor: "pointer"
    }
  }, l))))))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "1px solid var(--color-hairline)",
      marginTop: 48,
      paddingTop: 24,
      fontSize: 13,
      color: "var(--color-muted)"
    }
  }, "\xA9 2026 \xB7 Crypto services are provided by regulated entities. This is a design-system recreation, not affiliated with Coinbase.")));
}
window.Pricing = Pricing;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/Pricing.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.PricingTier = __ds_scope.PricingTier;

__ds_ns.Chart = __ds_scope.Chart;

__ds_ns.Sparkline = __ds_scope.Sparkline;

__ds_ns.SearchInput = __ds_scope.SearchInput;

__ds_ns.TextInput = __ds_scope.TextInput;

__ds_ns.TopNav = __ds_scope.TopNav;

__ds_ns.AssetIcon = __ds_scope.AssetIcon;

__ds_ns.AssetRow = __ds_scope.AssetRow;

__ds_ns.PriceCell = __ds_scope.PriceCell;

})();
