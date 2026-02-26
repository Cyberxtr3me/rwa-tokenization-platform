"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, Globe, TrendingUp, Users, Wallet } from "lucide-react";
import { useProject } from "@/hooks/use-projects";
import { LoadingSpinner } from "@/components/shared/loading-spinner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatCurrency, formatPercentage, cn } from "@/lib/utils";
import {
  ASSET_TYPE_LABELS,
  ECONOMIC_RIGHT_LABELS,
  PROJECT_STATUS_LABELS,
} from "@/lib/constants";

const STATUS_VARIANT_MAP: Record<string, "default" | "secondary" | "success" | "warning" | "destructive" | "outline"> = {
  DRAFT: "secondary",
  UNDER_REVIEW: "warning",
  APPROVED: "outline",
  ACTIVE: "success",
  FUNDED: "success",
  IN_PROGRESS: "default",
  DISTRIBUTING: "default",
  COMPLETED: "secondary",
  CANCELLED: "destructive",
};

const DISTRIBUTION_FREQ_LABELS: Record<string, string> = {
  MONTHLY: "Mensual",
  QUARTERLY: "Trimestral",
  SEMI_ANNUAL: "Semestral",
  ANNUAL: "Anual",
  AT_MATURITY: "Al vencimiento",
  EVENT_BASED: "Por evento",
};

function formatDistributionFreq(freq: string): string {
  return DISTRIBUTION_FREQ_LABELS[freq] ?? freq;
}

