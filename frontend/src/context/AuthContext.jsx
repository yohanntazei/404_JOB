import { createContext, useState, useContext } from "react";
import { clearAuth, getStoredAuth, storeAuth } from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [auth, setAuth] = useState(() => getStoredAuth());

    const login = (authData) => {
        storeAuth(authData);
        setAuth(authData);
    };

    const logout = () => {
        clearAuth();
        setAuth({ user: null, accessToken: null, refreshToken: null });
    };

    return (
        <AuthContext.Provider
            value={{
                ...auth,
                isAuthenticated: Boolean(auth.user && auth.accessToken),
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
