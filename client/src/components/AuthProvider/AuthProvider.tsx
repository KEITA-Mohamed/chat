import { useState, ReactNode } from "react";
import { useLoaderData } from "react-router-dom";
import { login as signin, signout as logout } from "../../apis/auth.ts";
import { AuthContext } from "../../context";
import { loginResponse } from "../../types/auth.types.ts";
import type {SafeUser } from "../../types/user.types.ts";

type LoginFunction = (credentials: { email: string; password: string }) => Promise<loginResponse>;
type LogoutFunction = () => Promise<void>;

/*interface AuthContextType {
    user: User | null;
    login: LoginFunction;
    signout: LogoutFunction;
}*/

function AuthProvider({ children }: { children: ReactNode }) {
    const initialUser = useLoaderData() as SafeUser | null;
    const [user, setUser] = useState<SafeUser | null>(initialUser);

    const login: LoginFunction = async ({ email, password }) => {
        const response = await signin({ email, password });

        if (response.success && response.user) {
            setUser(response.user);
        }

        return response;
    };

    const signout: LogoutFunction = async () => {
        await logout();
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, signout }}>
            {children}
        </AuthContext.Provider>
    );
}

export default AuthProvider;
