"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { formatCurrency, cn } from "@/lib/utils";
import type { MarketOrder, OrderType } from "@/types";

// TODO: Replace mock buy orders with real data from useMarketOrders hook
const mockBuyOrders: MarketOrder[] = [
  {
    id: "buy-1",
    projectId: "proj-torre-libertad",
    orderType: "BUY",
    tokenAmount: 500,
    filledAmount: 0,
    pricePerToken: 102.5,
    status: "ACTIVE",
    createdAt: "2026-02-25T10:00:00Z",
  },
  {
    id: "buy-2",
    projectId: "proj-torre-libertad",
    orderType: "BUY",
    tokenAmount: 250,
    filledAmount: 100,
    pricePerToken: 101.75,
    status: "PARTIALLY_FILLED",
    createdAt: "2026-02-24T15:30:00Z",
  },
  {
    id: "buy-3",
    projectId: "proj-torre-libertad",
    orderType: "BUY",
    tokenAmount: 1000,
    filledAmount: 0,
    pricePerToken: 101.0,
    status: "ACTIVE",
    createdAt: "2026-02-24T09:15:00Z",
  },
  {
    id: "buy-4",
    projectId: "proj-torre-libertad",
    orderType: "BUY",
    tokenAmount: 150,
    filledAmount: 0,
    pricePerToken: 100.5,
    status: "ACTIVE",
    createdAt: "2026-02-23T18:45:00Z",
  },
  {
    id: "buy-5",
    projectId: "proj-torre-libertad",
    orderType: "BUY",
    tokenAmount: 300,
    filledAmount: 0,
    pricePerToken: 99.75,
    status: "ACTIVE",
    createdAt: "2026-02-23T12:00:00Z",
  },
  {
    id: "buy-6",
    projectId: "proj-torre-libertad",
    orderType: "BUY",
    tokenAmount: 800,
    filledAmount: 0,
    pricePerToken: 99.0,
    status: "ACTIVE",
    createdAt: "2026-02-22T16:20:00Z",
  },
];

// TODO: Replace mock sell orders with real data from useMarketOrders hook
const mockSellOrders: MarketOrder[] = [
  {
    id: "sell-1",
    projectId: "proj-torre-libertad",
    orderType: "SELL",
    tokenAmount: 200,
    filledAmount: 0,
    pricePerToken: 103.0,
    status: "ACTIVE",
    createdAt: "2026-02-25T09:30:00Z",
  },
  {
    id: "sell-2",
    projectId: "proj-torre-libertad",
    orderType: "SELL",
    tokenAmount: 400,
    filledAmount: 150,
    pricePerToken: 103.5,
    status: "PARTIALLY_FILLED",
    createdAt: "2026-02-24T14:00:00Z",
  },
  {
    id: "sell-3",
    projectId: "proj-torre-libertad",
    orderType: "SELL",
    tokenAmount: 750,
    filledAmount: 0,
    pricePerToken: 104.25,
    status: "ACTIVE",
    createdAt: "2026-02-24T11:45:00Z",
  },
  {
    id: "sell-4",
    projectId: "proj-torre-libertad",
    orderType: "SELL",
    tokenAmount: 100,
    filledAmount: 0,
    pricePerToken: 105.0,
    status: "ACTIVE",
    createdAt: "2026-02-23T20:10:00Z",
  },
  {
    id: "sell-5",
    projectId: "proj-torre-libertad",
    orderType: "SELL",
    tokenAmount: 600,
    filledAmount: 0,
    pricePerToken: 105.5,
    status: "ACTIVE",
    createdAt: "2026-02-23T08:00:00Z",
  },
  {
    id: "sell-6",
    projectId: "proj-torre-libertad",
    orderType: "SELL",
    tokenAmount: 350,
    filledAmount: 0,
    pricePerToken: 106.0,
    status: "ACTIVE",
    createdAt: "2026-02-22T14:30:00Z",
  },
];

