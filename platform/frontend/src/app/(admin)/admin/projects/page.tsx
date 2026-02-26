"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { formatCurrency } from "@/lib/utils";
import { PROJECT_STATUS_LABELS, ASSET_TYPE_LABELS } from "@/lib/constants";
import type { Project, ProjectStatus } from "@/types";

const MOCK_PROJECTS: Project[] = [
  {
    id: "proj-001",
    name: "Torre Residencial Puerto Madero",
    slug: "torre-residencial-puerto-madero",
    description: "Desarrollo residencial premium de 20 pisos en Puerto Madero, Buenos Aires.",
    status: "DRAFT",
    assetType: "REAL_ESTATE",
    economicRightType: "SALE_PARTICIPATION",
    jurisdiction: "AR",
    targetAmount: 2500000,
    minimumInvestment: 500,
    raisedAmount: 0,
    expectedYield: 12.5,
    tokenSymbol: "Trpm",
    tokenPrice: 100,
    galleryImages: [],
    owner: { id: "user-001", firstName: "Carlos", lastName: "Mendez" },
  },
  {
    id: "proj-002",
    name: "Centro Comercial Palermo",
    slug: "centro-comercial-palermo",
    description: "Centro comercial de uso mixto en el corazon de Palermo Soho.",
    status: "UNDER_REVIEW",
    assetType: "COMMERCIAL_RE",
    economicRightType: "RENTAL_INCOME",
    jurisdiction: "AR",
    targetAmount: 5000000,
    minimumInvestment: 1000,
    raisedAmount: 0,
    expectedYield: 9.8,
    tokenSymbol: "CCP",
    tokenPrice: 250,
    galleryImages: [],
    owner: { id: "user-002", firstName: "Maria", lastName: "Lopez" },
  },
  {
    id: "proj-003",
    name: "Fondo Agroindustrial Pampa",
    slug: "fondo-agroindustrial-pampa",
    description: "Fondo de inversion en tierras productivas de la region pampeana.",
    status: "APPROVED",
    assetType: "AGRICULTURE",
    economicRightType: "PROFIT_SHARING",
    jurisdiction: "AR",
    targetAmount: 1800000,
    minimumInvestment: 200,
    raisedAmount: 0,
    expectedYield: 15.0,
    tokenSymbol: "FAP",
    tokenPrice: 50,
    galleryImages: [],
    owner: { id: "user-003", firstName: "Roberto", lastName: "Fernandez" },
  },
  {
    id: "proj-004",
    name: "Infraestructura Energetica Sur",
    slug: "infraestructura-energetica-sur",
    description: "Proyecto de energia renovable con paneles solares en la Patagonia.",
    status: "ACTIVE",
    assetType: "INFRASTRUCTURE",
    economicRightType: "REVENUE_SHARING",
    jurisdiction: "AR",
    targetAmount: 3200000,
    minimumInvestment: 750,
    raisedAmount: 1850000,
    expectedYield: 11.2,
    tokenSymbol: "IES",
    tokenPrice: 150,
    galleryImages: [],
    investorCount: 234,
    owner: { id: "user-004", firstName: "Ana", lastName: "Garcia" },
  },
  {
    id: "proj-005",
    name: "Club Deportivo Tokenizado",
    slug: "club-deportivo-tokenizado",
    description: "Tokenizacion de derechos economicos de un club deportivo de primera division.",
    status: "COMPLETED",
    assetType: "SPORTS_RIGHTS",
    economicRightType: "HYBRID",
    jurisdiction: "AR",
    targetAmount: 4000000,
    minimumInvestment: 100,
    raisedAmount: 4000000,
    expectedYield: 8.5,
    tokenSymbol: "CDT",
    tokenPrice: 200,
    galleryImages: [],
    investorCount: 1023,
    owner: { id: "user-005", firstName: "Diego", lastName: "Torres" },
  },
];

function getStatusBadgeVariant(status: ProjectStatus) {
  switch (status) {
    case "DRAFT":
      return "secondary" as const;
    case "UNDER_REVIEW":
      return "warning" as const;
    case "APPROVED":
      return "success" as const;
    case "ACTIVE":
      return "default" as const;
    case "COMPLETED":
      return "outline" as const;
    case "CANCELLED":
      return "destructive" as const;
    default:
      return "secondary" as const;
  }
}

