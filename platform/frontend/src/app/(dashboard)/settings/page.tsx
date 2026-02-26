"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn, shortenAddress } from "@/lib/utils";
import { KYC_STATUS_LABELS } from "@/lib/constants";
import type { User, KycStatus } from "@/types";

// ---------------------------------------------------------------------------
// Mock data
// ---------------------------------------------------------------------------

// TODO: Replace mock user with data from auth context / API (e.g. useUser hook)
const MOCK_USER: User = {
  id: "usr_01HQXYZ",
  email: "carlos.gomez@example.com",
  firstName: "Carlos",
  lastName: "Gomez",
  role: "INVESTOR",
  walletAddress: "0x1a2B3c4D5e6F7a8B9c0D1E2F3a4B5c6D7E8F9a0b",
  kycStatus: "APPROVED",
};

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

type ProfileFormValues = {
  firstName: string;
  lastName: string;
  email: string;
};

type PasswordFormValues = {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
};

type NotificationPreferences = {
  investments: boolean;
  dividends: boolean;
  marketplace: boolean;
};

const KYC_BADGE_VARIANT: Record<
  KycStatus,
  "success" | "warning" | "destructive" | "default" | "secondary"
> = {
  PENDING: "secondary",
  IN_PROGRESS: "warning",
  APPROVED: "success",
  REJECTED: "destructive",
  EXPIRED: "destructive",
};

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export default function SettingsPage() {
  const [user] = useState<User>(MOCK_USER);

  // --- Profile form ---
  const {
    register: registerProfile,
    handleSubmit: handleProfileSubmit,
    formState: { errors: profileErrors, isSubmitting: isProfileSubmitting },
  } = useForm<ProfileFormValues>({
    defaultValues: {
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
    },
  });

  const onProfileSave = async (data: ProfileFormValues) => {
    // TODO: Call API to update profile (e.g. PUT /api/users/me)
    console.log("Profile update payload:", data);
  };

  // --- Password form ---
  const {
    register: registerPassword,
    handleSubmit: handlePasswordSubmit,
    formState: { errors: passwordErrors, isSubmitting: isPasswordSubmitting },
    watch: watchPassword,
    reset: resetPasswordForm,
  } = useForm<PasswordFormValues>();

  const onPasswordChange = async (data: PasswordFormValues) => {
    // TODO: Call API to change password (e.g. POST /api/auth/change-password)
    console.log("Password change payload:", {
      currentPassword: data.currentPassword,
      newPassword: data.newPassword,
    });
    resetPasswordForm();
  };

  // --- Notifications ---
  const [notifications, setNotifications] = useState<NotificationPreferences>({
    investments: true,
    dividends: true,
    marketplace: false,
  });

  const toggleNotification = (key: keyof NotificationPreferences) => {
    setNotifications((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      // TODO: Persist notification preferences via API (e.g. PATCH /api/users/me/preferences)
      console.log("Notification preferences updated:", next);
      return next;
    });
  };

  // --- Wallet ---
  const [isConnectingWallet, setIsConnectingWallet] = useState(false);

  const handleConnectWallet = async () => {
    setIsConnectingWallet(true);
    // TODO: Integrate with wagmi / RainbowKit connect flow
    console.log("Initiating wallet connection...");
    setTimeout(() => setIsConnectingWallet(false), 1500);
  };

  const handleDisconnectWallet = () => {
    // TODO: Integrate with wagmi disconnect
    console.log("Wallet disconnected");
  };

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <h1 className="text-xl font-bold">RWA Platform</h1>
          <nav className="flex items-center gap-4">
            <a
              href="/marketplace"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Marketplace
            </a>
            <a
              href="/dashboard"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Dashboard
            </a>
            <a
              href="/portfolio"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Portfolio
            </a>
          </nav>
        </div>
      </header>

      {/* Main content */}
      <div className="container mx-auto px-4 py-8">
        <h2 className="mb-6 text-3xl font-bold">Configuracion</h2>

        <div className="grid gap-6">
          {/* ----------------------------------------------------------------
            1. Perfil
          ---------------------------------------------------------------- */}
          <Card>
            <CardHeader>
              <CardTitle>Informacion Personal</CardTitle>
              <CardDescription>
                Actualiza tu nombre y datos de contacto.
              </CardDescription>
            </CardHeader>
            <form onSubmit={handleProfileSubmit(onProfileSave)}>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label
                      htmlFor="firstName"
                      className="text-sm font-medium leading-none"
                    >
                      Nombre
                    </label>
                    <Input
                      id="firstName"
                      placeholder="Tu nombre"
                      {...registerProfile("firstName", {
                        required: "El nombre es obligatorio",
                      })}
                    />
                    {profileErrors.firstName && (
                      <p className="text-sm text-destructive">
                        {profileErrors.firstName.message}
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="lastName"
                      className="text-sm font-medium leading-none"
                    >
                      Apellido
                    </label>
                    <Input
                      id="lastName"
                      placeholder="Tu apellido"
                      {...registerProfile("lastName", {
                        required: "El apellido es obligatorio",
                      })}
                    />
                    {profileErrors.lastName && (
                      <p className="text-sm text-destructive">
                        {profileErrors.lastName.message}
                      </p>
                    )}
                  </div>
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="text-sm font-medium leading-none"
                  >
                    Correo electronico
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="tu@email.com"
                    {...registerProfile("email", {
                      required: "El correo es obligatorio",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Formato de correo invalido",
                      },
                    })}
                  />
                  {profileErrors.email && (
                    <p className="text-sm text-destructive">
                      {profileErrors.email.message}
                    </p>
                  )}
                </div>
              </CardContent>
              <CardFooter>
                <Button type="submit" disabled={isProfileSubmitting}>
                  {isProfileSubmitting ? "Guardando..." : "Guardar cambios"}
                </Button>
              </CardFooter>
            </form>
          </Card>

          {/* ----------------------------------------------------------------
            2. Estado KYC
          ---------------------------------------------------------------- */}
          <Card>
            <CardHeader>
              <CardTitle>Verificacion de Identidad (KYC)</CardTitle>
              <CardDescription>
                Tu estado de verificacion determina las operaciones que puedes
                realizar en la plataforma.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium">Estado actual:</span>
                <Badge variant={KYC_BADGE_VARIANT[user.kycStatus]}>
                  {KYC_STATUS_LABELS[user.kycStatus]}
                </Badge>
              </div>

              {user.kycStatus === "APPROVED" && (
                <p className="text-sm text-muted-foreground">
                  Tu identidad ha sido verificada. Puedes operar sin
                  restricciones.
                </p>
              )}

              {user.kycStatus === "PENDING" && (
                <p className="text-sm text-muted-foreground">
                  Aun no has iniciado el proceso de verificacion. Completa tu
                  KYC para poder invertir.
                </p>
              )}

              {user.kycStatus === "IN_PROGRESS" && (
                <p className="text-sm text-muted-foreground">
                  Tu verificacion esta en proceso. Te notificaremos cuando se
                  complete.
                </p>
              )}

              {user.kycStatus === "REJECTED" && (
                <p className="text-sm text-destructive">
                  Tu verificacion fue rechazada. Por favor, intenta nuevamente
                  con la documentacion correcta.
                </p>
              )}

              {user.kycStatus === "EXPIRED" && (
                <p className="text-sm text-destructive">
                  Tu verificacion ha expirado. Debes renovarla para continuar
                  operando.
                </p>
              )}
            </CardContent>
            <CardFooter>
              {user.kycStatus === "APPROVED" ? (
                <Button variant="outline" asChild>
                  <a href="/kyc">Ver detalles de verificacion</a>
                </Button>
              ) : (
                <Button asChild>
                  <a href="/kyc">
                    {user.kycStatus === "PENDING"
                      ? "Iniciar verificacion"
                      : "Reiniciar verificacion"}
                  </a>
                </Button>
              )}
            </CardFooter>
          </Card>

          {/* ----------------------------------------------------------------
            3. Wallet
          ---------------------------------------------------------------- */}
          <Card>
            <CardHeader>
              <CardTitle>Wallet</CardTitle>
              <CardDescription>
                Conecta tu wallet para recibir tokens y dividendos.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {user.walletAddress ? (
                <div className="flex items-center gap-3">
                  <div className="flex h-10 items-center rounded-md border bg-muted px-3">
                    <span className="font-mono text-sm">
                      {shortenAddress(user.walletAddress)}
                    </span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      navigator.clipboard.writeText(user.walletAddress ?? "");
                    }}
                  >
                    Copiar
                  </Button>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  No hay wallet conectada. Conecta una wallet para operar con
                  tokens en la plataforma.
                </p>
              )}
            </CardContent>
            <CardFooter className="gap-2">
              {user.walletAddress ? (
                <Button variant="destructive" onClick={handleDisconnectWallet}>
                  Desconectar wallet
                </Button>
              ) : (
                <Button
                  onClick={handleConnectWallet}
                  disabled={isConnectingWallet}
                >
                  {isConnectingWallet ? "Conectando..." : "Conectar wallet"}
                </Button>
              )}
            </CardFooter>
          </Card>

          {/* ----------------------------------------------------------------
            4. Notificaciones
          ---------------------------------------------------------------- */}
          <Card>
            <CardHeader>
              <CardTitle>Notificaciones por Correo</CardTitle>
              <CardDescription>
                Elige que notificaciones deseas recibir en tu correo
                electronico.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <NotificationToggle
                label="Inversiones"
                description="Confirmaciones de compra, estados de transaccion y actualizaciones de proyectos."
                checked={notifications.investments}
                onChange={() => toggleNotification("investments")}
              />
              <NotificationToggle
                label="Dividendos"
                description="Avisos de distribucion de dividendos y pagos recibidos."
                checked={notifications.dividends}
                onChange={() => toggleNotification("dividends")}
              />
              <NotificationToggle
                label="Marketplace"
                description="Nuevos proyectos disponibles, ofertas en el mercado secundario y alertas de precio."
                checked={notifications.marketplace}
                onChange={() => toggleNotification("marketplace")}
              />
            </CardContent>
          </Card>

          {/* ----------------------------------------------------------------
            5. Seguridad - Cambiar contrasena
          ---------------------------------------------------------------- */}
          <Card>
            <CardHeader>
              <CardTitle>Seguridad</CardTitle>
              <CardDescription>
                Cambia tu contrasena para mantener tu cuenta protegida.
              </CardDescription>
            </CardHeader>
            <form onSubmit={handlePasswordSubmit(onPasswordChange)}>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label
                    htmlFor="currentPassword"
                    className="text-sm font-medium leading-none"
                  >
                    Contrasena actual
                  </label>
                  <Input
                    id="currentPassword"
                    type="password"
                    placeholder="Ingresa tu contrasena actual"
                    {...registerPassword("currentPassword", {
                      required: "La contrasena actual es obligatoria",
                    })}
                  />
                  {passwordErrors.currentPassword && (
                    <p className="text-sm text-destructive">
                      {passwordErrors.currentPassword.message}
                    </p>
                  )}
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label
                      htmlFor="newPassword"
                      className="text-sm font-medium leading-none"
                    >
                      Nueva contrasena
                    </label>
                    <Input
                      id="newPassword"
                      type="password"
                      placeholder="Minimo 8 caracteres"
                      {...registerPassword("newPassword", {
                        required: "La nueva contrasena es obligatoria",
                        minLength: {
                          value: 8,
                          message:
                            "La contrasena debe tener al menos 8 caracteres",
                        },
                      })}
                    />
                    {passwordErrors.newPassword && (
                      <p className="text-sm text-destructive">
                        {passwordErrors.newPassword.message}
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="confirmPassword"
                      className="text-sm font-medium leading-none"
                    >
                      Confirmar contrasena
                    </label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      placeholder="Repite la nueva contrasena"
                      {...registerPassword("confirmPassword", {
                        required: "Debes confirmar la contrasena",
                        validate: (value) =>
                          value === watchPassword("newPassword") ||
                          "Las contrasenas no coinciden",
                      })}
                    />
                    {passwordErrors.confirmPassword && (
                      <p className="text-sm text-destructive">
                        {passwordErrors.confirmPassword.message}
                      </p>
                    )}
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button type="submit" disabled={isPasswordSubmitting}>
                  {isPasswordSubmitting
                    ? "Cambiando..."
                    : "Cambiar contrasena"}
                </Button>
              </CardFooter>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

interface NotificationToggleProps {
  label: string;
  description: string;
  checked: boolean;
  onChange: () => void;
}

function NotificationToggle({
  label,
  description,
  checked,
  onChange,
}: NotificationToggleProps) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="space-y-0.5">
        <p className="text-sm font-medium">{label}</p>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={onChange}
        className={cn(
          "relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          checked ? "bg-primary" : "bg-input",
        )}
      >
        <span
          className={cn(
            "pointer-events-none block h-5 w-5 rounded-full bg-background shadow-lg ring-0 transition-transform",
            checked ? "translate-x-5" : "translate-x-0",
          )}
        />
      </button>
    </div>
  );
}