// TODO: Replace mock user orders with real data from useUserOrders hook
const mockUserOrders: MarketOrder[] = [
  {
    id: "user-1",
    projectId: "proj-torre-libertad",
    orderType: "BUY",
    tokenAmount: 500,
    filledAmount: 0,
    pricePerToken: 102.5,
    status: "ACTIVE",
    createdAt: "2026-02-25T10:00:00Z",
    expiresAt: "2026-03-04T10:00:00Z",
  },
  {
    id: "user-2",
    projectId: "proj-vinaedo-mendoza",
    orderType: "SELL",
    tokenAmount: 200,
    filledAmount: 75,
    pricePerToken: 55.0,
    status: "PARTIALLY_FILLED",
    createdAt: "2026-02-24T15:30:00Z",
    expiresAt: "2026-03-03T15:30:00Z",
  },
  {
    id: "user-3",
    projectId: "proj-torre-libertad",
    orderType: "BUY",
    tokenAmount: 300,
    filledAmount: 300,
    pricePerToken: 100.0,
    status: "FILLED",
    createdAt: "2026-02-20T09:15:00Z",
  },
  {
    id: "user-4",
    projectId: "proj-parque-solar",
    orderType: "SELL",
    tokenAmount: 150,
    filledAmount: 0,
    pricePerToken: 78.25,
    status: "CANCELLED",
    createdAt: "2026-02-18T18:45:00Z",
  },
];

// TODO: Replace with real project names from API
const projectNames: Record<string, string> = {
  "proj-torre-libertad": "Torre Libertad",
  "proj-vinaedo-mendoza": "Vinedo Mendoza",
  "proj-parque-solar": "Parque Solar Patagonia",
};

function getStatusBadgeVariant(status: MarketOrder["status"]) {
  switch (status) {
    case "ACTIVE":
      return "success" as const;
    case "PARTIALLY_FILLED":
      return "warning" as const;
    case "FILLED":
      return "default" as const;
    case "CANCELLED":
      return "destructive" as const;
    case "EXPIRED":
      return "secondary" as const;
    default:
      return "outline" as const;
  }
}

function getStatusLabel(status: MarketOrder["status"]): string {
  switch (status) {
    case "ACTIVE":
      return "Activa";
    case "PARTIALLY_FILLED":
      return "Parcial";
    case "FILLED":
      return "Completada";
    case "CANCELLED":
      return "Cancelada";
    case "EXPIRED":
      return "Expirada";
    default:
      return status;
  }
}

