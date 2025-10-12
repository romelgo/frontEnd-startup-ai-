import { create } from "zustand";
import { subscribeAuth } from "../lib/firebase";
import { getUserProfile } from "../lib/firebase";

export type Role = "admin" | "cliente";
export type User = { id: string; name: string; email?: string; role: Role; plan?: string };

type AuthState = {
  user: User | null;
  loading: boolean;
  setUser: (u: User | null) => void;
  initFirebaseAuth: () => void;
};

export const useAuth = create<AuthState>((set) => ({
  user: null,
  loading: true,
  setUser: (u) => set({ user: u }),
  initFirebaseAuth: () => {
    subscribeAuth(async (fbUser) => {
      if (!fbUser) {
        set({ user: null, loading: false });
        return;
      }
      // Trae perfil de Firestore para obtener role/plan reales
      const profile = await getUserProfile(fbUser.uid);
      const mapped: User = {
        id: fbUser.uid,
        name: profile?.name || fbUser.displayName || fbUser.email?.split("@")[0] || "Usuario",
        email: profile?.email || fbUser.email || undefined,
        role: (profile?.role as Role) || "cliente",
        plan: profile?.plan,
      };
      set({ user: mapped, loading: false });
    });
  },
}));
