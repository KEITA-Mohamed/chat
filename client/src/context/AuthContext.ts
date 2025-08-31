// context/index.ts
import { createContext } from "react";
import type { SafeUser } from "../types/user.types";
import type { loginResponse } from "../types/auth.types";

export type AuthContextType = {
    user: SafeUser | null;
    login: (credentials: { email: string; password: string }) => Promise<loginResponse>;
    signout: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextType>({
    user: null,
    login: async () => ({ success: false, message: "Not implemented" }),
    signout: async () => {},
});
