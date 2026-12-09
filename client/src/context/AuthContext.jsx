
import {
    createContext,
    useEffect,
    useState,
} from "react";

import api from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [authLoading, setAuthLoading] = useState(true);

    const refreshUser = async () => {
        try {
            const response = await api.get("/auth/me");

            if (response.data.authenticated) {
                setUser(response.data.user);
                return response.data.user;
            }

            setUser(null);
            return null;
        } catch {
            setUser(null);
            return null;
        }
    };

    useEffect(() => {
        const checkAuth = async () => {
            try {
                await refreshUser();
            } finally {
                setAuthLoading(false);
            }
        };

        checkAuth();
    }, []);

    return (
        <AuthContext.Provider
            value={{ user, setUser, refreshUser, authLoading }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export default AuthContext;
