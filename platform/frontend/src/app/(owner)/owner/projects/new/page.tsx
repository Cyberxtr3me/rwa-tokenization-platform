"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { projectSchema, type ProjectInput } from "@/lib/validations";
import { ASSET_TYPE_LABELS, ECONOMIC_RIGHT_LABELS } from "@/lib/constants";

const DISTRIBUTION_FREQUENCY_OPTIONS = [
  { value: "MONTHLY", label: "Mensual" },
  { value: "QUARTERLY", label: "Trimestral" },
  { value: "SEMI_ANNUAL", label: "Semestral" },
  { value: "ANNUAL", label: "Anual" },
];

export default function NewProjectPage() {
  const router = useRouter();
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProjectInput>({
    resolver: zodResolver(projectSchema),
  });

  const onSubmit = async (data: ProjectInput) => {
    setError("");
    try {
      // TODO: POST to API endpoint - replace with actual api.post call
      // const token = localStorage.getItem("token");
      // const result = await api.post("/projects", data, token);
      // router.push(`/owner/projects/${result.data.id}`);
      console.log("Project data to submit:", data);
      router.push("/owner");
    } catch {
      setError("Error al crear el proyecto. Intenta de nuevo.");
    }
  };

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

        <div className="mb-8">
          <h2 className="text-3xl font-bold">Crear Nuevo Proyecto</h2>
          <p className="mt-2 text-muted-foreground">
            Completa los datos de tu proyecto para tokenizar tu activo del mundo
            real
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-md bg-destructive/10 p-3 text-sm text-destructive">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* Section 1: Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Informacion Basica</CardTitle>
              <CardDescription>
                Datos principales de tu proyecto
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium">
                  Nombre del proyecto
                </label>
                <Input
                  id="name"
                  placeholder="Ej: Torre Residencial Palermo"
                  {...register("name")}
                />
                {errors.name && (
                  <p className="text-xs text-destructive">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="shortDescription"
                  className="text-sm font-medium"
                >
                  Descripcion corta
                </label>
                <Input
                  id="shortDescription"
                  placeholder="Breve resumen del proyecto (max 200 caracteres)"
                  {...register("shortDescription")}
                />
                {errors.shortDescription && (
                  <p className="text-xs text-destructive">
                    {errors.shortDescription.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label htmlFor="description" className="text-sm font-medium">
                  Descripcion completa
                </label>
                <textarea
                  id="description"
                  rows={5}
                  className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder="Describe tu proyecto en detalle: ubicacion, caracteristicas del activo, estrategia de inversion, equipo, etc. (minimo 50 caracteres)"
                  {...register("description")}
                />
                {errors.description && (
                  <p className="text-xs text-destructive">
                    {errors.description.message}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Section 2: Asset Details */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Detalles del Activo</CardTitle>
              <CardDescription>
                Tipo de activo y configuracion legal
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="assetType" className="text-sm font-medium">
                    Tipo de activo
                  </label>
                  <select
                    id="assetType"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    {...register("assetType")}
                  >
                    <option value="">Seleccionar tipo</option>
                    {Object.entries(ASSET_TYPE_LABELS).map(([key, label]) => (
                      <option key={key} value={key}>
                        {label}
                      </option>
                    ))}
                  </select>
                  {errors.assetType && (
                    <p className="text-xs text-destructive">
                      {errors.assetType.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="economicRightType"
                    className="text-sm font-medium"
                  >
                    Tipo de derecho economico
                  </label>
                  <select
                    id="economicRightType"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    {...register("economicRightType")}
                  >
                    <option value="">Seleccionar derecho</option>
                    {Object.entries(ECONOMIC_RIGHT_LABELS).map(
                      ([key, label]) => (
                        <option key={key} value={key}>
                          {label}
                        </option>
                      )
                    )}
                  </select>
                  {errors.economicRightType && (
                    <p className="text-xs text-destructive">
                      {errors.economicRightType.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="jurisdiction" className="text-sm font-medium">
                  Jurisdiccion
                </label>
                <Input
                  id="jurisdiction"
                  placeholder="Ej: Argentina, Uruguay, Colombia"
                  {...register("jurisdiction")}
                />
                {errors.jurisdiction && (
                  <p className="text-xs text-destructive">
                    {errors.jurisdiction.message}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Section 3: Financial Details */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Datos Financieros</CardTitle>
              <CardDescription>
                Parametros economicos de la tokenizacion
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label
                    htmlFor="targetAmount"
                    className="text-sm font-medium"
                  >
                    Monto objetivo (USD)
                  </label>
                  <Input
                    id="targetAmount"
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="Ej: 500000"
                    {...register("targetAmount", { valueAsNumber: true })}
                  />
                  {errors.targetAmount && (
                    <p className="text-xs text-destructive">
                      {errors.targetAmount.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="minimumInvestment"
                    className="text-sm font-medium"
                  >
                    Inversion minima (USD)
                  </label>
                  <Input
                    id="minimumInvestment"
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="Ej: 100"
                    {...register("minimumInvestment", { valueAsNumber: true })}
                  />
                  {errors.minimumInvestment && (
                    <p className="text-xs text-destructive">
                      {errors.minimumInvestment.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-2">
                  <label
                    htmlFor="expectedYield"
                    className="text-sm font-medium"
                  >
                    Rendimiento esperado (%)
                  </label>
                  <Input
                    id="expectedYield"
                    type="number"
                    min="0"
                    max="100"
                    step="0.1"
                    placeholder="Ej: 12.5"
                    {...register("expectedYield", { valueAsNumber: true })}
                  />
                  {errors.expectedYield && (
                    <p className="text-xs text-destructive">
                      {errors.expectedYield.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="distributionFreq"
                    className="text-sm font-medium"
                  >
                    Frecuencia de distribucion
                  </label>
                  <select
                    id="distributionFreq"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    {...register("distributionFreq")}
                  >
                    <option value="">Seleccionar frecuencia</option>
                    {DISTRIBUTION_FREQUENCY_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  {errors.distributionFreq && (
                    <p className="text-xs text-destructive">
                      {errors.distributionFreq.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="projectDuration"
                    className="text-sm font-medium"
                  >
                    Duracion del proyecto (meses)
                  </label>
                  <Input
                    id="projectDuration"
                    type="number"
                    min="1"
                    placeholder="Ej: 36"
                    {...register("projectDuration", { valueAsNumber: true })}
                  />
                  {errors.projectDuration && (
                    <p className="text-xs text-destructive">
                      {errors.projectDuration.message}
                    </p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Submit */}
          <Card>
            <CardFooter className="flex justify-between pt-6">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.push("/owner")}
              >
                Cancelar
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Creando proyecto..." : "Crear Proyecto"}
              </Button>
            </CardFooter>
          </Card>
        </form>
      </div>
    </div>
  );
}
