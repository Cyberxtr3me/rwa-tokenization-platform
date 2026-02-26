"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LoadingSpinner } from "@/components/shared/loading-spinner";
import { formatCurrency, formatPercentage, cn } from "@/lib/utils";
import {
  ASSET_TYPE_LABELS,
  ECONOMIC_RIGHT_LABELS,
  PROJECT_STATUS_LABELS,
} from "@/lib/constants";
import type { Project, DividendRound } from "@/types";

type TabId = "overview" | "investors" | "dividends" | "documents";

const TABS: { id: TabId; label: string }[] = [
  { id: "overview", label: "Resumen" },
  { id: "investors", label: "Inversores" },
  { id: "dividends", label: "Dividendos" },
  { id: "documents", label: "Documentos" },
];

function getStatusVariant(
  status: Project["status"]
): "default" | "secondary" | "success" | "warning" | "destructive" | "outline" {
  const map: Record<Project["status"], "default" | "secondary" | "success" | "warning" | "destructive" | "outline"> = {
    DRAFT: "secondary",
    UNDER_REVIEW: "warning",
    APPROVED: "default",
    ACTIVE: "success",
    FUNDED: "success",
    IN_PROGRESS: "default",
    DISTRIBUTING: "success",
    COMPLETED: "outline",
    CANCELLED: "destructive",
  };
  return map[status];
}