const ALL_STATUSES: ProjectStatus[] = [
  "DRAFT",
  "UNDER_REVIEW",
  "APPROVED",
  "ACTIVE",
  "FUNDED",
  "IN_PROGRESS",
  "DISTRIBUTING",
  "COMPLETED",
  "CANCELLED",
];

export default function AdminProjectsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");

  const filteredProjects = MOCK_PROJECTS.filter((project) => {
    const matchesSearch =
      search === "" ||
      project.name.toLowerCase().includes(search.toLowerCase()) ||
      project.owner.firstName.toLowerCase().includes(search.toLowerCase()) ||
      project.owner.lastName.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = statusFilter === "" || project.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen">
      <header className="border-b">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <h1 className="text-xl font-bold">RWA Admin</h1>
          <nav className="flex items-center gap-4">
            <a href="/admin/projects" className="text-sm font-medium text-foreground">
              Proyectos
            </a>
            <a href="/admin/users" className="text-sm text-muted-foreground hover:text-foreground">
              Usuarios
            </a>
            <a href="/admin/compliance" className="text-sm text-muted-foreground hover:text-foreground">
              Compliance
            </a>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <h2 className="mb-6 text-3xl font-bold">Gestion de Proyectos</h2>

        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex flex-col gap-4 sm:flex-row">
              <div className="flex-1">
                <Input
                  placeholder="Buscar por nombre o propietario..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div>
                <select
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:w-[200px]"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="">Todos los estados</option>
                  {ALL_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {PROJECT_STATUS_LABELS[status]}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">
              Proyectos ({filteredProjects.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left">
                    <th className="pb-3 pr-4 font-medium text-muted-foreground">Nombre</th>
                    <th className="pb-3 pr-4 font-medium text-muted-foreground">Propietario</th>
                    <th className="pb-3 pr-4 font-medium text-muted-foreground">Tipo de Activo</th>
                    <th className="pb-3 pr-4 font-medium text-muted-foreground">Estado</th>
                    <th className="pb-3 pr-4 text-right font-medium text-muted-foreground">Monto Objetivo</th>
                    <th className="pb-3 pr-4 text-right font-medium text-muted-foreground">Recaudado</th>
                    <th className="pb-3 font-medium text-muted-foreground">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProjects.map((project) => (
                    <tr key={project.id} className="border-b last:border-0">
                      <td className="py-4 pr-4">
                        <div>
                          <p className="font-medium">{project.name}</p>
                          <p className="text-xs text-muted-foreground">{project.id}</p>
                        </div>
                      </td>
                      <td className="py-4 pr-4">
                        {project.owner.firstName} {project.owner.lastName}
                      </td>
                      <td className="py-4 pr-4">
                        {ASSET_TYPE_LABELS[project.assetType]}
                      </td>
                      <td className="py-4 pr-4">
                        <Badge variant={getStatusBadgeVariant(project.status)}>
                          {PROJECT_STATUS_LABELS[project.status]}
                        </Badge>
                      </td>
                      <td className="py-4 pr-4 text-right">
                        {formatCurrency(project.targetAmount)}
                      </td>
                      <td className="py-4 pr-4 text-right">
                        {formatCurrency(project.raisedAmount)}
                      </td>
                      <td className="py-4">
                        <div className="flex items-center gap-2">
                          {(project.status === "UNDER_REVIEW" || project.status === "DRAFT") && (
                            <Button size="sm" variant="default">
                              Aprobar
                            </Button>
                          )}
                          {(project.status === "UNDER_REVIEW" || project.status === "DRAFT") && (
                            <Button size="sm" variant="destructive">
                              Rechazar
                            </Button>
                          )}
                          <Button size="sm" variant="outline">
                            Ver
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredProjects.length === 0 && (
                    <tr>
                      <td colSpan={7} className="py-8 text-center text-muted-foreground">
                        No se encontraron proyectos con los filtros aplicados.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
