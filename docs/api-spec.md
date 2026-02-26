# Especificacion API REST - Plataforma RWA Tokenization

Base URL: `https://api.rwa-platform.com/v1`

Autenticacion: Bearer Token (JWT via Clerk)

---

## Modulos

### 1. Autenticacion (`/auth`)

| Metodo | Endpoint | Descripcion | Auth |
|--------|----------|-------------|------|
| POST | `/auth/register` | Registro de nuevo usuario | No |
| POST | `/auth/login` | Login con email/password | No |
| POST | `/auth/refresh` | Refresh token | Token |
| POST | `/auth/logout` | Cerrar sesion | Token |
| POST | `/auth/forgot-password` | Solicitar reset de password | No |
| POST | `/auth/reset-password` | Resetear password | No |
| POST | `/auth/verify-email` | Verificar email | No |
| POST | `/auth/2fa/enable` | Habilitar 2FA | Token |
| POST | `/auth/2fa/verify` | Verificar codigo 2FA | Token |

---

### 2. Usuarios (`/users`)

| Metodo | Endpoint | Descripcion | Auth | Roles |
|--------|----------|-------------|------|-------|
| GET | `/users/me` | Perfil del usuario actual | Token | Todos |
| PUT | `/users/me` | Actualizar perfil | Token | Todos |
| GET | `/users/me/wallet` | Info del wallet | Token | Todos |
| POST | `/users/me/wallet/connect` | Conectar wallet externo | Token | Todos |
| GET | `/users/:id` | Perfil de usuario (admin) | Token | Admin |
| GET | `/users` | Listar usuarios (admin) | Token | Admin |
| PUT | `/users/:id/role` | Cambiar rol de usuario | Token | Admin |
| PUT | `/users/:id/status` | Activar/desactivar usuario | Token | Admin |

---

### 3. KYC/Compliance (`/kyc`)

| Metodo | Endpoint | Descripcion | Auth | Roles |
|--------|----------|-------------|------|-------|
| GET | `/kyc/status` | Estado de verificacion KYC | Token | Todos |
| POST | `/kyc/start` | Iniciar proceso KYC | Token | Todos |
| POST | `/kyc/documents` | Subir documentos KYC | Token | Todos |
| GET | `/kyc/token` | Obtener SDK token (Sumsub) | Token | Todos |
| POST | `/kyc/webhook` | Webhook de proveedor KYC | API Key | Sistema |
| GET | `/kyc/verifications` | Listar verificaciones (admin) | Token | Compliance |
| PUT | `/kyc/verifications/:id` | Aprobar/rechazar manual | Token | Compliance |
| GET | `/kyc/verifications/:id/documents` | Ver documentos KYC | Token | Compliance |

---

### 4. Proyectos (`/projects`)

| Metodo | Endpoint | Descripcion | Auth | Roles |
|--------|----------|-------------|------|-------|
| GET | `/projects` | Listar proyectos (marketplace) | Opcional | Todos |
| GET | `/projects/:slug` | Detalle de proyecto | Opcional | Todos |
| POST | `/projects` | Crear proyecto | Token | Owner |
| PUT | `/projects/:id` | Actualizar proyecto | Token | Owner |
| DELETE | `/projects/:id` | Eliminar borrador | Token | Owner |
| POST | `/projects/:id/submit` | Enviar a revision | Token | Owner |
| POST | `/projects/:id/documents` | Subir documentos | Token | Owner |
| GET | `/projects/:id/documents` | Listar documentos | Token | Investor+ |
| DELETE | `/projects/:id/documents/:docId` | Eliminar documento | Token | Owner |
| GET | `/projects/:id/investors` | Listar inversores | Token | Owner/Admin |
| GET | `/projects/:id/stats` | Estadisticas del proyecto | Token | Owner/Admin |
| POST | `/projects/:id/updates` | Publicar actualizacion | Token | Owner/Admin |
| GET | `/projects/:id/updates` | Ver actualizaciones | Token | Investor+ |

