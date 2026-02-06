import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface TiendaObj {
  _id: string;
  nombre: string;
}

interface Cliente {
  _id: string;
  nombre: string;
  dni: string;
  telefono: string;
  tienda: TiendaObj | null;
  foto: string;
}

export default function Premios() {
  const apiUrl = import.meta.env.VITE_API_URL;
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [mensaje, setMensaje] = useState<string | null>(null);
  const [fotoAmpliada, setFotoAmpliada] = useState<string | null>(null);
  const [entregandoId, setEntregandoId] = useState<string | null>(null);
  const [actualizando, setActualizando] = useState(false);

  useEffect(() => {
    if (entregandoId) return;

    fetchData();

    const interval = setInterval(() => {
      fetchData();
    }, 5000);

    return () => clearInterval(interval);
  }, [apiUrl, entregandoId]);

  async function fetchData() {
    setActualizando(true);
    try {
      const campaña = 'sanluis';
      const res = await fetch(`${apiUrl}cliente/pendientes?campaña=${campaña}`);
      if (!res.ok) throw new Error("Error al cargar clientes");
      const { clientes: clientesArr } = await res.json();
      setClientes(Array.isArray(clientesArr) ? clientesArr : []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
      setActualizando(false);
    }
  }

  async function entregarPremio(cliente: Cliente) {
    if (!cliente.tienda) return;
    setEntregandoId(cliente._id);

    try {
      const res = await fetch(`${apiUrl}premio/entregar`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id_cliente: cliente._id,
          id_tienda: cliente.tienda._id,
        }),
      });

      if (!res.ok) throw new Error("Error al entregar premio / Tienda sin premios");

      setMensaje(`🎉 Premio entregado a ${cliente.nombre}`);
      await fetchData();
    } catch (err: any) {
      setMensaje(`❌ Error: ${err.message}`);
    } finally {
      setEntregandoId(null);
    }
  }

  async function cancelarCliente(id: string) {
    try {
      const res = await fetch(`${apiUrl}premio/cancelar`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id_cliente: id }),
      });

      if (!res.ok) throw new Error("Error al cancelar cliente");

      setMensaje("Cliente cancelado correctamente");
      await fetchData();
    } catch (err: any) {
      setMensaje(`❌ Error: ${err.message}`);
    }
  }

  if (loading) return <div className="p-6">Buscando clientes…</div>;
  if (error) return <div className="p-6 text-red-600">Error: {error}</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-100 mb-4">Clientes sin premio asignado</h1>
      {actualizando && (
        <div className="text-sm text-gray-400 mb-2 animate-pulse">Actualizando datos…</div>
      )}
      {mensaje && (
        <div className="mb-4 text-sm text-blue-700 bg-blue-100 p-2 rounded-full">{mensaje}</div>
      )}

      {clientes.length === 0 ? (
        <p className="text-gray-300">No hay clientes pendientes.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {clientes.map((c) => (
              <motion.div
                key={c._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-lg shadow overflow-hidden"
              >
                <img
                  src={`${apiUrl}uploads/${c.foto}`}
                  alt={c.nombre}
                  className="w-full h-60 object-cover cursor-pointer"
                  onClick={() => setFotoAmpliada(`${apiUrl}uploads/${c.foto}`)}
                />
                <div className="p-4 text-start">
                  <p className="text-gray-600">Tienda: {c.tienda!.nombre}</p>
                  <h2 className="font-bold text-lg text-gray-800">{c.nombre}</h2>
                  <p className="text-gray-600">DNI: {c.dni}</p>
                  <p className="text-gray-600">Teléfono: {c.telefono}</p>

                  <div className="flex gap-2 mt-4">
                    <button
                      onClick={() => entregarPremio(c)}
                      disabled={entregandoId === c._id}
                      className={`flex-1 py-2 rounded-full font-bold ${entregandoId === c._id
                        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                        : "bg-green-400 text-gray-800 hover:bg-green-600"
                      }`}
                    >
                      {entregandoId === c._id ? "Entregando…" : "Entregar premio"}
                    </button>

                    <button
                      onClick={() => cancelarCliente(c._id)}
                      className="flex-1 py-2 rounded-full font-bold bg-red-100 text-red-600 hover:bg-red-200"
                    >
                      Cancelar
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {fotoAmpliada && (
        <div
          className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
          onClick={() => setFotoAmpliada(null)}
        >
          <img
            src={fotoAmpliada}
            alt="Foto ampliada"
            className="max-w-full max-h-full rounded-lg shadow-lg"
          />
        </div>
      )}
    </div>
  );
}
