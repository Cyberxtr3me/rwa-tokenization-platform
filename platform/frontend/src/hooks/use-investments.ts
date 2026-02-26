"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { Investment, PortfolioSummary } from "@/types";

export function useInvestments(token?: string) {
  return useQuery({
    queryKey: ["investments"],
    queryFn: () => api.get<{ data: Investment[] }>("/investments", token),
    enabled: !!token,
  });
}

export function usePortfolio(token?: string) {
  return useQuery({
    queryKey: ["portfolio"],
    queryFn: () => api.get<{ data: PortfolioSummary }>("/investments/portfolio", token),
    enabled: !!token,
  });
}

export function useCreateInvestment(token?: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: { projectId: string; amount: number; paymentMethod: string }) =>
      api.post<{ data: Investment }>("/investments", data, token),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["investments"] });
      queryClient.invalidateQueries({ queryKey: ["portfolio"] });
    },
  });
}