function formatDuration(months: number): string {
  if (months < 12) {
    return `${months} ${months === 1 ? "mes" : "meses"}`;
  }
  const years = Math.floor(months / 12);
  const remaining = months % 12;
  const yearLabel = `${years} ${years === 1 ? "ano" : "anos"}`;
  if (remaining === 0) return yearLabel;
  return `${yearLabel} y ${remaining} ${remaining === 1 ? "mes" : "meses"}`;
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("es-AR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function ProjectDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const { data, isLoading, error } = useProject(params.slug);
  const [showInvestModal, setShowInvestModal] = useState(false);

  // ---------- Loading state ----------
  if (isLoading) {
    return (
      <div className="min-h-screen">
        <PageHeader />
        <LoadingSpinner className="py-32" size="lg" />
      </div>
    );
  }

  // ---------- Error state ----------
  if (error || !data) {
    return (
      <div className="min-h-screen">
        <PageHeader />
        <div className="container mx-auto px-4 py-20 text-center">
          <h2 className="text-xl font-semibold">Error al cargar el proyecto</h2>
          <p className="mt-2 text-muted-foreground">
            No pudimos encontrar el proyecto solicitado. Es posible que haya sido
            eliminado o que la URL sea incorrecta.
          </p>
          <Link href="/marketplace">
            <Button variant="outline" className="mt-6">
              Volver al Marketplace
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const project = data.data;
  const progress =
    project.targetAmount > 0
      ? (project.raisedAmount / project.targetAmount) * 100
      : 0;
  const clampedProgress = Math.min(progress, 100);

  return (
    <div className="min-h-screen">
      <PageHeader />

      {/* ---------- Cover image ---------- */}
      <div className="relative h-64 w-full bg-muted sm:h-80 lg:h-96">
        {project.coverImageUrl ? (
          <img
            src={project.coverImageUrl}
            alt={project.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-lg text-muted-foreground">
            {ASSET_TYPE_LABELS[project.assetType] ?? project.assetType}
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* ---------- Back link ---------- */}
        <Link
          href="/marketplace"
          className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver al Marketplace
        </Link>

        {/* ---------- Title row + badges ---------- */}
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight lg:text-4xl">
              {project.name}
            </h1>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={STATUS_VARIANT_MAP[project.status] ?? "secondary"}>
                {PROJECT_STATUS_LABELS[project.status] ?? project.status}
              </Badge>
              <Badge variant="outline">
                {ASSET_TYPE_LABELS[project.assetType] ?? project.assetType}
              </Badge>
              {project.tokenSymbol && (
                <Badge variant="secondary">${project.tokenSymbol}</Badge>
              )}
            </div>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* ========== Main column ========== */}
          <div className="space-y-8 lg:col-span-2">
            {/* ---------- Key metrics ---------- */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              <MetricCard
                icon={<Wallet className="h-4 w-4 text-muted-foreground" />}
                label="Meta de recaudacion"
                value={formatCurrency(project.targetAmount)}
              />
              <MetricCard
                icon={<TrendingUp className="h-4 w-4 text-muted-foreground" />}
                label="Monto recaudado"
                value={formatCurrency(project.raisedAmount)}
              />
              <MetricCard
                icon={<Wallet className="h-4 w-4 text-muted-foreground" />}
                label="Inversion minima"
                value={formatCurrency(project.minimumInvestment)}
              />
              {project.expectedYield != null && (
                <MetricCard
                  icon={<TrendingUp className="h-4 w-4 text-green-600" />}
                  label="Rendimiento esperado"
                  value={formatPercentage(project.expectedYield)}
                  valueClassName="text-green-600"
                />
              )}
              {project.tokenPrice != null && (
                <MetricCard
                  icon={<Wallet className="h-4 w-4 text-muted-foreground" />}
                  label="Precio por token"
                  value={formatCurrency(project.tokenPrice)}
                />
              )}
              {project.investorCount != null && (
                <MetricCard
                  icon={<Users className="h-4 w-4 text-muted-foreground" />}
                  label="Inversores"
                  value={String(project.investorCount)}
                />
              )}
            </div>

            {/* ---------- Progress bar ---------- */}
            <Card>
              <CardContent className="pt-6">
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">
                    Progreso de recaudacion
                  </span>
                  <span className="font-semibold">
                    {clampedProgress.toFixed(1)}%
                  </span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-secondary">
                  <div
                    className={cn(
                      "h-full rounded-full bg-primary transition-all duration-500",
                      clampedProgress >= 100 && "bg-green-600",
                    )}
                    style={{ width: `${clampedProgress}%` }}
                  />
                </div>
                <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                  <span>{formatCurrency(project.raisedAmount)}</span>
                  <span>{formatCurrency(project.targetAmount)}</span>
                </div>
              </CardContent>
            </Card>

            {/* ---------- Description ---------- */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Descripcion del proyecto</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="whitespace-pre-line leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
              </CardContent>
            </Card>

            {/* ---------- Gallery ---------- */}
            {project.galleryImages.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Galeria</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                    {project.galleryImages.map((img, idx) => (
                      <div
                        key={idx}
                        className="aspect-video overflow-hidden rounded-md bg-muted"
                      >
                        <img
                          src={img}
                          alt={`${project.name} - imagen ${idx + 1}`}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* ========== Sidebar column ========== */}
          <div className="space-y-6">
            {/* ---------- Invest CTA ---------- */}
            <Card className="border-primary/20">
              <CardContent className="pt-6">
                <Button
                  size="lg"
                  className="w-full text-base"
                  onClick={() => setShowInvestModal(true)}
                >
                  Invertir en este proyecto
                </Button>
                <p className="mt-3 text-center text-xs text-muted-foreground">
                  Inversion minima: {formatCurrency(project.minimumInvestment)}
                </p>
              </CardContent>
            </Card>

            {/* ---------- Economic details ---------- */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Detalles economicos</CardTitle>
                <CardDescription>
                  Informacion sobre los derechos y terminos del proyecto
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <DetailRow
                  icon={<TrendingUp className="h-4 w-4" />}
                  label="Tipo de derecho"
                  value={
                    ECONOMIC_RIGHT_LABELS[project.economicRightType] ??
                    project.economicRightType
                  }
                />
                {project.distributionFreq && (
                  <DetailRow
                    icon={<Clock className="h-4 w-4" />}
                    label="Frecuencia de distribucion"
                    value={formatDistributionFreq(project.distributionFreq)}
                  />
                )}
                {project.projectDuration != null && (
                  <DetailRow
                    icon={<Calendar className="h-4 w-4" />}
                    label="Duracion del proyecto"
                    value={formatDuration(project.projectDuration)}
                  />
                )}
                <DetailRow
                  icon={<Globe className="h-4 w-4" />}
                  label="Jurisdiccion"
                  value={project.jurisdiction}
                />
                {project.launchDate && (
                  <DetailRow
                    icon={<Calendar className="h-4 w-4" />}
                    label="Fecha de lanzamiento"
                    value={formatDate(project.launchDate)}
                  />
                )}
                {project.fundingDeadline && (
                  <DetailRow
                    icon={<Clock className="h-4 w-4" />}
                    label="Fecha limite de fondeo"
                    value={formatDate(project.fundingDeadline)}
                  />
                )}
              </CardContent>
            </Card>

            {/* ---------- Owner info ---------- */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Propietario del activo</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                    {project.owner.firstName.charAt(0)}
                    {project.owner.lastName.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium">
                      {project.owner.firstName} {project.owner.lastName}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Propietario del proyecto
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* ---------- Invest modal placeholder ---------- */}
      {showInvestModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
          onClick={() => setShowInvestModal(false)}
        >
          <div
            className="mx-4 w-full max-w-md rounded-lg bg-background p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-semibold">Invertir en {project.name}</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              El flujo de inversion estara disponible proximamente. Por el momento,
              esta funcionalidad se encuentra en desarrollo.
            </p>
            <div className="mt-4 rounded-md bg-muted p-4 text-sm">
              <p>
                <span className="font-medium">Token:</span>{" "}
                {project.tokenSymbol ? `$${project.tokenSymbol}` : "N/A"}
              </p>
              <p className="mt-1">
                <span className="font-medium">Precio por token:</span>{" "}
                {project.tokenPrice != null
                  ? formatCurrency(project.tokenPrice)
                  : "N/A"}
              </p>
              <p className="mt-1">
                <span className="font-medium">Inversion minima:</span>{" "}
                {formatCurrency(project.minimumInvestment)}
              </p>
            </div>
            <div className="mt-6 flex justify-end">
              <Button
                variant="outline"
                onClick={() => setShowInvestModal(false)}
              >
                Cerrar
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Shared sub-components                                               */
/* ------------------------------------------------------------------ */

function PageHeader() {
  return (
    <header className="border-b">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/marketplace" className="text-xl font-bold">
          RWA Platform
        </Link>
        <nav className="flex items-center gap-4">
          <Link
            href="/marketplace"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            Marketplace
          </Link>
          <Link
            href="/dashboard"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            Dashboard
          </Link>
        </nav>
      </div>
    </header>
  );
}

function MetricCard({
  icon,
  label,
  value,
  valueClassName,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  valueClassName?: string;
}) {
  return (
    <Card>
      <CardContent className="flex flex-col gap-1 p-4">
        <div className="flex items-center gap-1.5">
          {icon}
          <span className="text-xs text-muted-foreground">{label}</span>
        </div>
        <span className={cn("text-lg font-semibold", valueClassName)}>
          {value}
        </span>
      </CardContent>
    </Card>
  );
}

function DetailRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 text-muted-foreground">{icon}</div>
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-sm font-medium">{value}</p>
      </div>
    </div>
  );
}
