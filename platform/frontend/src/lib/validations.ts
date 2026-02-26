import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Email invalido"),
  password: z.string().min(8, "Minimo 8 caracteres"),
});

export const registerSchema = z.object({
  firstName: z.string().min(2, "Minimo 2 caracteres"),
  lastName: z.string().min(2, "Minimo 2 caracteres"),
  email: z.string().email("Email invalido"),
  password: z.string().min(8, "Minimo 8 caracteres"),
  confirmPassword: z.string(),
  acceptTerms: z.boolean().refine((v) => v, "Debes aceptar los terminos"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Las contrasenas no coinciden",
  path: ["confirmPassword"],
});

export const investmentSchema = z.object({
  amount: z.number().positive("El monto debe ser positivo"),
  paymentMethod: z.enum(["BANK_TRANSFER", "CREDIT_CARD", "MERCADOPAGO", "STABLECOIN"]),
  acceptedTerms: z.boolean().refine((v) => v, "Debes aceptar los terminos"),
  riskAcknowledged: z.boolean().refine((v) => v, "Debes aceptar el aviso de riesgos"),
});

export const projectSchema = z.object({
  name: z.string().min(3, "Minimo 3 caracteres"),
  description: z.string().min(50, "Minimo 50 caracteres"),
  shortDescription: z.string().max(200, "Maximo 200 caracteres").optional(),
  assetType: z.string(),
  economicRightType: z.string(),
  jurisdiction: z.string().min(2),
  targetAmount: z.number().positive(),
  minimumInvestment: z.number().positive(),
  expectedYield: z.number().min(0).max(100).optional(),
  distributionFreq: z.string().optional(),
  projectDuration: z.number().positive().optional(),
});

export const sellOrderSchema = z.object({
  tokenAmount: z.number().positive("Debe ser mayor a 0"),
  pricePerToken: z.number().positive("Debe ser mayor a 0"),
  expiresAt: z.string().optional(),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type InvestmentInput = z.infer<typeof investmentSchema>;
export type ProjectInput = z.infer<typeof projectSchema>;
export type SellOrderInput = z.infer<typeof sellOrderSchema>;