**Filtros para GET `/projects`:**
```
?status=ACTIVE
&assetType=REAL_ESTATE
&jurisdiction=AR
&minInvestment=100
&maxInvestment=10000
&sortBy=createdAt|raisedAmount|expectedYield
&order=asc|desc
&page=1
&limit=20
&search=torre+palermo
```

---

### 5. Admin - Gestion de Proyectos (`/admin/projects`)

| Metodo | Endpoint | Descripcion | Auth | Roles |
|--------|----------|-------------|------|-------|
| GET | `/admin/projects` | Listar todos los proyectos | Token | Admin |
| GET | `/admin/projects/pending` | Proyectos pendientes de revision | Token | Admin |
| POST | `/admin/projects/:id/approve` | Aprobar proyecto | Token | Admin |
| POST | `/admin/projects/:id/reject` | Rechazar proyecto | Token | Admin |
| POST | `/admin/projects/:id/deploy-token` | Desplegar token en blockchain | Token | Admin |
| PUT | `/admin/projects/:id/status` | Cambiar estado | Token | Admin |

---

### 6. Inversiones (`/investments`)

| Metodo | Endpoint | Descripcion | Auth | Roles |
|--------|----------|-------------|------|-------|
| POST | `/investments` | Crear inversion | Token | Investor |
| GET | `/investments` | Mis inversiones | Token | Investor |
| GET | `/investments/:id` | Detalle de inversion | Token | Investor |
| POST | `/investments/:id/pay` | Procesar pago | Token | Investor |
| POST | `/investments/:id/cancel` | Cancelar inversion pendiente | Token | Investor |
| GET | `/investments/portfolio` | Resumen de portfolio | Token | Investor |
| GET | `/investments/portfolio/performance` | Rendimiento historico | Token | Investor |

**Request body POST `/investments`:**
```json
{
  "projectId": "clx123...",
  "amount": 1000.00,
  "paymentMethod": "MERCADOPAGO",
  "acceptedTerms": true,
  "riskAcknowledged": true
}
```

---

### 7. Dividendos (`/dividends`)

| Metodo | Endpoint | Descripcion | Auth | Roles |
|--------|----------|-------------|------|-------|
| GET | `/dividends` | Mis dividendos disponibles | Token | Investor |
| GET | `/dividends/history` | Historial de dividendos | Token | Investor |
| POST | `/dividends/:roundId/claim` | Reclamar dividendo | Token | Investor |
| POST | `/dividends/batch-claim` | Reclamar multiples | Token | Investor |
| POST | `/dividends/rounds` | Crear ronda de distribucion | Token | Admin |
| GET | `/dividends/rounds/:id` | Detalle de ronda | Token | Admin |
| GET | `/dividends/rounds/:id/claims` | Claims de una ronda | Token | Admin |

**Request body POST `/dividends/rounds`:**
```json
{
  "projectId": "clx123...",
  "totalAmount": 50000.00,
  "paymentToken": "USDC",
  "distributionType": "PERIODIC",
  "description": "Alquiler Enero 2025",
  "expiresAt": "2025-04-01T00:00:00Z"
}
```

---

### 8. Mercado Secundario (`/market`)

| Metodo | Endpoint | Descripcion | Auth | Roles |
|--------|----------|-------------|------|-------|
| GET | `/market/orders` | Listar ordenes activas | Token | Investor |
| GET | `/market/orders/:projectId` | Ordenes para un proyecto | Token | Investor |
| POST | `/market/orders` | Crear orden (buy/sell) | Token | Investor |
| DELETE | `/market/orders/:id` | Cancelar orden | Token | Investor |
| POST | `/market/orders/:id/fill` | Llenar una orden | Token | Investor |
| GET | `/market/my-orders` | Mis ordenes | Token | Investor |
| GET | `/market/trades` | Historial de trades | Token | Investor |
| GET | `/market/prices/:projectId` | Precio actual y historico | Opcional | Todos |

**Request body POST `/market/orders`:**
```json
{
  "projectId": "clx123...",
  "orderType": "SELL",
  "tokenAmount": 100,
  "pricePerToken": 12.50,
  "expiresAt": "2025-02-28T00:00:00Z"
}
```

---

### 9. Pagos (`/payments`)

