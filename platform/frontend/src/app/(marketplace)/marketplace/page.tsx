"use client";

import { useState } from "react";
import { useProjects } from "@/hooks/use-projects";
import { ProjectCard } from "@/components/marketplace/project-card";
import { LoadingSpinner } from "@/components/shared/loading-spinner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ASSET_TYPE_LABELS } from "@/lib/constants";

export default function MarketplacePage() {
  const [search, setSearch] = useState("");
  const [assetType, setAssetType] = useState("");
  const [page, setPage] = useState(1);

  const { data, isLoading, error } = useProjects({
    status: "ACTIVE",
    search: search || undefined,
    assetType: assetType || undefined,
    page,
    limit: 12,
  });

  return (
    <div className="min-h-screen">
      <header className="border-b">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <h1 className="text-xl font-bold">RWA Platform</h1>
          <nav className="flex items-center gap-4">
            <a href="/dashboard" className="text-sm text-muted-foreground hover:text-foreground">
              Dashboard
            </a>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold">Marketplace</h2>
          <p className="mt-2 text-muted-foreground">
            Explora proyectos tokenizados y comienza a invertir en activos del mundo real
          </p>
        </div>

        <div className="mb-6 flex flex-col gap-4 sm:flex-row">
          <Input
            placeholder="Buscar proyectos..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="max-w-sm"
          />
          <div className="flex flex-wrap gap-2">
            <Button
              variant={assetType === "" ? "default" : "outline"}
              size="sm"
              onClick={() => { setAssetType(""); setPage(1); }}
            >
              Todos
            </Button>
            {Object.entries(ASSET_TYPE_LABELS).map(([key, label]) => (
              <Button
                key={key}
                variant={assetType === key ? "default" : "outline"}
                size="sm"
                onClick={() => { setAssetType(key); setPage(1); }}
              >
                {label}
              </Button>
            ))}
          </div>
        </div>

        {isLoading && <LoadingSpinner className="py-20" size="lg" />}

        {error && (
          <div className="py-20 text-center text-muted-foreground">
            Error al cargar proyectos. Intenta de nuevo.
          </div>
        )}

        {data && (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {data.data.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>

            {data.data.length === 0 && (
              <div className="py-20 text-center text-muted-foreground">
                No se encontraron proyectos con estos filtros.
              </div>
            )}

            {data.pagination.totalPages > 1 && (
              <div className="mt-8 flex items-center justify-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={!data.pagination.hasPrev}
                  onClick={() => setPage((p) => p - 1)}
                >
                  Anterior
                </Button>
                <span className="text-sm text-muted-foreground">
                  Pagina {data.pagination.page} de {data.pagination.totalPages}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={!data.pagination.hasNext}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Siguiente
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
