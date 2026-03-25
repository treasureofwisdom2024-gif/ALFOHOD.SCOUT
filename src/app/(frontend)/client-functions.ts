"use client";
import { isCorsOriginError } from "next-sanity/live";
import { toast } from "sonner";
export function handleError(error: unknown) {
  if (isCorsOriginError(error)) {
    const { addOriginUrl } = error;
    toast.error("Sanity Live connection failed", {
      description: "CORS policy blocked the origin.",
      action: addOriginUrl
        ? {
            label: "Manage",
            onClick: () => window.open(addOriginUrl.toString(), "_blank"),
          }
        : undefined,
    });
  } else {
    console.error(error);
  }
}
