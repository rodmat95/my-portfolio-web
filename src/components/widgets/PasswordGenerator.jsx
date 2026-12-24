import { useState, useEffect, useCallback } from "react";
import { Icon } from "@iconify/react";

const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWER = "abcdefghijklmnopqrstuvwxyz";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$^&*(){}[]=<>/,.";
const AMBIGUOUS_REGEX = /[0Oo1lI]/g;

// * Genera un entero aleatorio criptográficamente seguro en [0, max)
const getRandomInt = (max) => {
  const array = new Uint32Array(1);
  window.crypto.getRandomValues(array);
  return Math.floor((array[0] / (0xffffffff + 1)) * max);
};

const PasswordGenerator = () => {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(true);
  const [copied, setCopied] = useState(false);
  const [note, setNote] = useState({ text: "", mode: "info", show: false });

  const [length, setLength] = useState(16);
  const [upperCaseChecked, setUpperCaseChecked] = useState(true);
  const [lowerCaseChecked, setLowerCaseChecked] = useState(true);
  const [numbersChecked, setNumbersChecked] = useState(true);
  const [symbolsChecked, setSymbolsChecked] = useState(true);
  const [excludeAmbiguous, setExcludeAmbiguous] = useState(false);

  const showNote = (text, noteMode) => {
    setNote({ text, mode: noteMode, show: true });
    setTimeout(() => {
      setNote((prev) => ({ ...prev, show: false }));
    }, 3000);
  };

  // * Construye el pool de caracteres activos según las opciones de KeePass
  const getActivePool = useCallback(() => {
    let pool = "";
    if (upperCaseChecked) pool += UPPER;
    if (lowerCaseChecked) pool += LOWER;
    if (numbersChecked) pool += NUMBERS;
    if (symbolsChecked) pool += SYMBOLS;
    if (excludeAmbiguous) pool = pool.replace(AMBIGUOUS_REGEX, "");
    return pool;
  }, [upperCaseChecked, lowerCaseChecked, numbersChecked, symbolsChecked, excludeAmbiguous]);

  const generatePassword = useCallback(() => {
    const pool = getActivePool();
    if (!pool.length) {
      setPassword("");
      showNote("¡Selecciona al menos una opción!", "error");
      return;
    }

    let result = "";
    for (let i = 0; i < length; i++) {
      result += pool[getRandomInt(pool.length)];
    }
    setPassword(result);
  }, [getActivePool, length]);

  // * Regenera automáticamente al cambiar longitud u opciones (comportamiento KeePass)
  useEffect(() => {
    generatePassword();
  }, [generatePassword]);

  const handleCopy = async () => {
    if (!password) {
      showNote("Genera una contraseña primero.", "error");
      return;
    }

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(password);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = password;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      showNote("No se pudo copiar al portapapeles.", "error");
    }
  };

  // * Cálculo de entropía efectiva estilo KeePass (penaliza repeticiones y secuencias en la cadena generada)
  const poolSize = getActivePool().length;
  const calculateEffectiveEntropy = (pwd, size) => {
    if (!pwd || size <= 0) return 0;

    const charCounts = {};
    let repeats = 0;
    let sequences = 0;

    for (let i = 0; i < pwd.length; i++) {
      const ch = pwd[i];
      charCounts[ch] = (charCounts[ch] || 0) + 1;
      if (charCounts[ch] > 1) {
        repeats += 1;
      }
      if (i > 0) {
        const diff = Math.abs(pwd.charCodeAt(i) - pwd.charCodeAt(i - 1));
        if (diff === 1) {
          sequences += 1;
        }
      }
    }

    const effectiveLength = Math.max(1, pwd.length - repeats * 0.5 - sequences * 0.75);
    return Math.round(effectiveLength * Math.log2(size));
  };

  const entropyBits = calculateEffectiveEntropy(password, poolSize);

  const getStrengthInfo = (bits) => {
    if (bits >= 80) return { label: "Muy fuerte", color: "bg-emerald-500", text: "text-emerald-400" };
    if (bits >= 60) return { label: "Fuerte", color: "bg-sky-500", text: "text-sky-400" };
    if (bits >= 40) return { label: "Media", color: "bg-amber-500", text: "text-amber-400" };
    return { label: "Débil", color: "bg-red-500", text: "text-red-400" };
  };

  const strength = getStrengthInfo(entropyBits);
  const strengthPercent = Math.min(100, Math.round((entropyBits / 128) * 100));

  const toggles = [
    { id: "uppercase", label: "Incluir mayúsculas (A-Z)", checked: upperCaseChecked, onChange: setUpperCaseChecked },
    { id: "lowercase", label: "Incluir minúsculas (a-z)", checked: lowerCaseChecked, onChange: setLowerCaseChecked },
    { id: "numbers", label: "Incluir números (0-9)", checked: numbersChecked, onChange: setNumbersChecked },
    { id: "symbols", label: "Incluir símbolos (!@#$...)", checked: symbolsChecked, onChange: setSymbolsChecked },
    { id: "ambiguous", label: "Excluir ambiguos (0, O, 1, l, I)", checked: excludeAmbiguous, onChange: setExcludeAmbiguous },
  ];

  return (
    <div className="grid place-items-center w-full text-sm">
      {/* Resultado + Copiar + Ocultar */}
      <div className="flex justify-center items-center gap-x-2 min-h-[44px] mb-2 w-full min-w-0">
        <div className="flex-1 min-w-0 px-2.5 py-2 border-2 border-sky-500 rounded-[5px] min-h-[44px] overflow-x-auto font-mono text-sm flex items-center bg-zinc-900">
          <span id="result" className="select-all whitespace-nowrap">
            {password ? (showPassword ? password : "•".repeat(password.length)) : "—"}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setShowPassword((prev) => !prev)}
          className="bg-zinc-800 p-2.5 border border-zinc-700 rounded-[5px] text-gray-300 hover:text-white shrink-0 flex items-center justify-center"
          title={showPassword ? "Ocultar" : "Mostrar"}
          aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
        >
          <Icon icon={showPassword ? "ph:eye-slash" : "ph:eye"} className="text-lg" />
        </button>
        <button
          type="button"
          className="bg-sky-500 px-3 py-2.5 border border-sky-500 rounded-[5px] text-gray-100 hover:opacity-80 shrink-0 text-xs font-medium"
          id="clipboard"
          onClick={handleCopy}
        >
          {copied ? "¡Copiado!" : "Copiar"}
        </button>
      </div>

      {/* Barra de entropía / fortaleza estilo KeePass */}
      <div className="w-full mb-3">
        <div className="flex justify-between items-center text-xs mb-1">
          <span className="text-zinc-400">Entropía: {entropyBits} bits</span>
          <span className={`font-semibold ${strength.text}`}>{strength.label}</span>
        </div>
        <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-300 ${strength.color}`}
            style={{ width: `${strengthPercent}%` }}
          />
        </div>
      </div>

      <div className="w-full space-y-1.5">
        {/* Longitud + Presets rápidos */}
        <div className="flex flex-col gap-1.5 w-full">
          <div className="flex justify-between items-center">
            <label htmlFor="length">
              Longitud: <span className="font-semibold text-sky-400">{length}</span> caracteres
            </label>
            <div className="flex gap-1">
              {[12, 16, 24, 32].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setLength(preset)}
                  className={`px-1.5 py-0.5 text-xs rounded border ${
                    length === preset
                      ? "bg-sky-500 border-sky-500 text-white"
                      : "bg-zinc-900 border-zinc-700 text-zinc-400 hover:text-white"
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>
          <input
            type="range"
            id="length"
            min="8"
            max="64"
            value={length}
            onChange={(e) => setLength(+e.target.value)}
            className="w-full"
          />
        </div>

        {/* Toggles de configuración */}
        {toggles.map((item) => (
          <div key={item.id} className="flex justify-between items-center w-full">
            <p className="text-xs sm:text-sm text-gray-300">{item.label}</p>
            <label
              className={`${
                item.checked ? "bg-sky-500" : "bg-zinc-700"
              } relative inline-flex items-center w-11 h-6 rounded-full transition-colors duration-300 cursor-pointer shrink-0`}
            >
              <input
                type="checkbox"
                checked={item.checked}
                id={item.id}
                onChange={(e) => item.onChange(e.target.checked)}
                className="sr-only"
              />
              <span
                className={`${
                  item.checked ? "translate-x-6" : "translate-x-1"
                } inline-block w-4 h-4 transform bg-white rounded-full shadow-md transition-transform duration-300`}
              />
            </label>
          </div>
        ))}
      </div>

      {note.show && (
        <div
          className={`mt-3 px-3 py-1.5 rounded text-xs font-medium ${
            note.mode === "error"
              ? "bg-red-500/20 text-red-400 border border-red-500/40"
              : "bg-sky-500/20 text-sky-400 border border-sky-500/40"
          }`}
        >
          <p>{note.text}</p>
        </div>
      )}

      <button
        type="button"
        className="bg-sky-500 px-4 py-1.5 border border-sky-500 rounded-[5px] text-gray-100 block mt-3 mx-auto hover:opacity-80 text-sm font-medium"
        id="generate"
        onClick={generatePassword}
      >
        Regenerar
      </button>
    </div>
  );
};

export default PasswordGenerator;
