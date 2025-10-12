// src/store/auth.ts
import { create } from "zustand";
import { subscribeAuth, logoutFirebase } from "../lib/firebase";

export type Role = "admin" | "cliente";
export type User = { id: string; name: string; email?: string; role: Role };

type AuthState = {
  user: User | null;
  loading: boolean;
  setUser: (u: User | null) => void;
  initFirebaseAuth: () => void;
  logout: () => Promise<void>;
};

export const useAuth = create<AuthState>((set) => ({
  user: null,
  loading: true,
  setUser: (u) => set({ user: u }),
  initFirebaseAuth: () => {
    subscribeAuth((fbUser) => {
      if (!fbUser) {
        set({ user: null, loading: false });
        return;
      }
      // Por ahora, todos entran como "cliente" (luego podrás mapear admin por claims/BD)
      const mapped: User = {
        id: fbUser.uid,
        name: fbUser.displayName || fbUser.email?.split("@")[0] || "Usuario",
        email: fbUser.email || undefined,
        role: "cliente",
      };
      set({ user: mapped, loading: false });
    });
  },
  logout: async () => {
    await logoutFirebase();
    set({ user: null, loading: false });
  },
}));
