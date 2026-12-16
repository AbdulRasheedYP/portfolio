import React, { useId, useMemo } from "react";
import { THEMES } from "../../constants/theme";
import { useTheme } from "../../context/ThemeContext";
import { SOLID_GLYPHS } from "./solidFontPaths";

function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const PixelNameBanner = ({ text = "ABDUL RASHEED" }) => {
  const { theme } = useTheme();
  const { squares, pixelLit, pixelPeak, pixelFlash } = THEMES[theme] || THEMES.light;
  const uid = useId().replace(/:/g, "");
  const clipId = `solid-name-clip-${uid}`;
  const sheenId = `solid-name-sheen-${uid}`;

  const step = 15;
  const size = 12;

  const { cols, rows, cells, letters, sweepBuckets } = useMemo(() => {
    const clean = String(text || "ABDUL RASHEED")
      .toUpperCase()
      .replace(/\s+YP$/, "")
      .slice(0, 16);
    const tokens = clean.split("");
    const spaceCols = 3;
    const padX = 2;
    const padY = 1;

    let textCols = 0;
    tokens.forEach((ch, idx) => {
      textCols += ch === " " ? spaceCols : 5;
      if (idx < tokens.length - 1) textCols += 1;
    });

    const totalCols = Math.max(72, textCols + padX * 2);
    const totalRows = 7 + padY * 2;
    const offsetX = Math.floor((totalCols - textCols) / 2);

    const glyphItems = [];
    let curCol = offsetX;
    tokens.forEach((ch, idx) => {
      if (ch === " ") {
        curCol += spaceCols + 1;
        return;
      }
      const d = SOLID_GLYPHS[ch];
      if (d) {
        glyphItems.push({
          key: `${idx}-${ch}`,
          x: curCol * step,
          y: padY * step,
          d,
          colRatio: (curCol + 2.5) / totalCols
        });
      }
      curCol += 6;
    });

    const rand = mulberry32(424242);
    const buckets = 24;
    const items = [];
    for (let r = 0; r < totalRows; r += 1) {
      for (let c = 0; c < totalCols; c += 1) {
        items.push({
          r,
          c,
          randLevel: Math.floor(rand() * 5),
          bucket: Math.min(buckets - 1, Math.floor((c / totalCols) * buckets))
        });
      }
    }

    return {
      cols: totalCols,
      rows: totalRows,
      cells: items,
      letters: glyphItems,
      sweepBuckets: buckets
    };
  }, [text]);

  const width = cols * step - (step - size);
  const height = rows * step - (step - size);

  const keyframeCss = useMemo(() => {
    let css = "";
    for (let b = 0; b < sweepBuckets; b += 1) {
      const tCol = 7 + (b / (sweepBuckets - 1)) * 14;
      css += `
        @keyframes px-base-${b} {
          0%, 1% { opacity: 0; transform: scale(0.4); }
          5%, 90% { opacity: 0.42; transform: scale(1); }
          95%, 100% { opacity: 0; transform: scale(0.4); }
        }
        @keyframes px-rand-${b} {
          0%, 1% { opacity: 0; transform: scale(0.3); }
          4%, ${tCol.toFixed(2)}% { opacity: 1; transform: scale(1); }
          ${(tCol + 3).toFixed(2)}%, 100% { opacity: 0; transform: scale(0.6); }
        }
      `;
    }

    letters.forEach((lt, idx) => {
      const tIn = 7 + lt.colRatio * 14;
      css += `
        @keyframes solid-lt-${uid}-${idx} {
          0%, ${(tIn - 1).toFixed(2)}% { opacity: 0; transform: scale(0.92); fill: ${pixelLit}; }
          ${(tIn + 2.2).toFixed(2)}% { opacity: 1; transform: scale(1.03); fill: ${pixelPeak}; }
          ${(tIn + 4.8).toFixed(2)}%, 90% { opacity: 1; transform: scale(1); fill: ${pixelLit}; }
          95%, 100% { opacity: 0; transform: scale(0.96); fill: ${pixelLit}; }
        }
      `;
    });

    const sweepW = Math.round(width * 0.28);
    css += `
      @keyframes solid-sheen-${uid} {
        0%, 23% { opacity: 0; transform: translateX(${-sweepW}px); }
        25% { opacity: 0.75; }
        38% { opacity: 0.75; transform: translateX(${width + sweepW}px); }
        39%, 56% { opacity: 0; transform: translateX(${-sweepW}px); }
        58% { opacity: 0.75; }
        71% { opacity: 0.75; transform: translateX(${width + sweepW}px); }
        72%, 100% { opacity: 0; transform: translateX(${width + sweepW}px); }
      }
      @media (prefers-reduced-motion: reduce) {
        .solid-letter-${uid} {
          animation: none !important;
          opacity: 1 !important;
        }
        .solid-sheen-rect-${uid} {
          animation: none !important;
          opacity: 0 !important;
        }
      }
    `;

    return css;
  }, [sweepBuckets, letters, width, uid, pixelLit, pixelPeak]);

  const sweepWidth = Math.round(width * 0.28);

  return (
    <div className="pixel-name-wrap" aria-label={text}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="pixel-name-svg"
        role="img"
        aria-label={text}
      >
        <defs>
          <clipPath id={clipId}>
            {letters.map((lt) => (
              <path
                key={lt.key}
                d={lt.d}
                transform={`translate(${lt.x}, ${lt.y})`}
                clipRule="evenodd"
              />
            ))}
          </clipPath>
          <linearGradient id={sheenId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={pixelFlash} stopOpacity="0" />
            <stop offset="50%" stopColor={pixelFlash} stopOpacity="0.65" />
            <stop offset="100%" stopColor={pixelFlash} stopOpacity="0" />
          </linearGradient>
        </defs>

        <style>{keyframeCss}</style>

        {cells.map((cell) => {
          const x = cell.c * step;
          const y = cell.r * step;
          return (
            <React.Fragment key={`${cell.r}-${cell.c}`}>
              <rect
                className="px-sq"
                style={{ animationName: `px-base-${cell.bucket}` }}
                x={x}
                y={y}
                width={size}
                height={size}
                rx="2.6"
                fill={squares[0]}
                opacity="0.42"
              />
              {cell.randLevel > 0 && (
                <rect
                  className="px-sq"
                  style={{ animationName: `px-rand-${cell.bucket}` }}
                  x={x}
                  y={y}
                  width={size}
                  height={size}
                  rx="2.6"
                  fill={squares[cell.randLevel]}
                  opacity="0"
                />
              )}
            </React.Fragment>
          );
        })}

        {letters.map((lt, idx) => (
          <g key={lt.key} transform={`translate(${lt.x}, ${lt.y})`}>
            <path
              className={`px-sq solid-letter-${uid}`}
              style={{ animationName: `solid-lt-${uid}-${idx}` }}
              d={lt.d}
              fillRule="evenodd"
              fill={pixelLit}
              opacity="1"
            />
          </g>
        ))}

        <g clipPath={`url(#${clipId})`} pointerEvents="none">
          <rect
            className={`px-sq solid-sheen-rect-${uid}`}
            style={{ animationName: `solid-sheen-${uid}` }}
            x={0}
            y={0}
            width={sweepWidth}
            height={height}
            fill={`url(#${sheenId})`}
            opacity="0"
          />
        </g>
      </svg>
    </div>
  );
};