export default function ProjectDetailPage() {
  const params = useParams();
  const projectId = params.id as string;
  const [activeTab, setActiveTab] = useState<TabId>("overview");

  // TODO: Replace with real data fetching - useProject(projectId) hook
  // const { data: project, isLoading, error } = useProject(projectId);
  const isLoading = false;

  // TODO: Replace with actual API data
  const project: Project = {
    id: projectId,
    name: "Torre Residencial Palermo",
    slug: "torre-residencial-palermo",
    description:
      "Proyecto de desarrollo inmobiliario en el barrio de Palermo, Buenos Aires. Edificio de 12 pisos con 48 unidades funcionales, amenities premium y locales comerciales en planta baja. Ubicacion estrategica a 2 cuadras del subte D y rodeado de espacios verdes.",
    shortDescription:
      "Edificio residencial premium en Palermo con 48 unidades y amenities de primera categoria.",
    status: "ACTIVE",
    assetType: "REAL_ESTATE",
    economicRightType: "SALE_PARTICIPATION",
    jurisdiction: "Argentina",
    targetAmount: 2500000,
    minimumInvestment: 100,
    raisedAmount: 1875000,
    expectedYield: 14.5,
    distributionFreq: "QUARTERLY",
    projectDuration: 36,
    tokenSymbol: "TPAL",
    tokenPrice: 10,
    coverImageUrl: undefined,
    galleryImages: [],
    launchDate: "2025-11-01",
    fundingDeadline: "2026-06-01",
    owner: { id: "owner-1", firstName: "Carlos", lastName: "Mendez" },
    investorCount: 142,
  };

  // TODO: Replace with real investor data from API
  const mockInvestors = [
    {
      id: "inv-1",
      name: "Maria Garcia",
      amount: 25000,
      tokens: 2500,
      date: "2025-12-15",
    },
    {
      id: "inv-2",
      name: "Juan Lopez",
      amount: 10000,
      tokens: 1000,
      date: "2025-12-20",
    },
    {
      id: "inv-3",
      name: "Ana Martinez",
      amount: 50000,
      tokens: 5000,
      date: "2026-01-05",
    },
    {
      id: "inv-4",
      name: "Roberto Silva",
      amount: 5000,
      tokens: 500,
      date: "2026-01-12",
    },
    {
      id: "inv-5",
      name: "Laura Fernandez",
      amount: 15000,
      tokens: 1500,
      date: "2026-02-01",
    },
  ];

  // TODO: Replace with real dividend data from API
  const mockDividends: DividendRound[] = [
    {
      id: "div-1",
      projectId: projectId,
      roundNumber: 1,
      totalAmount: 45000,
      claimedAmount: 38250,
      description: "Distribucion Q4 2025 - Ingreso por preventas",
      distributionType: "PERIODIC",
      snapshotDate: "2025-12-31",
      isActive: false,
    },
    {
      id: "div-2",
      projectId: projectId,
      roundNumber: 2,
      totalAmount: 52000,
      claimedAmount: 0,
      description: "Distribucion Q1 2026 - Ingreso por ventas parciales",
      distributionType: "PERIODIC",
      snapshotDate: "2026-03-31",
      isActive: true,
    },
  ];

  // TODO: Replace with real documents data from API
  const mockDocuments = [
    {
      id: "doc-1",
      name: "Prospecto de Inversion",
      type: "PDF",
      uploadedAt: "2025-10-15",
    },
    {
      id: "doc-2",
      name: "Estudio de Titulo",
      type: "PDF",
      uploadedAt: "2025-10-15",
    },
    {
      id: "doc-3",
      name: "Planos Arquitectonicos",
      type: "PDF",
      uploadedAt: "2025-10-20",
    },
    {
      id: "doc-4",
      name: "Informe Financiero Q4 2025",
      type: "PDF",
      uploadedAt: "2026-01-10",
    },
    {
      id: "doc-5",
      name: "Contrato de Fideicomiso",
      type: "PDF",
      uploadedAt: "2025-10-15",
    },
  ];

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const progress = (project.raisedAmount / project.targetAmount) * 100;
  const totalTokens = project.targetAmount / (project.tokenPrice || 1);
  const tokensSold = project.raisedAmount / (project.tokenPrice || 1);

  return (
    <div className="min-h-screen">
      <header className="border-b">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <h1 className="text-xl font-bold">RWA Platform</h1>
          <nav className="flex items-center gap-4">
            <Link
              href="/owner"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Mis Proyectos
            </Link>
            <Link
              href="/owner/projects/new"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Nuevo Proyecto
            </Link>
            <Link
              href="/marketplace"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Marketplace
            </Link>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Link
            href="/owner"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            &larr; Volver al panel
          </Link>
        </div>

        {/* Project Title and Status */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-3xl font-bold">{project.name}</h2>
              <Badge variant={getStatusVariant(project.status)}>
                {PROJECT_STATUS_LABELS[project.status]}
              </Badge>
            </div>
            <p className="mt-1 text-muted-foreground">
              {ASSET_TYPE_LABELS[project.assetType]} &middot;{" "}
              {ECONOMIC_RIGHT_LABELS[project.economicRightType]} &middot;{" "}
              {project.jurisdiction}
            </p>
          </div>
          <div className="flex gap-2">
            {/* TODO: Wire up edit and settings actions */}
            <Button variant="outline" size="sm">
              Editar
            </Button>
            <Button variant="outline" size="sm">
              Configuracion
            </Button>
          </div>
        </div>

        {/* Overview Stat Cards */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Recaudado
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">
                {formatCurrency(project.raisedAmount)}
              </p>
              <p className="text-sm text-muted-foreground">
                de {formatCurrency(project.targetAmount)}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Inversores
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{project.investorCount}</p>
              <p className="text-sm text-muted-foreground">
                inversores activos
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Token
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">${project.tokenSymbol}</p>
              <p className="text-sm text-muted-foreground">
                {formatCurrency(project.tokenPrice || 0)} por token
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Rendimiento Esperado
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-green-600">
                {project.expectedYield
                  ? formatPercentage(project.expectedYield)
                  : "N/A"}
              </p>
              <p className="text-sm text-muted-foreground">
                anual estimado
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Progress Bar */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">
                Progreso de financiamiento
              </span>
              <span className="text-muted-foreground">
                {progress.toFixed(1)}%
              </span>
            </div>
            <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full rounded-full bg-primary transition-all"
                style={{ width: `${Math.min(progress, 100)}%` }}
              />
            </div>
            <div className="mt-2 flex justify-between text-xs text-muted-foreground">
              <span>
                {tokensSold.toLocaleString("es-AR")} tokens vendidos
              </span>
              <span>
                {totalTokens.toLocaleString("es-AR")} tokens totales
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Tab Navigation */}
        <div className="mb-6 flex gap-1 border-b">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "px-4 py-2 text-sm font-medium transition-colors",
                activeTab === tab.id
                  ? "border-b-2 border-primary text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === "overview" && (
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="text-lg">
                  Descripcion del Proyecto
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Detalles</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tipo de activo</span>
                  <span className="font-medium">
                    {ASSET_TYPE_LABELS[project.assetType]}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    Derecho economico
                  </span>
                  <span className="font-medium">
                    {ECONOMIC_RIGHT_LABELS[project.economicRightType]}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Jurisdiccion</span>
                  <span className="font-medium">{project.jurisdiction}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    Inversion minima
                  </span>
                  <span className="font-medium">
                    {formatCurrency(project.minimumInvestment)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Distribucion</span>
                  <span className="font-medium">
                    {project.distributionFreq || "N/A"}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Duracion</span>
                  <span className="font-medium">
                    {project.projectDuration
                      ? `${project.projectDuration} meses`
                      : "N/A"}
                  </span>
                </div>
                {project.launchDate && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      Fecha de lanzamiento
                    </span>
                    <span className="font-medium">{project.launchDate}</span>
                  </div>
                )}
                {project.fundingDeadline && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      Cierre de financiamiento
                    </span>
                    <span className="font-medium">
                      {project.fundingDeadline}
                    </span>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "investors" && (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">
                Inversores ({project.investorCount})
              </CardTitle>
              <CardDescription>
                Lista de inversores que participan en este proyecto
              </CardDescription>
            </CardHeader>
            <CardContent>
              {/* TODO: Replace with paginated investor list from API */}
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b text-left">
                      <th className="pb-3 font-medium text-muted-foreground">
                        Inversor
                      </th>
                      <th className="pb-3 font-medium text-muted-foreground">
                        Monto invertido
                      </th>
                      <th className="pb-3 font-medium text-muted-foreground">
                        Tokens
                      </th>
                      <th className="pb-3 font-medium text-muted-foreground">
                        Fecha
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockInvestors.map((investor) => (
                      <tr key={investor.id} className="border-b last:border-0">
                        <td className="py-3 font-medium">{investor.name}</td>
                        <td className="py-3">
                          {formatCurrency(investor.amount)}
                        </td>
                        <td className="py-3">
                          {investor.tokens.toLocaleString("es-AR")}
                        </td>
                        <td className="py-3 text-muted-foreground">
                          {investor.date}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
            <CardFooter>
              {/* TODO: Add pagination and export functionality */}
              <Button variant="outline" size="sm">
                Exportar listado
              </Button>
            </CardFooter>
          </Card>
        )}

        {activeTab === "dividends" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold">
                  Rondas de Distribucion
                </h3>
                <p className="text-sm text-muted-foreground">
                  Historial de distribuciones a inversores
                </p>
              </div>
              {/* TODO: Wire up create distribution action */}
              <Button size="sm">Nueva Distribucion</Button>
            </div>

            {mockDividends.map((dividend) => (
              <Card key={dividend.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-base">
                        Ronda #{dividend.roundNumber}
                      </CardTitle>
                      <CardDescription>{dividend.description}</CardDescription>
                    </div>
                    <Badge
                      variant={dividend.isActive ? "success" : "secondary"}
                    >
                      {dividend.isActive ? "Activa" : "Finalizada"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Monto total
                      </p>
                      <p className="text-lg font-semibold">
                        {formatCurrency(dividend.totalAmount)}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Reclamado
                      </p>
                      <p className="text-lg font-semibold">
                        {formatCurrency(dividend.claimedAmount)}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Fecha de snapshot
                      </p>
                      <p className="text-lg font-semibold">
                        {dividend.snapshotDate}
                      </p>
                    </div>
                  </div>
                  {dividend.totalAmount > 0 && (
                    <div className="mt-4">
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Progreso de reclamo</span>
                        <span>
                          {(
                            (dividend.claimedAmount / dividend.totalAmount) *
                            100
                          ).toFixed(1)}
                          %
                        </span>
                      </div>
                      <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-secondary">
                        <div
                          className="h-full rounded-full bg-primary transition-all"
                          style={{
                            width: `${Math.min(
                              (dividend.claimedAmount / dividend.totalAmount) *
                                100,
                              100
                            )}%`,
                          }}
                        />
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {activeTab === "documents" && (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">
                    Documentos del Proyecto
                  </CardTitle>
                  <CardDescription>
                    Archivos legales, financieros y tecnicos
                  </CardDescription>
                </div>
                {/* TODO: Wire up document upload functionality */}
                <Button size="sm">Subir Documento</Button>
              </div>
            </CardHeader>
            <CardContent>
              {/* TODO: Replace with real documents from API */}
              <div className="space-y-2">
                {mockDocuments.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between rounded-md border p-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded bg-muted text-xs font-medium text-muted-foreground">
                        {doc.type}
                      </div>
                      <div>
                        <p className="text-sm font-medium">{doc.name}</p>
                        <p className="text-xs text-muted-foreground">
                          Subido el {doc.uploadedAt}
                        </p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      Descargar
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
