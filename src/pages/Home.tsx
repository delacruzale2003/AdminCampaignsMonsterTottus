// src/pages/Home.tsx

export default function Home() {
  return (
    <div className="h-full w-full flex flex-col items-center justify-center px-4 py-8 text-center">
      {/* Título principal */}
      <h1 className="text-4xl font-bold text-red-700 mb-4">Panel ADMIN Coca Cola Libertadores</h1>

      {/* Descripción de bienvenida */}
      <p className="text-lg text-gray-700 max-w-2xl mb-6">
        Bienvenido al panel administrativo de la campaña promocional <strong>Coca-Cola Libertadores</strong>. 
        Aquí podrás gestionar las tiendas participantes, configurar premios y visualizar los registros 
        de clientes que juegan o ganan en la campaña.
      </p>

      {/* Estructura del sistema */}
      <div className="bg-white shadow-md rounded-lg p-6 max-w-xl w-full">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Secciones principales:</h2>
        <ul className="list-disc list-inside text-left text-gray-600 space-y-2">
          <li>
            <strong>Tiendas:</strong> Crea, edita y gestiona tiendas participantes. Asigna premios personalizados.
          </li>
          <li>
            <strong>Registros:</strong> Visualiza todos los clientes que han jugado o ganado en la campaña.
          </li>
        </ul>
      </div>

      {/* Nota sobre el componente */}
      <p className="text-sm text-gray-500 mt-6">
        Este componente es el <code>Home</code> y actualmente sirve como página de bienvenida. 
        <br />El <strong>Navbar</strong> se encuentra justo debajo y permite navegar entre las secciones clave.
      </p>
    </div>
  );
}

