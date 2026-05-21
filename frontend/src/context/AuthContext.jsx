import { createContext, useState, useContext } from "react";
import { clearAuth, getStoredAuth, storeAuth, storeUser } from "../services/api";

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

    const updateUser = (user) => {
        storeUser(user);
        setAuth((current) => ({ ...current, user }));
    };

    return (
        <AuthContext.Provider
            value={{
                ...auth,
                isAuthenticated: Boolean(auth.user && auth.accessToken),
                login,
                logout,
                updateUser,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
