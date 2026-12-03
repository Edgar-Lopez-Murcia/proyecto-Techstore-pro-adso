import { createContext, useState, useEffect  } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [usuario, setUsuario] = useState(
        localStorage.getItem("usuario-nombre")
    );
    const [rol, setRol] = useState(localStorage.getItem("usuario-rol"));

    const [verificando, setVerificando] = useState(() => !!localStorage.getItem("token"));

    function login(nombre, token, rolNuevo) {
        localStorage.setItem("token", token);
        localStorage.setItem("usuario-nombre", nombre);
        localStorage.setItem("usuario-rol", rolNuevo);
        setUsuario(nombre);
        setRol(rolNuevo);
    }

    function actualizarNombre(nombre) {
        localStorage.setItem("usuario-nombre", nombre);
        setUsuario(nombre);
    }

    function logout() {
        localStorage.removeItem("token");
        localStorage.removeItem("usuario-nombre");
        localStorage.removeItem("usuario-rol");
        setUsuario(null);
        setRol(null);
    }
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) return;
    
        async function verificar() {
          try {
            const respuesta = await fetch("http://localhost:3000/api/auth/perfil", {
              headers: { Authorization: "Bearer " + token },
            });
            if (respuesta.status === 401 || respuesta.status === 403) {
              logout(); // el token venció o es falso
            } else if (respuesta.ok) {
              const perfil = await respuesta.json();
              // Se guarda lo que dice el servidor, no lo que decía el navegador
              localStorage.setItem("usuario-nombre", perfil.nombre);
              localStorage.setItem("usuario-rol", perfil.rol);
              setUsuario(perfil.nombre);
              setRol(perfil.rol);
            }
          } catch {
            // Sin conexión con el servidor: se conserva la sesión, no hay por qué sacar a nadie
          } finally {
            setVerificando(false);
          }
        }
        verificar();
      }, []);
    
      return (
        <AuthContext.Provider value={{ usuario, rol, verificando, login, logout, actualizarNombre }}>
          {children}
        </AuthContext.Provider>
      );
}