import React, { useMemo } from "react";
import { THEMES } from "../../constants/theme";
import { useTheme } from "../../context/ThemeContext";

const GLYPHS = {
  A: ["011110", "110011", "110011", "111111", "110011", "110011", "110011"],
  B: ["111110", "110011", "110011", "111110", "110011", "111111", "111110"],
  C: ["01111", "11000", "11000", "11000", "11000", "11011", "01111"],
  D: ["111110", "110011", "110011", "110011", "110011", "111111", "111110"],
  E: ["11111", "11000", "11000", "11110", "11000", "11111", "11111"],
  F: ["11111", "11000", "11000", "11110", "11000", "11000", "11000"],
  G: ["011110", "110000", "110000", "110111", "110011", "110011", "011110"],
  H: ["110011", "110011", "110011", "111111", "110011", "110011", "110011"],
  I: ["1111", "0110", "0110", "0110", "0110", "1111", "1111"],
  J: ["00111", "00011", "00011", "00011", "11011", "11111", "01110"],
  K: ["110011", "110110", "111100", "111000", "111100", "110110", "110011"],
  L: ["11000", "11000", "11000", "11000", "11000", "11111", "11111"],
  M: ["1100011", "1110111", "1111111", "1101011", "1100011", "1100011", "1100011"],
  N: ["110011", "111011", "111111", "110111", "110011", "110011", "110011"],
  O: ["011110", "110011", "110011", "110011", "110011", "110011", "011110"],
  P: ["111110", "110011", "110011", "111110", "110000", "110000", "110000"],
  Q: ["011110", "110011", "110011", "110011", "110111", "111110", "011101"],
  R: ["111110", "110011", "110011", "111110", "110100", "110111", "110011"],
  S: ["01111", "11000", "11000", "01110", "00011", "11111", "11110"],
  T: ["111111", "001100", "001100", "001100", "001100", "001100", "001100"],
  U: ["110011", "110011", "110011", "110011", "110011", "111111", "011110"],
  V: ["110011", "110011", "110011", "110011", "011110", "011110", "001100"],
  W: ["1100011", "1100011", "1100011", "1101011", "1111111", "1110111", "1100011"],
  X: ["110011", "110011", "011110", "001100", "011110", "110011", "110011"],
  Y: ["110011", "110011", "011110", "001100", "001100", "001100", "001100"],
  Z: ["111111", "000011", "000110", "001100", "011000", "111111", "111111"],
  ".": ["000", "000", "000", "000", "000", "110", "110"],
  "-": ["00000", "00000", "00000", "11111", "00000", "00000", "00000"]
};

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

  const { cols, rows, cells, sweepBuckets } = useMemo(() => {
    const clean = String(text || "ABDUL RASHEED")
      .toUpperCase()
      .replace(/\s+YP$/, "")
      .slice(0, 18);
    const tokens = clean.split("");
    const spaceCols = 4;
    const padX = 2;
    const padY = 1;

    let textCols = 0;
    tokens.forEach((ch, idx) => {
      const w = ch === " " ? spaceCols : (GLYPHS[ch]?.[0]?.length ?? 5);
      textCols += w;
      if (idx < tokens.length - 1) textCols += 1;
    });

    const totalCols = Math.max(83, textCols + padX * 2);
    const totalRows = 7 + padY * 2;
    const offsetX = Math.floor((totalCols - textCols) / 2);

    const matrix = Array.from({ length: totalRows }, () => Array(totalCols).fill(false));
    let curCol = offsetX;
    tokens.forEach((ch) => {
      if (ch === " ") {
        curCol += spaceCols + 1;
        return;
      }
      const glyph = GLYPHS[ch] || GLYPHS["-"];
      const gw = glyph[0].length;
      for (let r = 0; r < 7; r += 1) {
        for (let c = 0; c < gw; c += 1) {
          if (glyph[r][c] === "1") {
            matrix[padY + r][curCol + c] = true;
          }
        }
      }
      curCol += gw + 1;
    });

    const rand = mulberry32(424242);
    const buckets = 24;
    const items = [];
    for (let r = 0; r < totalRows; r += 1) {
      for (let c = 0; c < totalCols; c += 1) {
        items.push({
          r,
          c,
          lit: matrix[r][c],
          randLevel: Math.floor(rand() * 5),
          bucket: Math.min(buckets - 1, Math.floor((c / totalCols) * buckets))
        });
      }
    }

    return { cols: totalCols, rows: totalRows, cells: items, sweepBuckets: buckets };
  }, [text]);

  const step = 14;
  const size = 12;
  const width = cols * step - (step - size);
  const height = rows * step - (step - size);

  const keyframeCss = useMemo(() => {
    let css = "";
    for (let b = 0; b < sweepBuckets; b += 1) {
      const tCol = 7 + (b / (sweepBuckets - 1)) * 14;
      const tSweep = 25 + (b / (sweepBuckets - 1)) * 10;
      const tSweep2 = 58 + (b / (sweepBuckets - 1)) * 10;
      css += `
        @keyframes px-base-${b} {
          0%, 1% { opacity: 0; transform: scale(0.4); }
          5%, 90% { opacity: 0.48; transform: scale(1); }
          95%, 100% { opacity: 0; transform: scale(0.4); }
        }
        @keyframes px-rand-${b} {
          0%, 1% { opacity: 0; transform: scale(0.3); }
          4%, ${tCol.toFixed(2)}% { opacity: 1; transform: scale(1); }
          ${(tCol + 3).toFixed(2)}%, 100% { opacity: 0; transform: scale(0.6); }
        }
        @keyframes px-lit-${b} {
          0%, ${(tCol - 1).toFixed(2)}% { opacity: 0; transform: scale(0.4); fill: ${pixelLit}; }
          ${(tCol + 2).toFixed(2)}% { opacity: 1; transform: scale(1.12); fill: ${pixelPeak}; }
          ${(tCol + 4.5).toFixed(2)}%, ${(tSweep - 1).toFixed(2)}% { opacity: 1; transform: scale(1); fill: ${pixelLit}; }
          ${(tSweep + 1.5).toFixed(2)}% { opacity: 1; transform: scale(1.06); fill: ${pixelFlash}; }
          ${(tSweep + 4).toFixed(2)}%, ${(tSweep2 - 1).toFixed(2)}% { opacity: 1; transform: scale(1); fill: ${pixelLit}; }
          ${(tSweep2 + 1.5).toFixed(2)}% { opacity: 1; transform: scale(1.06); fill: ${pixelFlash}; }
          ${(tSweep2 + 4).toFixed(2)}%, 90% { opacity: 1; transform: scale(1); fill: ${pixelLit}; }
          95%, 100% { opacity: 0; transform: scale(0.4); fill: ${pixelLit}; }
        }
      `;
    }
    return css;
  }, [sweepBuckets, pixelLit, pixelPeak, pixelFlash]);

  return (
    <div className="pixel-name-wrap" aria-label={text}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="pixel-name-svg"
        role="img"
        aria-label={text}
      >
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
                rx="1.5"
                fill={squares[0]}
                opacity="0.48"
              />
              {cell.randLevel > 0 && (
                <rect
                  className="px-sq"
                  style={{ animationName: `px-rand-${cell.bucket}` }}
                  x={x}
                  y={y}
                  width={size}
                  height={size}
                  rx="1.5"
                  fill={squares[cell.randLevel]}
                  opacity="0"
                />
              )}
              {cell.lit && (
                <rect
                  className="px-sq"
                  style={{ animationName: `px-lit-${cell.bucket}` }}
                  x={x}
                  y={y}
                  width={size}
                  height={size}
                  rx="1.5"
                  fill={pixelLit}
                  opacity="1"
                />
              )}
            </React.Fragment>
          );
        })}
      </svg>
    </div>
  );
};
