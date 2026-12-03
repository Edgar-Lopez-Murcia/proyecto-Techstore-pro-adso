import DashboardLayout from "../components/DashboardLayout.jsx";

const SECCIONES = [
  {
    titulo: "General",
    enlaces: [
      { ruta: "/cuenta", texto: "Resumen", fin: true },
      { ruta: "/cuenta/perfil", texto: "Mi perfil" },
    ],
  },
  {
    titulo: "Compras",
    enlaces: [
      { ruta: "/cuenta/pedidos", texto: "Mis pedidos" },
      { ruta: "/cuenta/favoritos", texto: "Favoritos" },
    ],
  },
  {
    titulo: "Seguridad",
    enlaces: [{ ruta: "/cuenta/seguridad", texto: "Cambiar contraseña" }],
  },
];

function Cuenta() {
  return <DashboardLayout titulo="mi cuenta" secciones={SECCIONES} />;
}

export default Cuenta;
