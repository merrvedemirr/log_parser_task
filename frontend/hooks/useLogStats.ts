"use client";

import { useQuery } from "@tanstack/react-query";
import { logService } from "@/services/logService";
import { queryKeys } from "@/lib/queryKeys";

export function useLogStats() {
  const topIps = useQuery({
    queryKey: queryKeys.stats.topIps,
    queryFn: logService.getTopIps,
    retry: false,
  });

  const statusCodes = useQuery({
    queryKey: queryKeys.stats.statusCodes,
    queryFn: logService.getStatusCodes,
    retry: false,
  });

  const topPaths = useQuery({
    queryKey: queryKeys.stats.topPaths,
    queryFn: logService.getTopPaths,
    retry: false,
  });

  const isLoading =
    topIps.isPending || statusCodes.isPending || topPaths.isPending;
  const error = topIps.error || statusCodes.error || topPaths.error;

  return {
    topIps: topIps.data ?? [],
    statusCodes: statusCodes.data ?? {},
    topPaths: topPaths.data ?? [],
    isLoading,
    error: error instanceof Error ? error.message : null,
    refetch: () => {
      topIps.refetch();
      statusCodes.refetch();
      topPaths.refetch();
    },
  };
}
