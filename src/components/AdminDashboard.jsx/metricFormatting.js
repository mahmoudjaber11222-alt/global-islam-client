const TREND_EPSILON = 0.0001;

function toNumber(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function sanitizeCount(value) {
  const parsed = toNumber(value);

  if (parsed === null || parsed <= 0) {
    return 0;
  }

  return Math.round(parsed);
}

function formatCount(value) {
  return sanitizeCount(value).toLocaleString("en-US");
}

function normalizePercent(value) {
  const parsed = toNumber(value);

  if (parsed === null || parsed <= 0) {
    return 0;
  }

  return Math.min(parsed, 100);
}

function formatPercent(value) {
  return `${normalizePercent(value).toFixed(1)}%`;
}

function formatSignedPercent(value) {
  const parsed = toNumber(value);

  if (parsed === null) {
    return null;
  }

  const absoluteValue = Math.abs(parsed);
  const decimals = absoluteValue >= 100 ? 0 : 1;
  const prefix = parsed > 0 ? "+" : parsed < 0 ? "-" : "";

  return `${prefix}${absoluteValue.toFixed(decimals)}%`;
}

function getTrendTone(direction) {
  if (direction === "up") return "success";
  if (direction === "down") return "warning";
  return "muted";
}

function buildTrendSummary({
  currentValue,
  trend,
  previousLabel,
  noPreviousLabel = "No previous data"
}) {
  const hasCurrentValue = toNumber(currentValue) !== null;
  const current = hasCurrentValue ? sanitizeCount(currentValue) : null;
  const ratio = toNumber(trend?.value);
  const type = trend?.type;

  if (!["+", "-", "="].includes(type) || ratio === null || ratio < 0) {
    return {
      shortLabel: "No comparison",
      detail: `No comparison available for ${previousLabel}`,
      tone: "muted",
      direction: "flat",
      percentage: null
    };
  }

  if (type === "=") {
    return {
      shortLabel: "No change",
      detail: `No change vs ${previousLabel}`,
      tone: "muted",
      direction: "flat",
      percentage: 0
    };
  }

  if (current === 0 && type === "-") {
    return {
      shortLabel: "-100%",
      detail: `-100% vs ${previousLabel}`,
      tone: "warning",
      direction: "down",
      percentage: -100
    };
  }

  if (ratio <= 0) {
    return {
      shortLabel: noPreviousLabel,
      detail: `${noPreviousLabel} for ${previousLabel}`,
      tone: "muted",
      direction: "flat",
      percentage: null
    };
  }

  if (hasCurrentValue) {
    const inferredPrevious = current / ratio;
    const roundedPrevious = Math.round(inferredPrevious);
    const canUsePrevious =
      Number.isFinite(inferredPrevious) &&
      roundedPrevious >= 0 &&
      Math.abs(inferredPrevious - roundedPrevious) < TREND_EPSILON;

    if (!canUsePrevious) {
      return {
        shortLabel: "No comparison",
        detail: `No reliable comparison available for ${previousLabel}`,
        tone: "muted",
        direction: "flat",
        percentage: null
      };
    }

    if (roundedPrevious === 0) {
      return {
        shortLabel: "New",
        detail: `New vs ${previousLabel}`,
        tone: "success",
        direction: "up",
        percentage: null
      };
    }

    const ambiguousMinimalBaseline =
      type === "+" &&
      current > 1 &&
      Math.abs(ratio - current) < TREND_EPSILON;

    if (ambiguousMinimalBaseline) {
      return {
        shortLabel: "New",
        detail: "Previous baseline was unavailable or too small to compare safely",
        tone: "success",
        direction: "up",
        percentage: null
      };
    }
  }

  const percentChange = (ratio - 1) * 100;
  const formatted = formatSignedPercent(percentChange);
  const direction =
    percentChange > 0 ? "up" : percentChange < 0 ? "down" : "flat";

  return {
    shortLabel: formatted ?? "No change",
    detail: `${formatted ?? "0%"} vs ${previousLabel}`,
    tone: getTrendTone(direction),
    direction,
    percentage: percentChange
  };
}

function normalizeCountryMetrics(items) {
  if (!Array.isArray(items)) {
    return [];
  }

  return items.map((item) => ({
    ...item,
    count: sanitizeCount(item?.freq),
    share: normalizePercent(item?.percent)
  }));
}

export {
  buildTrendSummary,
  formatCount,
  formatPercent,
  normalizeCountryMetrics,
  sanitizeCount
};
