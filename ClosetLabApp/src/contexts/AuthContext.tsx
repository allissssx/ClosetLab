import { Children, createContext, useContext, useState } from "react";
import { supabase } from "../lib/supabase";

type User = {
    email: string;
    password: string;
    firstName: string;
    lastName?: string;
} | null;

type AuthContextType = {
    user: User | null;
    register: (email: string, password: string, firstName: string, lastName?: string) => Promise<void>;
    login: (email: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({children}:{children: React.ReactNode}) => {
    const [user, setUser] = useState<User>(null);

    const register = async (email: string, password: string, firstName: string, lastName?: string) =>{
        const {data, error} = await supabase.auth.signUp({
            email, password, 
            options: {
                data: {
                    first_name: firstName,
                    last_name: lastName || null,
                },
            },
        });
        if(error) throw error; 
    }

    const login = async (email: string, password: string) =>{
        const {data, error} = await supabase.auth.signInWithPassword({email, password});
        if(error) throw error; 
    }

    const logout = async () =>{
        const {error} = await supabase.auth.signOut();
        if(error) throw error; 
    }

    return(
        <AuthContext.Provider value={{user, login, register,logout}}>
            {children}
        </AuthContext.Provider>
    )
};

export const useAuth = () =>{
    const context = useContext(AuthContext);
    if (!context) throw new Error("useAuth debe usarse dentro de AuthProvider");
    return context;
}