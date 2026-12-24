import { useState, useRef, useCallback } from "react";
import { Icon } from "@iconify/react";

const clamp = (val, min, max) => Math.min(max, Math.max(min, val));

// * Conversiones entre HSV, RGB, HEX y HSL
const hsvToRgb = (h, s, v) => {
  const sn = s / 100;
  const vn = v / 100;
  const c = vn * sn;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = vn - c;
  let r = 0, g = 0, b = 0;

  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];

  return {
    r: Math.round((r + m) * 255),
    g: Math.round((g + m) * 255),
    b: Math.round((b + m) * 255),
  };
};

const rgbToHsv = (r, g, b) => {
  const rn = r / 255, gn = g / 255, bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  let h = 0;

  if (d !== 0) {
    if (max === rn) h = ((gn - bn) / d) % 6;
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    h = Math.round(h * 60);
    if (h < 0) h += 360;
  }

  return {
    h,
    s: max === 0 ? 0 : Math.round((d / max) * 100),
    v: Math.round(max * 100),
  };
};

const rgbToHex = (r, g, b) =>
  `#${[r, g, b].map((n) => n.toString(16).padStart(2, "0")).join("").toUpperCase()}`;

const hexToRgb = (hex) => {
  const clean = hex.replace("#", "").trim();
  if (!/^[0-9A-Fa-f]{6}$/.test(clean)) return null;
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
};

const rgbToHsl = (r, g, b) => {
  const rn = r / 255, gn = g / 255, bn = b / 255;
  const max = Math.max(rn, gn, bn), min = Math.min(rn, gn, bn);
  let h = 0, s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0);
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    h /= 6;
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
};

const hslToRgb = (h, s, l) => {
  const sn = s / 100, ln = l / 100;
  const c = (1 - Math.abs(2 * ln - 1)) * sn;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = ln - c / 2;
  let r = 0, g = 0, b = 0;

  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];

  return {
    r: Math.round((r + m) * 255),
    g: Math.round((g + m) * 255),
    b: Math.round((b + m) * 255),
  };
};

