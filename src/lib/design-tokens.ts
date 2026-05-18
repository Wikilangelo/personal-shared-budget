export const designTokens = {
  colors: {
    primary: "#10B981",
    primaryHover: "#059669",
    primarySoft: "#ECFDF5",
    textPrimary: "#0F172A",
    textSecondary: "#64748B",
    border: "#E2E8F0",
    background: "#F8FAFC",
    card: "#FFFFFF",
    danger: "#EF4444",
    dangerSoft: "#FEF2F2",
    shared: "#7C3AED",
    sharedSoft: "#F3E8FF",
    personal: "#2563EB",
    personalSoft: "#EFF6FF",
    orange: "#F97316",
    orangeSoft: "#FFF7ED",
    graySoft: "#F1F5F9",
  },
  spacing: {
    pageX: "20px",
    card: "16px",
    rhythmSm: "12px",
    rhythmMd: "16px",
    rhythmLg: "24px",
    rhythmScreen: "32px",
  },
  radius: {
    card: "24px",
    button: "16px",
    input: "16px",
    icon: "14px",
  },
  shadows: {
    card: "0 10px 30px rgba(15, 23, 42, 0.06)",
    nav: "0 -10px 30px rgba(15, 23, 42, 0.08)",
  },
  typography: {
    pageTitle: "text-xl font-semibold",
    sectionTitle: "text-sm font-semibold",
    mainAmount: "text-3xl font-bold",
    cardAmount: "text-lg font-semibold",
    metadata: "text-xs text-muted-foreground",
    button: "text-sm font-medium",
  },
} as const;

export type DesignTokens = typeof designTokens;
