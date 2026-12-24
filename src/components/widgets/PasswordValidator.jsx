import { useState } from "react";

const PasswordValidator = () => {
  const [password, setPassword] = useState("");
  const [validLength, setValidLength] = useState(false);
  const [hasLowercase, setHasLowercase] = useState(false);
  const [hasUppercase, setHasUppercase] = useState(false);
  const [hasNumber, setHasNumber] = useState(false);
  const [hasSpecialChar, setHasSpecialChar] = useState(false);

  const handlePasswordChange = (e) => {
    const newPassword = e.target.value;
    setPassword(newPassword);
    setValidLength(newPassword.length >= 8);
    setHasLowercase(/[a-z]/.test(newPassword));
    setHasUppercase(/[A-Z]/.test(newPassword));
    setHasNumber(/\d/.test(newPassword));
    setHasSpecialChar(/[^\w\s]/.test(newPassword));
  };

  const isPasswordValid =
    validLength && hasLowercase && hasUppercase && hasNumber && hasSpecialChar;

  return (
    <div className="grid place-items-center w-full focus:outline-none">
      <form
        onSubmit={(e) => e.preventDefault()}
        className="max-w-80 w-full m-auto rounded-[10px]"
      >
        <label className="block font-bold mb-2.5" htmlFor="password">
          Contraseña
        </label>
        <input
          className={`bg-zinc-900 block h-9 mb-2 p-2.5 w-full border-2 text-base rounded-[4px] tracking-wide ${
            isPasswordValid
              ? "border-sky-500 focus:border-sky-500 focus:ring-0"
              : "border-zinc-700 focus:border-zinc-500 focus:ring-0"
          }`}
          id="password"
          name="password"
          type="password"
          onChange={handlePasswordChange}
          value={password}
        />

        <ul className="block mt-[15px] text-xs leading-[22px] text-zinc-500">
          <li
            className={`mb-1 ${validLength ? "line-through text-sky-500" : ""}`}
          >
            Debe tener al menos 8 caracteres de longitud.
          </li>
          <li
            className={`mb-1 ${
              hasLowercase ? "line-through text-sky-500" : ""
            }`}
          >
            Debe contener una letra minúscula.
          </li>
          <li
            className={`mb-1 ${
              hasUppercase ? "line-through text-sky-500" : ""
            }`}
          >
            Debe contener una letra mayúscula.
          </li>
          <li
            className={`mb-1 ${hasNumber ? "line-through text-sky-500" : ""}`}
          >
            Debe contener un número.
          </li>
          <li
            className={`mb-1 ${
              hasSpecialChar ? "line-through text-sky-500" : ""
            }`}
          >
            Debe contener un carácter especial.
          </li>
        </ul>
      </form>
    </div>
  );
};

export default PasswordValidator;
