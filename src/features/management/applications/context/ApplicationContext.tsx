"use client";

import { createContext, useContext, useState } from "react";
import { applications as initialApplications } from "../data/data";
import type { MembershipApplication } from "../types";

type ApplicationsContextType = {
  applications: MembershipApplication[];
  updateApplication: (
    id: number,
    updates: Partial<MembershipApplication>
  ) => void;
};

const ApplicationsContext = createContext<
  ApplicationsContextType | undefined
>(undefined);

export function ApplicationsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [applications, setApplications] =
    useState<MembershipApplication[]>(initialApplications);

  const updateApplication = (
    id: number,
    updates: Partial<MembershipApplication>
  ) => {
    setApplications((currentApplications) =>
      currentApplications.map((application) =>
        application.id === id
          ? { ...application, ...updates }
          : application
      )
    );
  };

  return (
    <ApplicationsContext.Provider
      value={{ applications, updateApplication }}
    >
      {children}
    </ApplicationsContext.Provider>
  );
}

export function useApplications() {
  const context = useContext(ApplicationsContext);

  if (!context) {
    throw new Error(
      "useApplications must be used within ApplicationsProvider"
    );
  }

  return context;
}