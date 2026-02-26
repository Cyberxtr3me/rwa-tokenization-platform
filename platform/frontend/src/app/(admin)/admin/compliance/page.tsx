"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { KYC_STATUS_LABELS } from "@/lib/constants";
import type { KycStatus } from "@/types";

interface KycVerification {
  id: string;
  userId: string;
  firstName: string;
  lastName: string;
  email: string;
  kycStatus: KycStatus;
  submittedAt: string;
  documentType: string;
  riskLevel: "BAJO" | "MEDIO" | "ALTO";
}

interface ComplianceAlert {
  id: string;
  type: "DOCUMENT_EXPIRED" | "SUSPICIOUS_ACTIVITY" | "LARGE_TRANSACTION" | "KYC_MISMATCH";
  severity: "INFO" | "WARNING" | "CRITICAL";
  message: string;
  userId: string;
  userName: string;
  createdAt: string;
  resolved: boolean;
}

const ALERT_TYPE_LABELS: Record<string, string> = {
  DOCUMENT_EXPIRED: "Documento expirado",
  SUSPICIOUS_ACTIVITY: "Actividad sospechosa",
  LARGE_TRANSACTION: "Transaccion grande",
  KYC_MISMATCH: "Discrepancia KYC",
};

const MOCK_VERIFICATIONS: KycVerification[] = [
  {
    id: "kyc-001",
    userId: "user-010",
    firstName: "Lucia",
    lastName: "Martinez",
    email: "lucia.martinez@email.com",
    kycStatus: "PENDING",
    submittedAt: "2026-02-23T09:30:00Z",
    documentType: "DNI",
    riskLevel: "BAJO",
  },
  {
    id: "kyc-002",
    userId: "user-011",
    firstName: "Fernando",
    lastName: "Ruiz",
    email: "fernando.ruiz@email.com",
    kycStatus: "PENDING",
    submittedAt: "2026-02-22T15:45:00Z",
    documentType: "Pasaporte",
    riskLevel: "MEDIO",
  },
  {
    id: "kyc-003",
    userId: "user-012",
    firstName: "Valentina",
    lastName: "Sosa",
    email: "valentina.sosa@email.com",
    kycStatus: "PENDING",
    submittedAt: "2026-02-21T11:20:00Z",
    documentType: "DNI",
    riskLevel: "BAJO",
  },
  {
    id: "kyc-004",
    userId: "user-013",
    firstName: "Martin",
    lastName: "Acosta",
    email: "martin.acosta@email.com",
    kycStatus: "IN_PROGRESS",
    submittedAt: "2026-02-20T08:10:00Z",
    documentType: "Pasaporte",
    riskLevel: "ALTO",
  },
  {
    id: "kyc-005",
    userId: "user-014",
    firstName: "Camila",
    lastName: "Herrera",
    email: "camila.herrera@email.com",
    kycStatus: "PENDING",
    submittedAt: "2026-02-24T17:00:00Z",
    documentType: "DNI",
    riskLevel: "BAJO",
  },
];

const MOCK_ALERTS: ComplianceAlert[] = [
  {
    id: "alert-001",
    type: "LARGE_TRANSACTION",
    severity: "WARNING",
    message: "Inversion de USD 50.000 detectada. Requiere revision manual segun politica AML.",
    userId: "user-008",
    userName: "Jorge Ramirez",
    createdAt: "2026-02-25T08:15:00Z",
    resolved: false,
  },
  {
    id: "alert-002",
    type: "DOCUMENT_EXPIRED",
    severity: "INFO",
    message: "El documento de identidad del usuario expiro hace 30 dias. Se requiere actualizacion.",
    userId: "user-006",
    userName: "Patricia Vega",
    createdAt: "2026-02-24T14:30:00Z",
    resolved: false,
  },
  {
    id: "alert-003",
    type: "SUSPICIOUS_ACTIVITY",
    severity: "CRITICAL",
    message: "Multiples intentos de inversion desde diferentes direcciones IP en un periodo de 10 minutos.",
    userId: "user-015",
    userName: "Ricardo Blanco",
    createdAt: "2026-02-24T10:05:00Z",
    resolved: false,
  },
  {
    id: "alert-004",
    type: "KYC_MISMATCH",
    severity: "WARNING",
    message: "Discrepancia entre nombre en documento y nombre registrado en la plataforma.",
    userId: "user-009",
    userName: "Silvia Moreno",
    createdAt: "2026-02-23T16:45:00Z",
    resolved: true,
  },
];

const KYC_SUMMARY = {
  pending: 4,
  approved: 128,
  rejected: 12,
  expired: 5,
};

function getRiskBadgeVariant(risk: string) {
  switch (risk) {
    case "BAJO":
      return "success" as const;
    case "MEDIO":
      return "warning" as const;
    case "ALTO":
      return "destructive" as const;
    default:
      return "secondary" as const;
  }
}

function getSeverityBadgeVariant(severity: string) {
  switch (severity) {
    case "INFO":
      return "secondary" as const;
    case "WARNING":
      return "warning" as const;
    case "CRITICAL":
      return "destructive" as const;
    default:
      return "secondary" as const;
  }
}

function getSeverityLabel(severity: string): string {
  switch (severity) {
    case "INFO":
      return "Info";
    case "WARNING":
      return "Advertencia";
    case "CRITICAL":
      return "Critico";
    default:
      return severity;
  }
}