function formatDate(dateString: string): string {
  return new Intl.DateTimeFormat("es-AR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(dateString));
}

function getRemainingTokens(order: MarketOrder): number {
  return order.tokenAmount - order.filledAmount;
}

export default function TradingPage() {
  const [orderType, setOrderType] = useState<OrderType>("BUY");
  const [tokenAmount, setTokenAmount] = useState<string>("");
  const [pricePerToken, setPricePerToken] = useState<string>("");

  const totalCost = useMemo(() => {
    const amount = parseFloat(tokenAmount);
    const price = parseFloat(pricePerToken);
    if (isNaN(amount) || isNaN(price) || amount <= 0 || price <= 0) {
      return 0;
    }
    return amount * price;
  }, [tokenAmount, pricePerToken]);

  const isFormValid = useMemo(() => {
    const amount = parseFloat(tokenAmount);
    const price = parseFloat(pricePerToken);
    return !isNaN(amount) && !isNaN(price) && amount > 0 && price > 0;
  }, [tokenAmount, pricePerToken]);

  // TODO: Replace with real order submission via useCreateOrder mutation
  const handleSubmitOrder = () => {
    const amount = parseFloat(tokenAmount);
    const price = parseFloat(pricePerToken);
    if (!isFormValid) return;

    console.log("Submitting order:", {
      orderType,
      tokenAmount: amount,
      pricePerToken: price,
      total: amount * price,
    });

    setTokenAmount("");
    setPricePerToken("");
  };

  // TODO: Replace with real order cancellation via useCancelOrder mutation
  const handleCancelOrder = (orderId: string) => {
    console.log("Cancelling order:", orderId);
  };

  // Sort buy orders by price descending (best bids first)
  const sortedBuyOrders = useMemo(
    () => [...mockBuyOrders].sort((a, b) => b.pricePerToken - a.pricePerToken),
    [],
  );

  // Sort sell orders by price ascending (best asks first)
  const sortedSellOrders = useMemo(
    () => [...mockSellOrders].sort((a, b) => a.pricePerToken - b.pricePerToken),
    [],
  );

  return (
    <div className="min-h-screen">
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
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold">Mercado Secundario</h2>
          <p className="mt-2 text-muted-foreground">
            Compra y vende tokens de proyectos en el mercado secundario. Coloca
            ordenes de compra o venta y opera directamente con otros inversores.
          </p>
        </div>

        {/* Order Book + Create Order: Two-column layout on desktop */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Order Book - takes 2 columns */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-lg">Libro de Ordenes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-2">
                {/* Buy Orders (Bids) */}
                <div>
                  <h4 className="mb-3 text-sm font-semibold text-green-600">
                    Ordenes de Compra
                  </h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b text-left text-muted-foreground">
                          <th className="pb-2 font-medium">Precio</th>
                          <th className="pb-2 text-right font-medium">
                            Cantidad
                          </th>
                          <th className="pb-2 text-right font-medium">Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        {sortedBuyOrders.map((order) => {
                          const remaining = getRemainingTokens(order);
                          return (
                            <tr
                              key={order.id}
                              className="border-b border-border/50 last:border-0"
                            >
                              <td className="py-2 font-mono text-green-600">
                                {formatCurrency(order.pricePerToken)}
                              </td>
                              <td className="py-2 text-right font-mono">
                                {remaining.toLocaleString("es-AR")}
                              </td>
                              <td className="py-2 text-right font-mono text-muted-foreground">
                                {formatCurrency(remaining * order.pricePerToken)}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Sell Orders (Asks) */}
                <div>
                  <h4 className="mb-3 text-sm font-semibold text-red-600">
                    Ordenes de Venta
                  </h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b text-left text-muted-foreground">
                          <th className="pb-2 font-medium">Precio</th>
                          <th className="pb-2 text-right font-medium">
                            Cantidad
                          </th>
                          <th className="pb-2 text-right font-medium">Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        {sortedSellOrders.map((order) => {
                          const remaining = getRemainingTokens(order);
                          return (
                            <tr
                              key={order.id}
                              className="border-b border-border/50 last:border-0"
                            >
                              <td className="py-2 font-mono text-red-600">
                                {formatCurrency(order.pricePerToken)}
                              </td>
                              <td className="py-2 text-right font-mono">
                                {remaining.toLocaleString("es-AR")}
                              </td>
                              <td className="py-2 text-right font-mono text-muted-foreground">
                                {formatCurrency(remaining * order.pricePerToken)}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Spread indicator */}
              <div className="mt-4 rounded-md bg-muted/50 px-4 py-2 text-center text-sm">
                <span className="text-muted-foreground">Spread: </span>
                <span className="font-semibold">
                  {formatCurrency(
                    sortedSellOrders[0].pricePerToken -
                      sortedBuyOrders[0].pricePerToken,
                  )}
                </span>
                <span className="ml-2 text-muted-foreground">
                  (
                  {(
                    ((sortedSellOrders[0].pricePerToken -
                      sortedBuyOrders[0].pricePerToken) /
                      sortedBuyOrders[0].pricePerToken) *
                    100
                  ).toFixed(2)}
                  %)
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Create Order Form - takes 1 column */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Crear Orden</CardTitle>
            </CardHeader>
            <CardContent>
              {/* Order Type Tabs */}
              <div className="mb-6 flex rounded-lg border">
                <button
                  type="button"
                  onClick={() => setOrderType("BUY")}
                  className={cn(
                    "flex-1 rounded-l-lg px-4 py-2.5 text-sm font-medium transition-colors",
                    orderType === "BUY"
                      ? "bg-green-600 text-white"
                      : "bg-background text-muted-foreground hover:bg-muted",
                  )}
                >
                  Comprar
                </button>
                <button
                  type="button"
                  onClick={() => setOrderType("SELL")}
                  className={cn(
                    "flex-1 rounded-r-lg px-4 py-2.5 text-sm font-medium transition-colors",
                    orderType === "SELL"
                      ? "bg-red-600 text-white"
                      : "bg-background text-muted-foreground hover:bg-muted",
                  )}
                >
                  Vender
                </button>
              </div>

              <div className="space-y-4">
                {/* Token Amount */}
                <div>
                  <label
                    htmlFor="tokenAmount"
                    className="mb-1.5 block text-sm font-medium"
                  >
                    Cantidad de Tokens
                  </label>
                  <Input
                    id="tokenAmount"
                    type="number"
                    min="1"
                    step="1"
                    placeholder="Ej: 100"
                    value={tokenAmount}
                    onChange={(e) => setTokenAmount(e.target.value)}
                  />
                </div>

                {/* Price per Token */}
                <div>
                  <label
                    htmlFor="pricePerToken"
                    className="mb-1.5 block text-sm font-medium"
                  >
                    Precio por Token (USD)
                  </label>
                  <Input
                    id="pricePerToken"
                    type="number"
                    min="0.01"
                    step="0.01"
                    placeholder="Ej: 102.50"
                    value={pricePerToken}
                    onChange={(e) => setPricePerToken(e.target.value)}
                  />
                </div>

                {/* Total Calculated */}
                <div className="rounded-lg bg-muted/50 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      Total Estimado
                    </span>
                    <span className="text-lg font-bold">
                      {formatCurrency(totalCost)}
                    </span>
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  onClick={handleSubmitOrder}
                  disabled={!isFormValid}
                  className={cn(
                    "w-full",
                    orderType === "BUY"
                      ? "bg-green-600 hover:bg-green-700"
                      : "bg-red-600 hover:bg-red-700",
                  )}
                >
                  {orderType === "BUY"
                    ? "Colocar Orden de Compra"
                    : "Colocar Orden de Venta"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* User's Active Orders */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="text-lg">Mis Ordenes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left text-muted-foreground">
                    <th className="pb-3 pr-4 font-medium">Fecha</th>
                    <th className="pb-3 pr-4 font-medium">Proyecto</th>
                    <th className="pb-3 pr-4 font-medium">Tipo</th>
                    <th className="pb-3 pr-4 text-right font-medium">
                      Precio
                    </th>
                    <th className="pb-3 pr-4 text-right font-medium">
                      Cantidad
                    </th>
                    <th className="pb-3 pr-4 text-right font-medium">
                      Completado
                    </th>
                    <th className="pb-3 pr-4 text-right font-medium">Total</th>
                    <th className="pb-3 pr-4 font-medium">Estado</th>
                    <th className="pb-3 font-medium">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {mockUserOrders.map((order) => (
                    <tr
                      key={order.id}
                      className="border-b border-border/50 last:border-0"
                    >
                      <td className="py-3 pr-4 whitespace-nowrap">
                        {formatDate(order.createdAt)}
                      </td>
                      <td className="py-3 pr-4 font-medium">
                        {projectNames[order.projectId] ?? order.projectId}
                      </td>
                      <td className="py-3 pr-4">
                        <Badge
                          variant={
                            order.orderType === "BUY" ? "success" : "destructive"
                          }
                        >
                          {order.orderType === "BUY" ? "Compra" : "Venta"}
                        </Badge>
                      </td>
                      <td className="py-3 pr-4 text-right font-mono">
                        {formatCurrency(order.pricePerToken)}
                      </td>
                      <td className="py-3 pr-4 text-right font-mono">
                        {order.tokenAmount.toLocaleString("es-AR")}
                      </td>
                      <td className="py-3 pr-4 text-right font-mono">
                        {order.filledAmount.toLocaleString("es-AR")} /{" "}
                        {order.tokenAmount.toLocaleString("es-AR")}
                      </td>
                      <td className="py-3 pr-4 text-right font-mono">
                        {formatCurrency(
                          order.tokenAmount * order.pricePerToken,
                        )}
                      </td>
                      <td className="py-3 pr-4">
                        <Badge variant={getStatusBadgeVariant(order.status)}>
                          {getStatusLabel(order.status)}
                        </Badge>
                      </td>
                      <td className="py-3">
                        {(order.status === "ACTIVE" ||
                          order.status === "PARTIALLY_FILLED") && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-destructive hover:text-destructive"
                            onClick={() => handleCancelOrder(order.id)}
                          >
                            Cancelar
                          </Button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {mockUserOrders.length === 0 && (
              <div className="py-8 text-center text-muted-foreground">
                No tienes ordenes activas. Crea una orden para comenzar a operar
                en el mercado secundario.
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
