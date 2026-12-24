import { useState } from "react";
import { Icon } from "@iconify/react";

const QRGenerator = () => {
  const [inputValue, setInputValue] = useState("");
  const [imageSrc, setImageSrc] = useState("");

  const handleClick = () => {
    if (!inputValue.trim()) {
      return;
    }
    const api = "https://api.qrserver.com/v1/";
    const api2 = "create-qr-code/?size=200x200&data=";
    setImageSrc(`${api}${api2}${encodeURIComponent(inputValue.trim())}`);
  };

  // * Descarga la imagen del QR como PNG usando Blob
  const handleDownload = async () => {
    if (!imageSrc) return;
    try {
      const response = await fetch(imageSrc);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "qr-code.png";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch {
      window.open(imageSrc, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className="grid place-items-center w-full">
      <div className="w-full max-w-xs m-auto space-y-4 rounded-[10px] text-center">
        <div
          className={`w-[160px] h-[160px] mx-auto flex items-center justify-center rounded-xl overflow-hidden border ${
            imageSrc
              ? "bg-white border-zinc-700 p-2"
              : "bg-zinc-900/50 border-zinc-800"
          }`}
        >
          {imageSrc ? (
            <img
              src={imageSrc}
              alt="Código QR generado"
              className="w-full h-full object-contain"
            />
          ) : (
            <span className="text-xs text-zinc-500 px-3">Vista previa del QR</span>
          )}
        </div>

        <div className="space-y-3">
          <input
            type="text"
            spellCheck="false"
            placeholder="Introduce el texto o URL"
            autoComplete="off"
            className="w-full bg-zinc-900 px-3 py-2.5 rounded outline-none border-2 border-zinc-700 focus:border-sky-500 focus:ring-0 text-sm"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleClick()}
          />
          <div className="flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={handleClick}
              className="bg-sky-500 px-4 py-2 border border-sky-500 rounded-[5px] text-gray-100 hover:opacity-80 text-sm font-medium"
            >
              Generar QR
            </button>
            {imageSrc && (
              <button
                type="button"
                onClick={handleDownload}
                className="bg-zinc-800 px-3 py-2 border border-zinc-700 rounded-[5px] text-gray-200 hover:bg-zinc-700 text-sm font-medium inline-flex items-center gap-1.5"
                title="Descargar QR"
              >
                <Icon icon="ph:download-simple" className="text-base" />
                <span>Descargar</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QRGenerator;
