import { QueryClientProvider } from "@tanstack/react-query";
import { render } from "@testing-library/react";
import { makeQueryClient } from "@/lib/react-query";
import type { ReactElement } from "react";

export function renderWithProviders(ui: ReactElement) {
  const queryClient = makeQueryClient();

  return render(
    <QueryClientProvider client={queryClient}>
      {ui}
    </QueryClientProvider>,
  );
}

export * from "@testing-library/react";