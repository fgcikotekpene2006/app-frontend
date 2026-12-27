"use client";

import {
  createContext,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import {
  mockUser,
  rolePreviewOptions,
  type RolePreview,
} from "@/config/mock-users";

const storageKey = "fgc-role-preview";
const changeEvent = "fgc-role-preview-change";
const previewRoutes: Record<RolePreview, string> = {
  signed_out: "/",
  pending: "/dashboard",
  member: "/dashboard",
  admin: "/dashboard",
  finance_admin: "/dashboard",
  super_admin: "/dashboard",
};

type RolePreviewContextValue = {
  role: RolePreview;
  selectRole: (role: RolePreview) => void;
};

const RolePreviewContext = createContext<RolePreviewContextValue | null>(null);

function isRolePreview(value: string | null): value is RolePreview {
  return rolePreviewOptions.some((option) => option.value === value);
}

export function RolePreviewProvider({ children }: { children: ReactNode }) {
  const router = useRouter();

  function subscribe(onStoreChange: () => void) {
    window.addEventListener("storage", onStoreChange);
    window.addEventListener(changeEvent, onStoreChange);

    return () => {
      window.removeEventListener("storage", onStoreChange);
      window.removeEventListener(changeEvent, onStoreChange);
    };
  }

  function getSnapshot(): RolePreview {
    const storedRole = window.localStorage.getItem(storageKey);
    return isRolePreview(storedRole) ? storedRole : mockUser.role;
  }

  function selectRole(role: RolePreview) {
    window.localStorage.setItem(storageKey, role);
    window.dispatchEvent(new Event(changeEvent));
    router.push(previewRoutes[role]);
  }

  const role = useSyncExternalStore(
    subscribe,
    getSnapshot,
    () => mockUser.role,
  );

  return (
    <RolePreviewContext.Provider value={{ role, selectRole }}>
      {children}
    </RolePreviewContext.Provider>
  );
}

export function useRolePreview() {
  const context = useContext(RolePreviewContext);
  if (!context) {
    throw new Error("useRolePreview must be used within RolePreviewProvider");
  }
  return context;
}

