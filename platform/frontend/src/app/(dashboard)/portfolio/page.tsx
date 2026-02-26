"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatCurrency, formatPercentage } from "@/lib/utils";
import type { PortfolioSummary } from "@/types";

export default function PortfolioPage() {
  // TODO: Replace with real data from usePortfolio hook
  // const { data } = usePortfolio(token);
  // const portfolio = data?.data;
  const portfolio: PortfolioSummary = {
    totalInvested: 15000,
    totalCurrentValue: 17250,
    totalDividendsReceived: 1200,
    unrealizedGainLoss: 2250,
    holdings: [
      {
        projectId: "proj-1",
        projectName: "Torre Rivadavia - Buenos Aires",
        tokenSymbol: "TRBA",
        tokenAmount: 500,
        currentPrice: 12.5,
        investedAmount: 5000,
        currentValue: 6250,
        dividendsReceived: 450,
      },
      {
        projectId: "proj-2",
        projectName: "Complejo Solar Mendoza",
        tokenSymbol: "CSOL",
        tokenAmount: 300,
        currentPrice: 18.0,
        investedAmount: 4500,
        currentValue: 5400,
        dividendsReceived: 380,
      },
      {
        projectId: "proj-3",
        projectName: "Fondo Agroindustrial Pampa",
        tokenSymbol: "FAGP",
        tokenAmount: 200,
        currentPrice: 15.0,
        investedAmount: 3500,
        currentValue: 3000,
        dividendsReceived: 220,
      },
      {
        projectId: "proj-4",
        projectName: "Centro Logistico Cordoba",
        tokenSymbol: "CLCB",
        tokenAmount: 150,
        currentPrice: 17.33,
        investedAmount: 2000,
        currentValue: 2600,
        dividendsReceived: 150,
      },
    ],
  };

  const gainLoss = portfolio.totalCurrentValue - portfolio.totalInvested;
  const gainLossPercent = portfolio.totalInvested > 0
    ? ((gainLoss / portfolio.totalInvested) * 100).toFixed(1)
    : "0.0";
  const hasHoldings = portfolio.holdings.length > 0;

  return (
    <div className="min-h-screen">
      <header className="border-b">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <h1 className="text-xl font-bold">RWA Platform</h1>
          <nav className="flex items-center gap-4">
            <a href="/dashboard" className="text-sm text-muted-foreground hover:text-foreground">Dashboard</a>
            <a href="/marketplace" className="text-sm text-muted-foreground hover:text-foreground">Marketplace</a>
            <a href="/portfolio" className="text-sm font-medium text-foreground">Portfolio</a>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <h2 className="mb-6 text-3xl font-bold">Mi Portfolio</h2>

        {/* Summary Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Invertido</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{formatCurrency(portfolio.totalInvested)}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Valor Actual</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{formatCurrency(portfolio.totalCurrentValue)}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Ganancia / Perdida</CardTitle>
            </CardHeader>
            <CardContent>
              <p className={`text-2xl font-bold ${gainLoss >= 0 ? "text-green-600" : "text-red-600"}`}>
                {gainLoss >= 0 ? "+" : ""}{formatCurrency(gainLoss)}
              </p>
              <p className={`text-sm ${gainLoss >= 0 ? "text-green-600" : "text-red-600"}`}>
                {gainLoss >= 0 ? "+" : ""}{gainLossPercent}%
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Dividendos Recibidos</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{formatCurrency(portfolio.totalDividendsReceived)}</p>
            </CardContent>
          </Card>
        </div>

        {/* Holdings Table */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle>Mis Activos</CardTitle>
            </CardHeader>
            <CardContent>
              {hasHoldings ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b text-left text-muted-foreground">
                        <th className="pb-3 pr-4 font-medium">Proyecto</th>
                        <th className="pb-3 pr-4 font-medium">Token</th>
                        <th className="pb-3 pr-4 text-right font-medium">Cantidad</th>
                        <th className="pb-3 pr-4 text-right font-medium">Invertido</th>
                        <th className="pb-3 pr-4 text-right font-medium">Valor Actual</th>
                        <th className="pb-3 pr-4 text-right font-medium">Ganancia / Perdida</th>
                        <th className="pb-3 text-right font-medium">Dividendos</th>
                      </tr>
                    </thead>
                    <tbody>
                      {portfolio.holdings.map((holding) => {
                        const holdingGainLoss = holding.currentValue - holding.investedAmount;
                        const holdingGainLossPercent = holding.investedAmount > 0
                          ? ((holdingGainLoss / holding.investedAmount) * 100).toFixed(1)
                          : "0.0";

                        return (
                          <tr key={holding.projectId} className="border-b last:border-b-0">
                            <td className="py-4 pr-4 font-medium">{holding.projectName}</td>
                            <td className="py-4 pr-4">
                              <Badge variant="secondary">{holding.tokenSymbol}</Badge>
                            </td>
                            <td className="py-4 pr-4 text-right tabular-nums">
                              {holding.tokenAmount.toLocaleString("es-AR")}
                            </td>
                            <td className="py-4 pr-4 text-right tabular-nums">
                              {formatCurrency(holding.investedAmount)}
                            </td>
                            <td className="py-4 pr-4 text-right tabular-nums">
                              {formatCurrency(holding.currentValue)}
                            </td>
                            <td className="py-4 pr-4 text-right tabular-nums">
                              <span className={holdingGainLoss >= 0 ? "text-green-600" : "text-red-600"}>
                                {holdingGainLoss >= 0 ? "+" : ""}{formatCurrency(holdingGainLoss)}
                              </span>
                              <span className={`ml-1 text-xs ${holdingGainLoss >= 0 ? "text-green-600" : "text-red-600"}`}>
                                ({holdingGainLoss >= 0 ? "+" : ""}{holdingGainLossPercent}%)
                              </span>
                            </td>
                            <td className="py-4 text-right tabular-nums">
                              {formatCurrency(holding.dividendsReceived)}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <p className="mb-2 text-lg font-medium">No tenes activos en tu portfolio</p>
                  <p className="mb-6 text-sm text-muted-foreground">
                    Explora el marketplace para encontrar proyectos y comenzar a invertir.
                  </p>
                  <Button asChild>
                    <a href="/marketplace">Ir al Marketplace</a>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
