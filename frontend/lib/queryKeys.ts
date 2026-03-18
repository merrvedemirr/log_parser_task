export const queryKeys = {
  stats: {
    all: ["stats"] as const,
    topIps: ["stats", "top-ips"] as const,
    statusCodes: ["stats", "status-codes"] as const,
    topPaths: ["stats", "top-paths"] as const,
  },
} as const;
