import { createContext, useContext, useEffect, useState } from "react";
import { User, Session } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";

type AuthContextType = {
    user: User | null;
    session: Session | null;
    loading: boolean;
    register: (email: string, password: string, firstName: string, lastName?: string) => Promise<void>;
    login: (email: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [session, setSession] = useState<Session | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            (_event, currentSession) => {
                setSession(currentSession);
                setUser(currentSession?.user ?? null);
            }
        );

        const loadSession = async () => {
            try {
                const { data, error } = await supabase.auth.getSession();
                
                if (error) throw error;

                setSession(data.session);
                setUser(data.session?.user ?? null);
            } catch (error) {
                console.log("Error al recuperar la sesión:", error);
            } finally {
                setLoading(false);
            }
        };

        loadSession();

        return () => { subscription.unsubscribe() };
    }, []);

    const register = async (email: string, password: string, firstName: string, lastName?: string) => {
        const { error } = await supabase.auth.signUp({
            email: email.trim().toLowerCase(), password,
            options: {
                data: {
                    first_name: firstName.trim(),
                    last_name: lastName?.trim() || null,
                },
            },
        });

        if (error) throw error;
    };

    const login = async (email: string, password: string): Promise<void> => {
        const { error } = await supabase.auth.signInWithPassword({
            email: email.trim().toLowerCase(), password,
        });

        if (error) throw error;
    };

    const logout = async (): Promise<void> => {
        const { error } = await supabase.auth.signOut();
        if (error) throw error;
    };

    return (
        <AuthContext.Provider value={{user, session, loading, register, login, logout}}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error("useAuth debe usarse dentro de AuthProvider");
    return context;
};