const ColorConverter = () => {
  const [hsv, setHsv] = useState({ h: 199, s: 94, v: 91 }); // #0EA5E9
  const [hexDigits, setHexDigits] = useState("0EA5E9");
  const [rgbVals, setRgbVals] = useState({ r: "14", g: "165", b: "233" });
  const [hslVals, setHslVals] = useState({ h: "199", s: "89", l: "48" });
  const [copiedKey, setCopiedKey] = useState("");

  const areaRef = useRef(null);

  const syncFromHsv = useCallback((nextHsv) => {
    setHsv(nextHsv);
    const rgb = hsvToRgb(nextHsv.h, nextHsv.s, nextHsv.v);
    const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
    setHexDigits(rgbToHex(rgb.r, rgb.g, rgb.b).slice(1));
    setRgbVals({ r: String(rgb.r), g: String(rgb.g), b: String(rgb.b) });
    setHslVals({ h: String(hsl.h), s: String(hsl.s), l: String(hsl.l) });
  }, []);

  const updateFromPointer = (clientX, clientY) => {
    const rect = areaRef.current?.getBoundingClientRect();
    if (!rect) return;
    const s = Math.round(clamp(((clientX - rect.left) / rect.width) * 100, 0, 100));
    const v = Math.round(clamp(100 - ((clientY - rect.top) / rect.height) * 100, 0, 100));
    syncFromHsv({ ...hsv, s, v });
  };

  const handlePointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromPointer(e.clientX, e.clientY);
  };

  const handlePointerMove = (e) => {
    if (e.buttons !== 1 && e.pointerType === "mouse") return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      updateFromPointer(e.clientX, e.clientY);
    }
  };

  // * Edición bidireccional desde HEX (solo 6 dígitos hexadecimales, # fijo)
  const handleHexChange = (val) => {
    const clean = val.replace(/[^0-9A-Fa-f]/g, "").slice(0, 6).toUpperCase();
    setHexDigits(clean);
    const rgb = hexToRgb(clean);
    if (rgb) {
      const nextHsv = rgbToHsv(rgb.r, rgb.g, rgb.b);
      const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
      setHsv(nextHsv);
      setRgbVals({ r: String(rgb.r), g: String(rgb.g), b: String(rgb.b) });
      setHslVals({ h: String(hsl.h), s: String(hsl.s), l: String(hsl.l) });
    }
  };

  // * Edición bidireccional desde RGB (solo dígitos 0-255 por canal)
  const handleRgbPartChange = (channel, raw) => {
    const digits = raw.replace(/\D/g, "").slice(0, 3);
    const next = { ...rgbVals, [channel]: digits };
    setRgbVals(next);
    if (next.r !== "" && next.g !== "" && next.b !== "") {
      const r = clamp(Number(next.r), 0, 255);
      const g = clamp(Number(next.g), 0, 255);
      const b = clamp(Number(next.b), 0, 255);
      const nextHsv = rgbToHsv(r, g, b);
      const hsl = rgbToHsl(r, g, b);
      setHsv(nextHsv);
      setHexDigits(rgbToHex(r, g, b).slice(1));
      setHslVals({ h: String(hsl.h), s: String(hsl.s), l: String(hsl.l) });
    }
  };

  // * Edición bidireccional desde HSL (solo dígitos por canal, % fijo)
  const handleHslPartChange = (channel, raw) => {
    const digits = raw.replace(/\D/g, "").slice(0, 3);
    const next = { ...hslVals, [channel]: digits };
    setHslVals(next);
    if (next.h !== "" && next.s !== "" && next.l !== "") {
      const h = clamp(Number(next.h), 0, 360);
      const s = clamp(Number(next.s), 0, 100);
      const l = clamp(Number(next.l), 0, 100);
      const rgb = hslToRgb(h, s, l);
      const nextHsv = rgbToHsv(rgb.r, rgb.g, rgb.b);
      setHsv(nextHsv);
      setHexDigits(rgbToHex(rgb.r, rgb.g, rgb.b).slice(1));
      setRgbVals({ r: String(rgb.r), g: String(rgb.g), b: String(rgb.b) });
    }
  };

  const handleCopy = async (key, value) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = value;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(""), 1500);
    } catch {
      // Silencioso si el navegador bloquea el portapapeles
    }
  };

  const currentRgb = hsvToRgb(hsv.h, hsv.s, hsv.v);
  const currentHex = rgbToHex(currentRgb.r, currentRgb.g, currentRgb.b);
  const fullHex = `#${hexDigits}`;
  const fullRgb = `rgb(${rgbVals.r}, ${rgbVals.g}, ${rgbVals.b})`;
  const fullHsl = `hsl(${hslVals.h}, ${hslVals.s}%, ${hslVals.l}%)`;

  return (
    <div className="grid place-items-center w-full text-sm">
      <div className="w-full max-w-xs space-y-2.5">
        {/* Área 2D de Saturación / Brillo integrada */}
        <div
          ref={areaRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          className="relative w-full h-28 rounded-lg cursor-crosshair select-none touch-none border border-zinc-700 overflow-hidden"
          style={{ backgroundColor: `hsl(${hsv.h}, 100%, 50%)` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-white to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
          <div
            className="absolute w-3.5 h-3.5 rounded-full border-2 border-white shadow-md -translate-x-1/2 -translate-y-1/2 pointer-events-none"
            style={{ left: `${hsv.s}%`, top: `${100 - hsv.v}%`, backgroundColor: currentHex }}
          />
        </div>

        {/* Barra de Tono (Hue) + Muestra de color */}
        <div className="flex items-center gap-2.5">
          <div
            className="w-7 h-7 rounded-md border border-zinc-700 shrink-0"
            style={{ backgroundColor: currentHex }}
            title={currentHex}
          />
          <input
            type="range"
            min="0"
            max="359"
            value={hsv.h}
            onChange={(e) => syncFromHsv({ ...hsv, h: Number(e.target.value) })}
            aria-label="Tono del color"
            className="w-full h-2.5 rounded-lg appearance-none cursor-pointer"
            style={{
              background:
                "linear-gradient(to right, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000)",
            }}
          />
        </div>

        {/* Inputs editables bidireccionales con formato fijo */}
        <div className="space-y-1.5">
          {/* HEX */}
          <div className="flex items-center justify-between gap-2 bg-zinc-900 border border-zinc-800 rounded-lg px-2.5 py-1.5">
            <span className="text-xs font-semibold text-sky-400 w-7 shrink-0">HEX</span>
            <div className="flex-1 min-w-0 flex items-center font-mono text-xs text-gray-200">
              <span className="text-zinc-500 select-none">#</span>
              <input
                type="text"
                value={hexDigits}
                onChange={(e) => handleHexChange(e.target.value)}
                maxLength={6}
                className="w-16 bg-transparent font-mono text-xs text-gray-200 outline-none border-none p-0 focus:ring-0 uppercase"
              />
            </div>
            <button
              type="button"
              onClick={() => handleCopy("hex", fullHex)}
              className="text-xs px-2 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-gray-300 shrink-0 inline-flex items-center"
              title="Copiar HEX"
            >
              <Icon icon={copiedKey === "hex" ? "ph:check" : "ph:copy"} className={copiedKey === "hex" ? "text-emerald-400" : ""} />
            </button>
          </div>

          {/* RGB */}
          <div className="flex items-center justify-between gap-2 bg-zinc-900 border border-zinc-800 rounded-lg px-2.5 py-1.5">
            <span className="text-xs font-semibold text-sky-400 w-7 shrink-0">RGB</span>
            <div className="flex-1 min-w-0 flex items-center font-mono text-xs text-gray-200">
              <span className="text-zinc-500 select-none">rgb(</span>
              <input
                type="text"
                inputMode="numeric"
                value={rgbVals.r}
                onChange={(e) => handleRgbPartChange("r", e.target.value)}
                className="w-7 text-center bg-transparent font-mono text-xs text-gray-200 outline-none border-none p-0 focus:ring-0"
              />
              <span className="text-zinc-500 select-none">,</span>
              <input
                type="text"
                inputMode="numeric"
                value={rgbVals.g}
                onChange={(e) => handleRgbPartChange("g", e.target.value)}
                className="w-7 text-center bg-transparent font-mono text-xs text-gray-200 outline-none border-none p-0 focus:ring-0"
              />
              <span className="text-zinc-500 select-none">,</span>
              <input
                type="text"
                inputMode="numeric"
                value={rgbVals.b}
                onChange={(e) => handleRgbPartChange("b", e.target.value)}
                className="w-7 text-center bg-transparent font-mono text-xs text-gray-200 outline-none border-none p-0 focus:ring-0"
              />
              <span className="text-zinc-500 select-none">)</span>
            </div>
            <button
              type="button"
              onClick={() => handleCopy("rgb", fullRgb)}
              className="text-xs px-2 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-gray-300 shrink-0 inline-flex items-center"
              title="Copiar RGB"
            >
              <Icon icon={copiedKey === "rgb" ? "ph:check" : "ph:copy"} className={copiedKey === "rgb" ? "text-emerald-400" : ""} />
            </button>
          </div>

          {/* HSL */}
          <div className="flex items-center justify-between gap-2 bg-zinc-900 border border-zinc-800 rounded-lg px-2.5 py-1.5">
            <span className="text-xs font-semibold text-sky-400 w-7 shrink-0">HSL</span>
            <div className="flex-1 min-w-0 flex items-center font-mono text-xs text-gray-200">
              <span className="text-zinc-500 select-none">hsl(</span>
              <input
                type="text"
                inputMode="numeric"
                value={hslVals.h}
                onChange={(e) => handleHslPartChange("h", e.target.value)}
                className="w-7 text-center bg-transparent font-mono text-xs text-gray-200 outline-none border-none p-0 focus:ring-0"
              />
              <span className="text-zinc-500 select-none">,</span>
              <input
                type="text"
                inputMode="numeric"
                value={hslVals.s}
                onChange={(e) => handleHslPartChange("s", e.target.value)}
                className="w-7 text-center bg-transparent font-mono text-xs text-gray-200 outline-none border-none p-0 focus:ring-0"
              />
              <span className="text-zinc-500 select-none">%,</span>
              <input
                type="text"
                inputMode="numeric"
                value={hslVals.l}
                onChange={(e) => handleHslPartChange("l", e.target.value)}
                className="w-7 text-center bg-transparent font-mono text-xs text-gray-200 outline-none border-none p-0 focus:ring-0"
              />
              <span className="text-zinc-500 select-none">%)</span>
            </div>
            <button
              type="button"
              onClick={() => handleCopy("hsl", fullHsl)}
              className="text-xs px-2 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-gray-300 shrink-0 inline-flex items-center"
              title="Copiar HSL"
            >
              <Icon icon={copiedKey === "hsl" ? "ph:check" : "ph:copy"} className={copiedKey === "hsl" ? "text-emerald-400" : ""} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ColorConverter;
