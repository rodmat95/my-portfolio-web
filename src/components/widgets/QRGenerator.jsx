import { useState } from "react";

const QRGenerator = () => {
  const [inputValue, setInputValue] = useState("");
  const [imageSrc, setImageSrc] = useState("");

  const handleClick = () => {
    if (!inputValue.trim()) {
      return;
    }
    const api = "https://api.qrserver.com/v1/";
    const api2 = "create-qr-code/?size=150x150&data=";
    setImageSrc(`${api}${api2}${encodeURIComponent(inputValue.trim())}`);
  };

  return (
    <div className="grid place-items-center">
      <div className="shadow w-auto m-auto space-y-[15px] rounded-[10px] text-center">
        <div className="h-[150px] flex items-center justify-center">
          {imageSrc && <img src={imageSrc} alt="Código QR generado" className="m-auto" />}
        </div>
        <div className="space-y-[15px]">
          <input
            type="text"
            spellCheck="false"
            placeholder="Introduce el texto o URL"
            autoComplete="off"
            className="bg-zinc-900 px-2 py-3.5 rounded outline-none border-2 border-zinc-700 focus:border-sky-500 focus:ring-0 block m-[5px]"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button
            onClick={handleClick}
            className="bg-sky-500 px-2.5 py-[15px] border border-sky-500 rounded-[5px] text-gray-200 block mx-auto hover:opacity-80"
          >
            Generar código QR
          </button>
        </div>
      </div>
    </div>
  );
};

export default QRGenerator;
