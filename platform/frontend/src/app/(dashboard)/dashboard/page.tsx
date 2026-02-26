"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";

export default function DashboardPage() {
  // TODO: Replace with real data from usePortfolio hook
  const stats = {
    totalInvested: 15000,
    totalCurrentValue: 17250,
    totalDividends: 1200,
    activeInvestments: 4,
  };

  const gainLoss = stats.totalCurrentValue - stats.totalInvested;
  const gainLossPercent = ((gainLoss / stats.totalInvested) * 100).toFixed(1);

  return (
    <div className="min-h-screen">
      <header className="border-b">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <h1 className="text-xl font-bold">RWA Platform</h1>
          <nav className="flex items-center gap-4">
            <a href="/marketplace" className="text-sm text-muted-foreground hover:text-foreground">Marketplace</a>
            <a href="/portfolio" className="text-sm text-muted-foreground hover:text-foreground">Portfolio</a>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <h2 className="mb-6 text-3xl font-bold">Dashboard</h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Invertido</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{formatCurrency(stats.totalInvested)}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Valor Actual</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{formatCurrency(stats.totalCurrentValue)}</p>
              <p className={`text-sm ${gainLoss >= 0 ? "text-green-600" : "text-red-600"}`}>
                {gainLoss >= 0 ? "+" : ""}{formatCurrency(gainLoss)} ({gainLossPercent}%)
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Dividendos Recibidos</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{formatCurrency(stats.totalDividends)}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Inversiones Activas</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{stats.activeInvestments}</p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Inversiones Recientes</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Conecta tu cuenta para ver tus inversiones.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Dividendos Pendientes</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">No hay dividendos pendientes de cobro.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
