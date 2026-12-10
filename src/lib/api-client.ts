import { env } from "@/config/env";
import { createClient } from "@/lib/supabase/client";
import { z } from "zod";

export const apiErrorSchema = z.object({
  error: z.object({ code: z.string(), message: z.string() }),
});

export class ApiRequestError extends Error {
  constructor(code: string, message: string) {
    super(message);
    this.name = "ApiRequestError";
    this.code = code;
  }

  code: string;
}

export default async function apiFetch<T>(
  path: string,
  options?: RequestInit,
  schema?: z.ZodType<T>,
): Promise<T | undefined> {
  const supabase = createClient();
  const {
    data: { session },
    error,
  } = await supabase.auth.getSession();

  if (error) {
    throw error;
  }
  if (!session) {
    throw new Error("User is not authenticated");
  }

  const accessToken = session.access_token;

  const headers = new Headers(options?.headers);

  headers.set("Authorization", `Bearer ${accessToken}`);
  if (
    options?.body &&
    !(options.body instanceof FormData) &&
    !headers.has("Content-Type")
  ) {
    headers.set("Content-Type", "application/json");
  }
  const url = `${env.NEXT_PUBLIC_API_URL}${path}`;
console.log("API URL:", url);
  let response = await fetch(url, { ...options, headers, credentials: "omit" });
  if (response.status === 401) {
    const {
      data: { session: refreshedSession },
      error: refreshError,
    } = await supabase.auth.refreshSession();

    if (refreshError || !refreshedSession) {
      await supabase.auth.signOut();
      throw new Error("Session expired. Please sign in again.");
    }

    headers.set("Authorization", `Bearer ${refreshedSession.access_token}`);

    response = await fetch(url, { ...options, headers, credentials: "omit" });

    if (response.status === 401) {
      await supabase.auth.signOut();
      throw new Error("Please sign in again.");
    }
  }

  if (response.status === 204) {
    return undefined;
  }
  let data: unknown;
  try {
    data = await response.json();
  } catch {
    throw new Error("The server returned an invalid response");
  }

  if (!response.ok) {
    const result = apiErrorSchema.safeParse(data);
    if (!result.success) {
      throw new Error("The server returned an unexpected error.");
    }
    throw new ApiRequestError(
      result.data.error.code,
      result.data.error.message,
    );
  }
  if (schema) {
    return schema.parse(data);
  }

  return data as T;
}
