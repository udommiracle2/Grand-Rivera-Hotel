import { useEffect, useState } from "react";
import { api } from "../api";
import { AuthContext } from "./useAuth";

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    // Start in the loading state only if there is a saved token to check
    const [loading, setLoading] = useState(() => !!localStorage.getItem("token"));

    // Restore the login after a page refresh
    useEffect(() => {
        if (!localStorage.getItem("token")) return;
        api("/auth/me")
            .then(setUser)
            .catch(() => localStorage.removeItem("token"))
            .finally(() => setLoading(false));
    }, []);

    const login = async (email, password) => {
        const data = await api("/auth/login", {
            method: "POST",
            body: { email, password },
        });
        localStorage.setItem("token", data.token);
        setUser(data.user);
        return data.user;
    };

    const register = async (name, email, password) => {
        const data = await api("/auth/register", {
            method: "POST",
            body: { name, email, password },
        });
        localStorage.setItem("token", data.token);
        setUser(data.user);
        return data.user;
    };

    const logout = () => {
        localStorage.removeItem("token");
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
}