"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { Project, PaginatedResponse } from "@/types";

interface ProjectFilters {
  status?: string;
  assetType?: string;
  jurisdiction?: string;
  search?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  order?: "asc" | "desc";
}

export function useProjects(filters: ProjectFilters = {}) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== "") params.set(key, String(value));
  });

  return useQuery({
    queryKey: ["projects", filters],
    queryFn: () => api.get<PaginatedResponse<Project>>(`/projects?${params.toString()}`),
  });
}

export function useProject(slug: string) {
  return useQuery({
    queryKey: ["project", slug],
    queryFn: () => api.get<{ data: Project }>(`/projects/${slug}`),
    enabled: !!slug,
  });
}
