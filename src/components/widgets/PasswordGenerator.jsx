import { useState, useRef } from "react";

const PasswordGenerator = () => {
  const [password, setPassword] = useState("");
  const [note, setNote] = useState({ text: "", mode: "info", show: false });
  const [upperCaseChecked, setUpperCaseChecked] = useState(true);
  const [lowerCaseChecked, setLowerCaseChecked] = useState(true);
  const [numbersChecked, setNumbersChecked] = useState(true);
  const [symbolsChecked, setSymbolsChecked] = useState(true);
  const [length, setLength] = useState(12);

  const lengthSliderRef = useRef(null);
  const lengthLabelRef = useRef(null);
  const lengthTypeRef = useRef(null);

  const handleLengthChange = (e) => {
    const newLength = +e.target.value;
    setLength(newLength);
    updateLengthDOM(newLength);
  };

  const updateLengthDOM = (length) => {
    lengthLabelRef.current.textContent = length;
    lengthSliderRef.current.value = length;
  };

  const showNote = (text, noteMode) => {
    setNote({
      text: text,
      mode: noteMode,
      show: true,
    });

    setTimeout(() => {
      setNote((prevNote) => ({
        ...prevNote,
        show: false,
      }));
    }, 3000);
  };

  const generatePassword = () => {
    generateRandom();
  };

  const generateRandom = () => {
    const passwordLength = +length;
    let result = "";

    const randomSettings = {
      uppercase: [upperCaseChecked, getRandomUpper],
      lowercase: [lowerCaseChecked, getRandomLower],
      numbers: [numbersChecked, getRandomNumber],
      symbols: [symbolsChecked, getRandomSymbol],
    };

    const activeFunctions = Object.entries(randomSettings)
      .filter(([, isChecked]) => isChecked[0])
      .map(([, isChecked]) => isChecked[1]);

    if (activeFunctions.length === 0) {
      showNote("¡Selecciona al menos una opción!", "error");
      return;
    }

    for (let i = 0; i < passwordLength; i++) {
      const index = getRandomValue(activeFunctions.length);
      result += activeFunctions[index]();
    }

    setPassword(result);
  };

  const getRandomValue = (max) => {
    return Math.floor(
      (window.crypto.getRandomValues(new Uint32Array(1))[0] /
        (Math.pow(2, 32) - 1)) *
        max
    );
  };

  const getRandomLower = () => {
    return String.fromCharCode(getRandomValue(26) + 97);
  };

  const getRandomUpper = () => {
    return String.fromCharCode(getRandomValue(26) + 65);
  };

  const getRandomNumber = () => {
    return String.fromCharCode(getRandomValue(10) + 48);
  };

  const getRandomSymbol = () => {
    const symbols = "!@#$^&*(){}[]=<>/,.";
    return symbols[getRandomValue(symbols.length)];
  };

  const handleCheckboxChange = (e) => {
    const checkboxId = e.target.id;
    const checked = e.target.checked;

    switch (checkboxId) {
      case "uppercase":
        setUpperCaseChecked(checked);
        break;
      case "lowercase":
        setLowerCaseChecked(checked);
        break;
      case "numbers":
        setNumbersChecked(checked);
        break;
      case "symbols":
        setSymbolsChecked(checked);
        break;
      default:
        break;
    }
  };

  return (
    <div className="grid place-items-center w-full">
      <div className="flex justify-center items-center gap-x-2.5 h-9 mb-2 text-base tracking-wide w-full">
        <div className="flex-1 p-2.5 border-2 border-sky-500 rounded-[5px] min-h-[44px]">
          <span id="result">{password}</span>
        </div>
        <button
          className="bg-sky-500 px-2.5 py-2.5 border border-sky-500 rounded-[5px] text-gray-200 hover:opacity-80"
          id="clipboard"
          onClick={() => navigator.clipboard.writeText(password)}
        >
          Copiar
        </button>
      </div>

      <div className="w-full space-y-2.5">
        {/* Range para caracteres */}
        <div className="flex justify-between items-center w-full mt-2">
          <label>
            Longitud: <span ref={lengthLabelRef}>{length}</span>{" "}
            <span ref={lengthTypeRef}>caracteres</span>
          </label>
          <input
            type="range"
            id="length"
            min="8"
            max="20"
            value={length}
            onChange={handleLengthChange}
            ref={lengthSliderRef}
          />
        </div>
        {/* Switch para mayúsculas */}
        <div className="flex justify-between items-center w-full mt-2">
          <p className="mr-2">Incluir mayúsculas</p>
          <label
            className={`${
              upperCaseChecked ? "bg-blue-600" : "bg-gray-200"
            } relative inline-flex items-center w-11 h-6 rounded-full transition-colors duration-300`}
          >
            <input
              type="checkbox"
              checked={upperCaseChecked}
              id="uppercase"
              onChange={handleCheckboxChange}
              className="sr-only"
            />
            <span
              className={`${
                upperCaseChecked ? "translate-x-6" : "translate-x-1"
              } inline-block w-4 h-4 transform bg-white rounded-full shadow-md transition-transform duration-300`}
            ></span>
          </label>
        </div>
        {/* Switch para minúsculas */}
        <div className="flex justify-between items-center w-full mt-2">
          <p>Incluir minúsculas</p>
          <label
            className={`${
              lowerCaseChecked ? "bg-blue-600" : "bg-gray-200"
            } relative inline-flex items-center w-11 h-6 rounded-full transition-colors duration-300`}
          >
            <input
              type="checkbox"
              checked={lowerCaseChecked}
              id="lowercase"
              onChange={handleCheckboxChange}
              className="sr-only"
            />
            <span
              className={`${
                lowerCaseChecked ? "translate-x-6" : "translate-x-1"
              } inline-block w-4 h-4 transform bg-white rounded-full shadow-md transition-transform duration-300`}
            ></span>
          </label>
        </div>
        {/* Switch para números */}
        <div className="flex justify-between items-center w-full mt-2">
          <p>Incluir números</p>
          <label
            className={`${
              numbersChecked ? "bg-blue-600" : "bg-gray-200"
            } relative inline-flex items-center w-11 h-6 rounded-full transition-colors duration-300`}
          >
            <input
              type="checkbox"
              checked={numbersChecked}
              id="numbers"
              onChange={handleCheckboxChange}
              className="sr-only"
            />
            <span
              className={`${
                numbersChecked ? "translate-x-6" : "translate-x-1"
              } inline-block w-4 h-4 transform bg-white rounded-full shadow-md transition-transform duration-300`}
            ></span>
          </label>
        </div>
        {/* Switch para símbolos */}
        <div className="flex justify-between items-center w-full mt-2">
          <p>Incluir símbolos</p>
          <label
            className={`${
              symbolsChecked ? "bg-blue-600" : "bg-gray-200"
            } relative inline-flex items-center w-11 h-6 rounded-full transition-colors duration-300`}
          >
            <input
              type="checkbox"
              checked={symbolsChecked}
              id="symbols"
              onChange={handleCheckboxChange}
              className="sr-only"
            />
            <span
              className={`${
                symbolsChecked ? "translate-x-6" : "translate-x-1"
              } inline-block w-4 h-4 transform bg-white rounded-full shadow-md transition-transform duration-300`}
            ></span>
          </label>
        </div>
      </div>

      {note.show && (
        <div className={`note-container ${note.mode}`}>
          <p className="note-text">{note.text}</p>
        </div>
      )}

      <button
        className="bg-sky-500 px-2.5 py-2.5 border border-sky-500 rounded-[5px] text-gray-200 block my-[15px] mx-auto hover:opacity-80"
        id="generate"
        onClick={generatePassword}
      >
        Generar
      </button>
    </div>
  );
};

export default PasswordGenerator;