function formatDateTime(dateString: string): string {
  return new Date(dateString).toLocaleDateString("es-AR", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function AdminCompliancePage() {
  const [verifications, setVerifications] = useState(MOCK_VERIFICATIONS);
  const [alerts, setAlerts] = useState(MOCK_ALERTS);

  const pendingVerifications = verifications.filter(
    (v) => v.kycStatus === "PENDING" || v.kycStatus === "IN_PROGRESS"
  );
  const unresolvedAlerts = alerts.filter((a) => !a.resolved);

  function handleApproveKyc(id: string) {
    setVerifications((prev) =>
      prev.map((v) => (v.id === id ? { ...v, kycStatus: "APPROVED" as KycStatus } : v))
    );
  }

  function handleRejectKyc(id: string) {
    setVerifications((prev) =>
      prev.map((v) => (v.id === id ? { ...v, kycStatus: "REJECTED" as KycStatus } : v))
    );
  }

  function handleResolveAlert(id: string) {
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, resolved: true } : a))
    );
  }

  return (
    <div className="min-h-screen">
      <header className="border-b">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <h1 className="text-xl font-bold">RWA Admin</h1>
          <nav className="flex items-center gap-4">
            <a href="/admin/projects" className="text-sm text-muted-foreground hover:text-foreground">
              Proyectos
            </a>
            <a href="/admin/users" className="text-sm text-muted-foreground hover:text-foreground">
              Usuarios
            </a>
            <a href="/admin/compliance" className="text-sm font-medium text-foreground">
              Compliance
            </a>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <h2 className="mb-6 text-3xl font-bold">Compliance y KYC</h2>

        {/* Summary Cards */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                KYC Pendientes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-yellow-600">{KYC_SUMMARY.pending}</p>
              <p className="text-xs text-muted-foreground">Requieren revision</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                KYC Aprobados
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-green-600">{KYC_SUMMARY.approved}</p>
              <p className="text-xs text-muted-foreground">Usuarios verificados</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                KYC Rechazados
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-red-600">{KYC_SUMMARY.rejected}</p>
              <p className="text-xs text-muted-foreground">Verificaciones fallidas</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                KYC Expirados
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-gray-600">{KYC_SUMMARY.expired}</p>
              <p className="text-xs text-muted-foreground">Necesitan renovacion</p>
            </CardContent>
          </Card>
        </div>

        {/* Pending Verifications */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-lg">
              Verificaciones Pendientes ({pendingVerifications.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {pendingVerifications.length === 0 ? (
              <p className="py-8 text-center text-muted-foreground">
                No hay verificaciones pendientes en este momento.
              </p>
            ) : (
              <div className="space-y-4">
                {pendingVerifications.map((verification) => (
                  <div
                    key={verification.id}
                    className="flex flex-col gap-4 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <div>
                          <p className="font-medium">
                            {verification.firstName} {verification.lastName}
                          </p>
                          <p className="text-sm text-muted-foreground">{verification.email}</p>
                        </div>
                      </div>
                      <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                        <span>Documento: {verification.documentType}</span>
                        <span>Enviado: {formatDateTime(verification.submittedAt)}</span>
                        <Badge variant={getRiskBadgeVariant(verification.riskLevel)}>
                          Riesgo {verification.riskLevel.toLowerCase()}
                        </Badge>
                        <Badge
                          variant={
                            verification.kycStatus === "PENDING" ? "warning" : "secondary"
                          }
                        >
                          {KYC_STATUS_LABELS[verification.kycStatus]}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="default"
                        onClick={() => handleApproveKyc(verification.id)}
                      >
                        Aprobar
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleRejectKyc(verification.id)}
                      >
                        Rechazar
                      </Button>
                      <Button size="sm" variant="outline">
                        Ver Documentos
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Compliance Alerts */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">
              Alertas de Compliance ({unresolvedAlerts.length} sin resolver)
            </CardTitle>
          </CardHeader>
          <CardContent>
            {alerts.length === 0 ? (
              <p className="py-8 text-center text-muted-foreground">
                No hay alertas de compliance registradas.
              </p>
            ) : (
              <div className="space-y-4">
                {alerts.map((alert) => (
                  <div
                    key={alert.id}
                    className={`flex flex-col gap-4 rounded-lg border p-4 sm:flex-row sm:items-start sm:justify-between ${
                      alert.resolved ? "opacity-60" : ""
                    }`}
                  >
                    <div className="flex-1">
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <Badge variant={getSeverityBadgeVariant(alert.severity)}>
                          {getSeverityLabel(alert.severity)}
                        </Badge>
                        <Badge variant="outline">
                          {ALERT_TYPE_LABELS[alert.type]}
                        </Badge>
                        {alert.resolved && (
                          <Badge variant="success">Resuelta</Badge>
                        )}
                      </div>
                      <p className="text-sm">{alert.message}</p>
                      <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                        <span>Usuario: {alert.userName}</span>
                        <span>{formatDateTime(alert.createdAt)}</span>
                      </div>
                    </div>
                    {!alert.resolved && (
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleResolveAlert(alert.id)}
                        >
                          Marcar Resuelta
                        </Button>
                        <Button size="sm" variant="ghost">
                          Investigar
                        </Button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
