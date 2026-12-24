import QRGenerator from "./widgets/QRGenerator";
import PasswordGenerator from "./widgets/PasswordGenerator";
import PasswordValidator from "./widgets/PasswordValidator";
import ColorConverter from "./widgets/ColorConverter";

const Widgets = () => {
  const widgetComponents = [
    {
      component: <QRGenerator />,
      name: "Generador QR",
      description: "Genera códigos QR personalizados.",
    },
    {
      component: <PasswordGenerator />,
      name: "Generador de Contraseñas",
      description: "Crea contraseñas seguras según tus preferencias.",
    },
    {
      component: <PasswordValidator />,
      name: "Validador de Contraseñas",
      description: "Verifica la fortaleza de tus contraseñas.",
    },
    {
      component: <ColorConverter />,
      name: "Conversor de Color",
      description: "Selecciona un color y obtén su código HEX, RGB y HSL.",
    },
  ];

  return (
    <article className="text-gray-200 text-left">
      <header className="flex flex-row items-center gap-3">
        <h2 className="text-3xl font-bold">Widgets</h2>
      </header>

      <div className="w-8 h-1 mt-2 mb-3 sm:mt-6 sm:mb-7 sm:w-10 sm:h-1.5 rounded-sm bg-sky-500"></div>

      <section>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {widgetComponents.map((widget, index) => (
            <li
              key={index}
              className="bg-zinc-800 rounded-xl shadow-lg overflow-hidden"
            >
              <figure className="bg-zinc-950 h-[400px] rounded-xl overflow-hidden flex items-center justify-center">
                <div className="flex justify-center items-center w-full h-full p-5">
                  {widget.component}
                </div>
              </figure>
              <div className="p-4">
                <h3 className="mb-2.5 text-xl font-bold leading-6 transition duration-250 ease hover:text-sky-500">
                  {widget.name}
                </h3>

                <p className="text-gray-400 text-sm font-light leading-5">
                  {widget.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
};

export default Widgets;
