"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { investmentSchema, type InvestmentInput } from "@/lib/validations";
import { useCreateInvestment } from "@/hooks/use-investments";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface InvestFormProps {
  projectId: string;
  minInvestment: number;
  tokenPrice: number;
  onSuccess?: () => void;
}

const PAYMENT_METHODS = [
  { value: "BANK_TRANSFER", label: "Transferencia bancaria" },
  { value: "CREDIT_CARD", label: "Tarjeta" },
  { value: "MERCADOPAGO", label: "MercadoPago" },
  { value: "STABLECOIN", label: "Stablecoin" },
] as const;

export function InvestForm({
  projectId,
  minInvestment,
  tokenPrice,
  onSuccess,
}: InvestFormProps) {
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<InvestmentInput>({
    resolver: zodResolver(investmentSchema),
    defaultValues: {
      amount: minInvestment,
      paymentMethod: "BANK_TRANSFER",
      acceptedTerms: false,
      riskAcknowledged: false,
    },
  });

  const createInvestment = useCreateInvestment();

  const watchedAmount = watch("amount");
  const calculatedTokens =
    watchedAmount && tokenPrice > 0
      ? (watchedAmount / tokenPrice).toFixed(4)
      : "0";

  async function onSubmit(data: InvestmentInput) {
    setSubmitError(null);

    try {
      await createInvestment.mutateAsync({
        projectId,
        amount: data.amount,
        paymentMethod: data.paymentMethod,
      });
      onSuccess?.();
    } catch (error) {
      if (error instanceof Error) {
        setSubmitError(error.message);
      } else {
        setSubmitError("Ocurrio un error al procesar la inversion.");
      }
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Invertir en este proyecto</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Amount Field */}
          <div className="space-y-2">
            <label
              htmlFor="invest-amount"
              className="text-sm font-medium leading-none"
            >
              Monto a invertir (USD)
            </label>
            <Input
              id="invest-amount"
              type="number"
              step="0.01"
              min={minInvestment}
              placeholder={`Minimo ${formatCurrency(minInvestment)}`}
              {...register("amount", { valueAsNumber: true })}
            />
            {errors.amount && (
              <p className="text-sm text-destructive">
                {errors.amount.message}
              </p>
            )}
            <p className="text-xs text-muted-foreground">
              Inversion minima: {formatCurrency(minInvestment)}
            </p>
          </div>

          {/* Calculated Tokens */}
          <div className="rounded-md border bg-muted/50 p-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Tokens a recibir</span>
              <span className="font-semibold">{calculatedTokens} tokens</span>
            </div>
            <div className="mt-1 flex items-center justify-between text-xs text-muted-foreground">
              <span>Precio por token</span>
              <span>{formatCurrency(tokenPrice)}</span>
            </div>
          </div>

          {/* Payment Method */}
          <div className="space-y-2">
            <label
              htmlFor="invest-payment"
              className="text-sm font-medium leading-none"
            >
              Metodo de pago
            </label>
            <select
              id="invest-payment"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              {...register("paymentMethod")}
            >
              {PAYMENT_METHODS.map((method) => (
                <option key={method.value} value={method.value}>
                  {method.label}
                </option>
              ))}
            </select>
            {errors.paymentMethod && (
              <p className="text-sm text-destructive">
                {errors.paymentMethod.message}
              </p>
            )}
          </div>

          {/* Terms Checkbox */}
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <input
                id="invest-terms"
                type="checkbox"
                className="mt-1 h-4 w-4 shrink-0 rounded border border-input accent-primary"
                {...register("acceptedTerms")}
              />
              <label htmlFor="invest-terms" className="text-sm leading-snug">
                Acepto los{" "}
                <a
                  href="/terms"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  terminos y condiciones
                </a>{" "}
                de inversion de la plataforma.
              </label>
            </div>
            {errors.acceptedTerms && (
              <p className="text-sm text-destructive">
                {errors.acceptedTerms.message}
              </p>
            )}

            {/* Risk Acknowledgment Checkbox */}
            <div className="flex items-start gap-3">
              <input
                id="invest-risk"
                type="checkbox"
                className="mt-1 h-4 w-4 shrink-0 rounded border border-input accent-primary"
                {...register("riskAcknowledged")}
              />
              <label htmlFor="invest-risk" className="text-sm leading-snug">
                Entiendo que esta inversion conlleva riesgos y que podria
                perder parte o la totalidad del capital invertido.
              </label>
            </div>
            {errors.riskAcknowledged && (
              <p className="text-sm text-destructive">
                {errors.riskAcknowledged.message}
              </p>
            )}
          </div>

          {/* Submit Error */}
          {submitError && (
            <div className="rounded-md border border-destructive/50 bg-destructive/10 px-4 py-3 text-sm text-destructive">
              {submitError}
            </div>
          )}

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full"
            disabled={isSubmitting || createInvestment.isPending}
          >
            {isSubmitting || createInvestment.isPending
              ? "Procesando..."
              : `Invertir ${watchedAmount ? formatCurrency(watchedAmount) : ""}`}
          </Button>

          <p className="text-center text-xs text-muted-foreground">
            Al confirmar, aceptas que el monto sera procesado segun el metodo
            de pago seleccionado.
          </p>
        </form>
      </CardContent>
    </Card>
  );
}
