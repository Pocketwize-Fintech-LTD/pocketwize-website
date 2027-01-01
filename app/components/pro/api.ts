/** The Pocketwize API for website payments (see backend /web-billing). */
export const API = (process.env.NEXT_PUBLIC_API_URL || "https://api.getpocketwize.com/api/v1").replace(/\/$/, "");

export type PlanId = "pro" | "elite";
export type Cycle = "monthly" | "yearly";
export type Prices = {
  open: boolean;
  currency: "NGN";
  plans: { plan: PlanId; name: string; monthly: number; yearly: number }[];
};
export type Me = {
  firstName: string;
  plan: string;
  expiresAt: string | null;
  billedBy: "app_store" | "google_play" | "website" | null;
  web: { plan: PlanId; expiresAt: string } | null;
};

/** Reads the answer, and turns an error answer into a message people can read. */
export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API}${path}`, {
    ...init,
    headers: { "content-type": "application/json", ...(init?.headers ?? {}) },
  });
  const json = (await res.json().catch(() => null)) as Record<string, unknown> | null;
  if (!res.ok) {
    const m = json?.message;
    const message = Array.isArray(m) ? m.join(" ") : typeof m === "string" ? m : null;
    throw Object.assign(new Error(message || "Something went wrong. Please try again."), {
      status: res.status,
    });
  }
  // Some answers come wrapped in { data }.
  return ((json && "data" in json && json.data) || json) as T;
}

export const naira = (n: number) => `₦${n.toLocaleString("en-NG")}`;
export const longDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
export const PLAN_NAME: Record<string, string> = { free: "Free", pro: "Pro", elite: "Elite" };
