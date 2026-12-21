"use client";

import { Toaster } from "sonner";

export function Toasts() {
  return (
    <Toaster
      theme="dark"
      position="bottom-right"
      offset={{ bottom: 20, right: 20 }}
      mobileOffset={{ bottom: 16, left: 12, right: 12 }}
      toastOptions={{
        style: {
          background: "#1A1D25",
          border: "1px solid #343946",
          color: "#F2F1EC",
          fontFamily: "var(--font-sans)",
          fontSize: "0.9375rem",
          borderRadius: "12px",
        },
        actionButtonStyle: { background: "#C8F34B", color: "#0A0B0D", minHeight: 32, fontWeight: 600 },
      }}
    />
  );
}
