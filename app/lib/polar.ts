import { Polar } from "@polar-sh/sdk";

export type PolarServer = "sandbox" | "production";

export function getPolarServer(): PolarServer {
  return process.env.POLAR_SERVER === "sandbox" ? "sandbox" : "production";
}

export function createPolarClient() {
  const accessToken = process.env.POLAR_ACCESS_TOKEN;
  if (!accessToken) throw new Error("POLAR_ACCESS_TOKEN is not configured");

  return new Polar({ accessToken, server: getPolarServer() });
}

export function getAppUrl() {
  return (process.env.NEXT_PUBLIC_APP_URL || "https://kuvlo.io").replace(/\/$/, "");
}

