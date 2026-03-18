"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { logService } from "@/services/logService";
import { queryKeys } from "@/lib/queryKeys";

export function useLogUpload() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: logService.upload,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.stats.all });
    },
  });

  return {
    upload: mutation.mutateAsync,
    isLoading: mutation.isPending,
    error: mutation.error instanceof Error ? mutation.error.message : null,
    data: mutation.data,
    reset: mutation.reset,
  };
}
