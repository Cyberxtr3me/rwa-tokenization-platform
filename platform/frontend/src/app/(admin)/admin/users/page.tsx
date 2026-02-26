"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { KYC_STATUS_LABELS } from "@/lib/constants";
import type { User, UserRole, KycStatus } from "@/types";

interface AdminUser extends User {
  registeredAt: string;
}

const ROLE_LABELS: Record<UserRole, string> = {
  INVESTOR: "Inversor",
  ASSET_OWNER: "Propietario",
  ADMINISTRATOR: "Administrador",
  COMPLIANCE: "Compliance",
  PLATFORM_ADMIN: "Admin Plataforma",
};

const ALL_ROLES: UserRole[] = [
  "INVESTOR",
  "ASSET_OWNER",
  "ADMINISTRATOR",
  "COMPLIANCE",
  "PLATFORM_ADMIN",
];

const MOCK_USERS: AdminUser[] = [
  {
    id: "user-001",
    email: "carlos.mendez@email.com",
    firstName: "Carlos",
    lastName: "Mendez",
    role: "ASSET_OWNER",
    walletAddress: "0x1a2b3c4d5e6f7890abcdef1234567890abcdef12",
    kycStatus: "APPROVED",
    registeredAt: "2025-08-15T10:30:00Z",
  },
  {
    id: "user-002",
    email: "maria.lopez@email.com",
    firstName: "Maria",
    lastName: "Lopez",
    role: "INVESTOR",
    walletAddress: "0x2b3c4d5e6f7890abcdef1234567890abcdef1234",
    kycStatus: "PENDING",
    registeredAt: "2025-11-20T14:15:00Z",
  },
  {
    id: "user-003",
    email: "roberto.fernandez@email.com",
    firstName: "Roberto",
    lastName: "Fernandez",
    role: "INVESTOR",
    kycStatus: "IN_PROGRESS",
    registeredAt: "2026-01-05T09:00:00Z",
  },
  {
    id: "user-004",
    email: "ana.garcia@admin.rwa.com",
    firstName: "Ana",
    lastName: "Garcia",
    role: "PLATFORM_ADMIN",
    walletAddress: "0x4d5e6f7890abcdef1234567890abcdef12345678",
    kycStatus: "APPROVED",
    registeredAt: "2025-06-01T08:00:00Z",
  },
  {
    id: "user-005",
    email: "diego.torres@compliance.rwa.com",
    firstName: "Diego",
    lastName: "Torres",
    role: "COMPLIANCE",
    walletAddress: "0x5e6f7890abcdef1234567890abcdef1234567890",
    kycStatus: "REJECTED",
    registeredAt: "2026-02-10T16:45:00Z",
  },
];

function getKycBadgeVariant(status: KycStatus) {
  switch (status) {
    case "APPROVED":
      return "success" as const;
    case "PENDING":
      return "warning" as const;
    case "IN_PROGRESS":
      return "secondary" as const;
    case "REJECTED":
      return "destructive" as const;
    case "EXPIRED":
      return "outline" as const;
    default:
      return "secondary" as const;
  }
}

function getRoleBadgeVariant(role: UserRole) {
  switch (role) {
    case "PLATFORM_ADMIN":
      return "default" as const;
    case "ADMINISTRATOR":
      return "default" as const;
    case "COMPLIANCE":
      return "secondary" as const;
    case "ASSET_OWNER":
      return "outline" as const;
    case "INVESTOR":
      return "success" as const;
    default:
      return "secondary" as const;
  }
}

function shortenAddress(address: string): string {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("es-AR", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function AdminUsersPage() {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("");

  const filteredUsers = MOCK_USERS.filter((user) => {
    const matchesSearch =
      search === "" ||
      user.firstName.toLowerCase().includes(search.toLowerCase()) ||
      user.lastName.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase());

    const matchesRole = roleFilter === "" || user.role === roleFilter;

    return matchesSearch && matchesRole;
  });

  return (
    <div className="min-h-screen">
      <header className="border-b">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <h1 className="text-xl font-bold">RWA Admin</h1>
          <nav className="flex items-center gap-4">
            <a href="/admin/projects" className="text-sm text-muted-foreground hover:text-foreground">
              Proyectos
            </a>
            <a href="/admin/users" className="text-sm font-medium text-foreground">
              Usuarios
            </a>
            <a href="/admin/compliance" className="text-sm text-muted-foreground hover:text-foreground">
              Compliance
            </a>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <h2 className="mb-6 text-3xl font-bold">Gestion de Usuarios</h2>

        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex flex-col gap-4 sm:flex-row">
              <div className="flex-1">
                <Input
                  placeholder="Buscar por nombre o email..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div>
                <select
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:w-[200px]"
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value)}
                >
                  <option value="">Todos los roles</option>
                  {ALL_ROLES.map((role) => (
                    <option key={role} value={role}>
                      {ROLE_LABELS[role]}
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
              Usuarios ({filteredUsers.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left">
                    <th className="pb-3 pr-4 font-medium text-muted-foreground">Nombre</th>
                    <th className="pb-3 pr-4 font-medium text-muted-foreground">Email</th>
                    <th className="pb-3 pr-4 font-medium text-muted-foreground">Rol</th>
                    <th className="pb-3 pr-4 font-medium text-muted-foreground">Estado KYC</th>
                    <th className="pb-3 pr-4 font-medium text-muted-foreground">Wallet</th>
                    <th className="pb-3 pr-4 font-medium text-muted-foreground">Registro</th>
                    <th className="pb-3 font-medium text-muted-foreground">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user) => (
                    <tr key={user.id} className="border-b last:border-0">
                      <td className="py-4 pr-4">
                        <div>
                          <p className="font-medium">
                            {user.firstName} {user.lastName}
                          </p>
                          <p className="text-xs text-muted-foreground">{user.id}</p>
                        </div>
                      </td>
                      <td className="py-4 pr-4">{user.email}</td>
                      <td className="py-4 pr-4">
                        <Badge variant={getRoleBadgeVariant(user.role)}>
                          {ROLE_LABELS[user.role]}
                        </Badge>
                      </td>
                      <td className="py-4 pr-4">
                        <Badge variant={getKycBadgeVariant(user.kycStatus)}>
                          {KYC_STATUS_LABELS[user.kycStatus]}
                        </Badge>
                      </td>
                      <td className="py-4 pr-4 font-mono text-xs">
                        {user.walletAddress ? shortenAddress(user.walletAddress) : (
                          <span className="text-muted-foreground">Sin wallet</span>
                        )}
                      </td>
                      <td className="py-4 pr-4">{formatDate(user.registeredAt)}</td>
                      <td className="py-4">
                        <div className="flex items-center gap-2">
                          <Button size="sm" variant="outline">
                            Ver
                          </Button>
                          <Button size="sm" variant="ghost">
                            Editar
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredUsers.length === 0 && (
                    <tr>
                      <td colSpan={7} className="py-8 text-center text-muted-foreground">
                        No se encontraron usuarios con los filtros aplicados.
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