| Metodo | Endpoint | Descripcion | Auth | Roles |
|--------|----------|-------------|------|-------|
| POST | `/payments/mercadopago/preference` | Crear preferencia MP | Token | Investor |
| POST | `/payments/stripe/intent` | Crear payment intent | Token | Investor |
| POST | `/payments/mercadopago/webhook` | Webhook MercadoPago | API Key | Sistema |
| POST | `/payments/stripe/webhook` | Webhook Stripe | API Key | Sistema |
| GET | `/payments/:id` | Estado del pago | Token | Investor |

---

### 10. Notificaciones (`/notifications`)

| Metodo | Endpoint | Descripcion | Auth | Roles |
|--------|----------|-------------|------|-------|
| GET | `/notifications` | Listar notificaciones | Token | Todos |
| PUT | `/notifications/:id/read` | Marcar como leida | Token | Todos |
| PUT | `/notifications/read-all` | Marcar todas como leidas | Token | Todos |
| GET | `/notifications/unread-count` | Contador de no leidas | Token | Todos |

---

### 11. Reportes (`/reports`)

| Metodo | Endpoint | Descripcion | Auth | Roles |
|--------|----------|-------------|------|-------|
| GET | `/reports/projects/:id/financial` | Reportes financieros | Token | Owner/Admin |
| POST | `/reports/projects/:id/financial` | Crear reporte | Token | Admin |
| GET | `/reports/platform/dashboard` | Dashboard plataforma | Token | Admin |
| GET | `/reports/platform/revenue` | Revenue de plataforma | Token | Admin |
| GET | `/reports/compliance/transactions` | Reporte de transacciones | Token | Compliance |
| GET | `/reports/tax/:year` | Reporte impositivo usuario | Token | Investor |

---

### 12. Documentos Legales (`/legal`)

| Metodo | Endpoint | Descripcion | Auth | Roles |
|--------|----------|-------------|------|-------|
| GET | `/legal/terms` | Terminos y condiciones | No | Todos |
| GET | `/legal/privacy` | Politica de privacidad | No | Todos |
| GET | `/legal/risks` | Aviso de riesgos | No | Todos |
| GET | `/legal/projects/:id/whitepaper` | Whitepaper del proyecto | Opcional | Todos |
| GET | `/legal/projects/:id/trust-deed` | Escritura del fideicomiso | Token | Investor |

---

## Codigos de Error Estandar

| Codigo | Significado |
|--------|-------------|
| 400 | Bad Request - Datos invalidos |
| 401 | Unauthorized - Token invalido o expirado |
| 403 | Forbidden - Sin permisos suficientes |
| 404 | Not Found - Recurso no encontrado |
| 409 | Conflict - Operacion duplicada |
| 422 | Unprocessable Entity - Error de validacion |
| 429 | Too Many Requests - Rate limit excedido |
| 500 | Internal Server Error |

**Formato de error:**
```json
{
  "error": {
    "code": "INVESTMENT_LIMIT_EXCEEDED",
    "message": "El monto supera el limite permitido para su nivel de KYC",
    "details": {
      "currentLimit": 10000,
      "requestedAmount": 15000,
      "kycLevel": "BASIC"
    }
  }
}
```

## Paginacion

Todas las listas usan paginacion basada en cursor o offset:

```json
{
  "data": [...],
  "pagination": {
    "total": 150,
    "page": 1,
    "limit": 20,
    "totalPages": 8,
    "hasNext": true,
    "hasPrev": false
  }
}
```

## Rate Limiting

| Tipo | Limite |
|------|--------|
| Autenticados | 100 req/min |
| No autenticados | 20 req/min |
| Webhooks | 500 req/min |
| Admin | 200 req/min |

## WebSocket Events

Endpoint: `wss://api.rwa-platform.com/ws`

| Evento | Descripcion |
|--------|-------------|
| `investment.confirmed` | Inversion confirmada |
| `dividend.available` | Nuevo dividendo disponible |
| `order.filled` | Orden del mercado llenada |
| `project.update` | Actualizacion de proyecto |
| `price.update` | Cambio de precio en mercado secundario |
| `kyc.status` | Cambio de estado KYC |
