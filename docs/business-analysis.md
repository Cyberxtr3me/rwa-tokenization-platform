# Analisis de Negocio Integral: Plataforma de Tokenizacion de Activos del Mundo Real (RWA)

**Documento:** BA-RWA-2026-001
**Version:** 1.0
**Fecha:** 25 de febrero de 2026
**Clasificacion:** Confidencial - Uso Interno
**Autor:** Equipo de Analisis de Negocio

---

## Tabla de Contenidos

1. [Resumen Ejecutivo](#1-resumen-ejecutivo)
2. [Analisis SWOT](#2-analisis-swot)
3. [Modelo de Ingresos](#3-modelo-de-ingresos)
4. [Analisis de Mercado Objetivo](#4-analisis-de-mercado-objetivo)
5. [Panorama Competitivo](#5-panorama-competitivo)
6. [Factores Clave de Exito](#6-factores-clave-de-exito)
7. [Evaluacion de Riesgos](#7-evaluacion-de-riesgos)
8. [Marco de Proyecciones Financieras](#8-marco-de-proyecciones-financieras)
9. [Estrategia de Go-to-Market](#9-estrategia-de-go-to-market)
10. [Evaluacion de Escalabilidad](#10-evaluacion-de-escalabilidad)
11. [Modelo de Unit Economics](#11-modelo-de-unit-economics)
12. [Conclusiones y Recomendaciones](#12-conclusiones-y-recomendaciones)
13. [Anexos](#13-anexos)

---

## 1. Resumen Ejecutivo

### 1.1 Descripcion del Negocio

La plataforma propuesta opera como un marketplace regulado de tokenizacion de activos del mundo real (Real World Assets - RWA), permitiendo a propietarios de activos (inmuebles, empresas, derechos formativos de futbolistas, deuda, entre otros) tokenizar derechos economicos sobre dichos activos y vender participaciones fraccionadas a inversores a traves de una infraestructura digital basada en blockchain.

### 1.2 Propuesta de Valor

**Para el propietario del activo (lado oferta):**
- Acceso a una base amplia de inversores minoristas y calificados
- Liquidez para activos tradicionalmente iliquidos
- Financiamiento alternativo sin recurrir a banca tradicional
- Estructura legal robusta que separa el patrimonio personal del activo tokenizado
- Proceso end-to-end gestionado por la plataforma (legal, tecnico, regulatorio, comercial)

**Para el inversor (lado demanda):**
- Inversion fraccionada desde montos minimos (USD 100 en adelante)
- Acceso a clases de activos previamente reservadas para grandes capitales
- Transparencia mediante smart contracts y registros en blockchain
- Distribucion automatica de utilidades (rentas, dividendos, retornos)
- Mercado secundario para liquidez

### 1.3 Contexto Regulatorio

Argentina se posiciona como pionera en America Latina con un marco regulatorio especifico para tokenizacion de activos reales. La Comision Nacional de Valores (CNV) publico en junio de 2025 la Resolucion General 1069/2025, estableciendo el regimen regulado para representar digitalmente valores negociables mediante blockchain. Posteriormente, las RG 1081/2025 y 1087/2025 ampliaron el universo de valores admitidos. El regimen opera bajo un Sandbox Regulatorio con vigencia hasta agosto de 2026, con posibilidad de extension.

### 1.4 Dimension del Mercado

El mercado global de RWA tokenizados alcanza los USD 24.000 millones en valor on-chain a mediados de 2025, con un crecimiento del 85% interanual. Las proyecciones indican un mercado de USD 2 a 4 billones (trillones anglosajones) para 2030, y hasta USD 30 billones en escenarios alcistas para 2034.

---

## 2. Analisis SWOT

### 2.1 Fortalezas (Strengths)

| ID | Fortaleza | Impacto | Evidencia |
|----|-----------|---------|-----------|
| S1 | **Marco regulatorio favorable en Argentina** | Alto | CNV RG 1069/2025, 1081/2025, 1087/2025 establecen regimen especifico. Argentina es primer pais de LATAM con regulacion dedicada. |
| S2 | **Modelo de negocio end-to-end** | Alto | La plataforma cubre todo el ciclo: validacion de negocio, analisis de activo, estructuracion legal, tokenizacion, marketplace y operacion. Esto genera barreras de entrada. |
| S3 | **Vehiculo legal probado (fideicomiso financiero)** | Alto | El fideicomiso financiero bajo regimen CNV permite separar patrimonio, proteger inversores y emitir certificados de participacion de forma regulada. |
| S4 | **Modelo marketplace tipo Amazon/MercadoLibre** | Medio-Alto | Interfaz familiar para el usuario latinoamericano. Reduce fricci0n de adopcion al replicar experiencias de usuario conocidas. |
| S5 | **Diversificacion de activos subyacentes** | Medio | No se limita a real estate: empresas, deuda, derechos formativos, commodities. Reduce riesgo de concentracion sectorial. |
| S6 | **Ticket minimo bajo (USD 100)** | Alto | Democratiza el acceso a inversiones anteriormente reservadas a grandes capitales. Amplifica el mercado direccionable. |
| S7 | **Distribucion automatica de utilidades via smart contracts** | Medio | Reduce costos operativos, elimina intermediarios en la distribucion y genera confianza via transparencia. |
| S8 | **Proceso de due diligence riguroso** | Alto | La validacion del modelo de negocio subyacente, verificacion de titularidad y analisis legal genera confianza institucional. |

### 2.2 Debilidades (Weaknesses)

| ID | Debilidad | Impacto | Mitigacion Propuesta |
|----|-----------|---------|----------------------|
| W1 | **Dependencia del Sandbox Regulatorio** | Alto | El regimen actual vence en agosto 2026. Incertidumbre sobre continuidad. Mitigar con lobby institucional y demostracion de resultados positivos. |
| W2 | **Complejidad operativa multi-jurisdiccional** | Alto | Cada pais de LATAM tiene regulaciones distintas. Mitigar con expansion gradual y alianzas con estudios juridicos locales. |
| W3 | **Necesidad de educacion del mercado** | Medio-Alto | El concepto de tokenizacion es nuevo para la mayoria de inversores minoristas. Requiere inversion significativa en educacion y marketing. |
| W4 | **Alto costo de estructuracion legal por proyecto** | Medio | Cada activo requiere fideicomiso/SPV individual, due diligence, white paper. Mitigar con plantillas estandarizadas y economias de escala. |
| W5 | **Riesgo de concentracion geografica** | Medio | Operar inicialmente solo en Argentina limita el mercado. Mitigar con plan de expansion regional definido. |
| W6 | **Dependencia de infraestructura blockchain** | Medio | Riesgos tecnologicos (congestion, costos de gas, vulnerabilidades de smart contracts). Mitigar con auditorias y seleccion de blockchain adecuada. |
| W7 | **Ausencia de mercado secundario maduro** | Alto | Sin liquidez secundaria, los tokens pierden atractivo. Mitigar con desarrollo de OTC desk y alianzas con exchanges. |
| W8 | **Capital intensivo en fase inicial** | Alto | Alta inversion en tecnologia, legal y compliance antes de generar ingresos. Mitigar con rondas de financiamiento y modelo de ingresos escalonado. |

### 2.3 Oportunidades (Opportunities)

| ID | Oportunidad | Probabilidad | Horizonte |
|----|-------------|-------------|-----------|
| O1 | **Mercado global de RWA proyectado en USD 2-4T para 2030** | Alta | Mediano plazo |
| O2 | **First-mover advantage regulado en LATAM** | Alta | Corto plazo |
| O3 | **Adopcion cripto lider en LATAM** | Alta | Corto plazo |
| O4 | **Dolarizacion informal via stablecoins en Argentina** | Alta | Inmediato |
| O5 | **Deficit habitacional en Argentina (3.5M viviendas)** | Alta | Mediano plazo |
| O6 | **Expansion a Colombia, Mexico, Brasil** | Media-Alta | Mediano plazo |
| O7 | **Tokenizacion de commodities (litio, soja, minerales)** | Media | Mediano plazo |
| O8 | **Alianzas con bancos y fintechs para distribucion** | Media | Corto-Mediano plazo |
| O9 | **Mercado secundario como generador de comisiones recurrentes** | Media | Mediano plazo |
| O10 | **Integracion con DeFi para colateralizacion de tokens** | Baja-Media | Largo plazo |

### 2.4 Amenazas (Threats)

| ID | Amenaza | Probabilidad | Severidad |
|----|---------|-------------|-----------|
| T1 | **Cambio regulatorio adverso post-Sandbox** | Media | Critica |
| T2 | **Entrada de competidores globales (Securitize, RealT)** | Alta | Alta |
| T3 | **Inestabilidad macroeconomica argentina** | Alta | Alta |
| T4 | **Fraude o default en activo subyacente tokenizado** | Media | Critica |
| T5 | **Hackeo o vulnerabilidad de smart contracts** | Baja-Media | Critica |
| T6 | **Restricciones cambiarias y de movimiento de capitales** | Alta | Alta |
| T7 | **Falta de adopcion por inversores minoristas** | Media | Alta |
| T8 | **Riesgo reputacional por proyecto fallido** | Media | Alta |
| T9 | **Competencia de instrumentos tradicionales (FCI, ON, fideicomisos clasicos)** | Media | Media |
| T10 | **Obsolescencia tecnologica de la blockchain elegida** | Baja | Media |

### 2.5 Matriz Estrategica SWOT

**Estrategias SO (Fortalezas + Oportunidades):**
- Aprovechar el marco regulatorio argentino para posicionarse como plataforma de referencia antes de la entrada de competidores globales (S1+O2)
- Utilizar el modelo end-to-end para tokenizar proyectos inmobiliarios que atiendan el deficit habitacional (S2+O5)
- Ofrecer inversiones denominadas en USD via stablecoins aprovechando el ticket minimo bajo (S6+O4)

**Estrategias WO (Debilidades + Oportunidades):**
- Invertir en educacion del mercado aprovechando la alta adopcion cripto en LATAM (W3+O3)
- Desarrollar mercado secundario para capitalizar el crecimiento proyectado del mercado global (W7+O1)
- Establecer alianzas con fintechs para reducir costo de adquisicion de clientes (W8+O8)

**Estrategias ST (Fortalezas + Amenazas):**
- El due diligence riguroso mitiga el riesgo de fraude en activos subyacentes (S8+T4)
- La diversificacion de activos reduce el impacto de la inestabilidad macroeconomica (S5+T3)
- El vehiculo fiduciario protege inversores ante cambios regulatorios (S3+T1)

**Estrategias WT (Debilidades + Amenazas):**
- Establecer fondo de reserva para absorber defaults y proteger reputacion (W8+T4+T8)
- Priorizar expansion regional para no depender exclusivamente del mercado argentino (W5+T3+T6)
- Implementar auditorias continuas de smart contracts (W6+T5)

---

## 3. Modelo de Ingresos

### 3.1 Fuentes de Ingreso Primarias

#### 3.1.1 Fee de Estructuracion (Onboarding del Activo)

| Concepto | Detalle |
|----------|---------|
| **Descripcion** | Cobro unico al propietario del activo por el proceso completo de estructuracion: due diligence, analisis legal, creacion del fideicomiso/SPV, elaboracion del white paper, creacion de tokens. |
| **Modelo de cobro** | Porcentaje sobre el valor del activo tokenizado (AUT) + componente fijo minimo |
| **Rango estimado** | 2% a 5% del AUT para proyectos < USD 1M; 1% a 3% para proyectos > USD 1M |
| **Fee minimo** | USD 15.000 a USD 25.000 por proyecto (cubre costos legales y tecnicos basicos) |
| **Benchmarks** | Securitize cobra entre 0.5% y 2.5% del AUT en mercados desarrollados. En LATAM el costo legal y regulatorio es proporcionalmente mayor. |
| **Frecuencia** | Unica vez por proyecto |

#### 3.1.2 Comision de Colocacion Primaria (Emision)

| Concepto | Detalle |
|----------|---------|
| **Descripcion** | Comision sobre el monto total recaudado en la venta primaria de tokens a inversores. |
| **Modelo de cobro** | Porcentaje sobre el capital recaudado |
| **Rango estimado** | 3% a 7% del monto recaudado |
| **Estructura escalonada** | 7% hasta USD 500K; 5% de USD 500K a USD 2M; 3% por encima de USD 2M |
| **Justificacion** | Incluye costos de marketing, KYC/AML de inversores, procesamiento de pagos, custodia |
| **Frecuencia** | Unica vez por emision |

#### 3.1.3 Fee de Administracion Continua

| Concepto | Detalle |
|----------|---------|
| **Descripcion** | Cobro recurrente por la gestion operativa del token: distribucion de utilidades, reportes a inversores, compliance continuo, actualizacion de white paper, auditoria del activo subyacente. |
| **Modelo de cobro** | Porcentaje anual sobre el AUM (Assets Under Management) |
| **Rango estimado** | 1% a 2.5% anual del AUM |
| **Benchmark** | RealT cobra 1% sobre distribuciones de renta. Fondos tradicionales cobran 1.5% a 2.5% anual. |
| **Frecuencia** | Mensual o trimestral |

### 3.2 Fuentes de Ingreso Secundarias

#### 3.2.1 Comision de Mercado Secundario

| Concepto | Detalle |
|----------|---------|
| **Descripcion** | Comision por cada transaccion de compra/venta de tokens en el mercado secundario de la plataforma. |
| **Rango estimado** | 0.5% a 1.5% por transaccion (split entre comprador y vendedor) |
| **Potencial** | Ingreso recurrente de alto margen. Escala con el volumen y la liquidez. |

#### 3.2.2 Fee de KYC/AML y Onboarding de Inversores

| Concepto | Detalle |
|----------|---------|
| **Descripcion** | Cobro por el proceso de verificacion de identidad y compliance del inversor. Puede ser absorbido por la plataforma como costo o trasladado parcialmente. |
| **Rango estimado** | USD 5 a USD 25 por inversor (dependiendo de la jurisdiccion) |
| **Modelo** | Incluido en el fee de colocacion o cobrado como fee separado |

#### 3.2.3 Servicios Premium / White Label

| Concepto | Detalle |
|----------|---------|
| **Descripcion** | Licenciamiento de la tecnologia a terceros (bancos, fintechs, desarrolladores inmobiliarios) para que operen sus propias plataformas de tokenizacion. |
| **Rango estimado** | USD 50.000 a USD 200.000 por implementacion + fee mensual de mantenimiento |
| **Potencial** | Alto margen, recurrente, escala sin incremento proporcional de costos |

#### 3.2.4 Fee de Exito (Performance Fee)

| Concepto | Detalle |
|----------|---------|
| **Descripcion** | Participacion en las ganancias del proyecto cuando el retorno supera un umbral predefinido (hurdle rate). |
| **Rango estimado** | 10% a 20% de las ganancias por encima del hurdle rate |
| **Aplicabilidad** | Proyectos de desarrollo inmobiliario, ventures, activos con upside significativo |

### 3.3 Proyeccion de Revenue Mix (Estado Estable - Anio 3+)

| Fuente de Ingreso | % del Revenue Total | Recurrencia |
|--------------------|---------------------|-------------|
| Fee de Estructuracion | 15-20% | No recurrente |
| Comision de Colocacion Primaria | 25-30% | No recurrente |
| Fee de Administracion Continua | 25-35% | Recurrente |
| Comision Mercado Secundario | 10-15% | Recurrente |
| Servicios Premium / White Label | 5-10% | Recurrente |
| Fee de Exito | 5-10% | Variable |

**Objetivo estrategico:** Migrar de un modelo transaccional (fees de estructuracion y colocacion) a un modelo recurrente (administracion y mercado secundario) a medida que crece el AUM.

---

## 4. Analisis de Mercado Objetivo

### 4.1 Mercado Total Direccionable (TAM)

#### 4.1.1 Global
- Mercado de activos tokenizados: USD 24.000M (2025) con proyeccion a USD 2-4T (2030)
- Tasa de crecimiento anual compuesto (CAGR): 85% interanual (2024-2025)

#### 4.1.2 America Latina
- Mercado inmobiliario LATAM: estimado en USD 2.5T en valor de activos
- Mercado de credito privado LATAM: estimado en USD 500.000M
- Adopcion cripto: LATAM representa el tercer mayor mercado de criptomonedas a nivel global
- Penetracion de tokenizacion estimada: <0.1% del stock de activos reales

#### 4.1.3 Argentina (Mercado Inicial)
- Stock inmobiliario: estimado en USD 300.000M a USD 500.000M
- Deficit habitacional: 3.5 millones de viviendas
- Desarrollo inmobiliario anual: estimado en USD 5.000M a USD 8.000M
- Mercado de fideicomisos inmobiliarios: USD 2.000M a USD 3.000M anuales

### 4.2 Mercado Servible Disponible (SAM)

Considerando las restricciones regulatorias, tecnologicas y de adopcion:

| Segmento | Valor Estimado (Argentina) | Penetracion Potencial (5 anios) |
|----------|---------------------------|--------------------------------|
| Desarrollos inmobiliarios tokenizables | USD 500M - USD 1.000M | 3-5% |
| Deuda corporativa / PyMEs | USD 200M - USD 500M | 1-3% |
| Derechos formativos futbolistas | USD 100M - USD 300M | 2-4% |
| Commodities (litio, agro) | USD 100M - USD 200M | 1-2% |
| **Total SAM Argentina** | **USD 900M - USD 2.000M** | **2-4%** |

### 4.3 Mercado Objetivo Realista (SOM) - Primeros 3 Anios

| Anio | Proyectos Tokenizados | AUM Acumulado | Revenue Estimado |
|------|----------------------|---------------|------------------|
| Anio 1 | 5-8 | USD 5M - USD 15M | USD 500K - USD 1.5M |
| Anio 2 | 15-25 | USD 30M - USD 80M | USD 2M - USD 5M |
| Anio 3 | 40-60 | USD 100M - USD 250M | USD 5M - USD 12M |

### 4.4 Segmentacion de Clientes

#### 4.4.1 Lado Oferta - Propietarios de Activos

**Segmento 1: Desarrolladores Inmobiliarios**
- Perfil: Desarrolladores de mediana escala con proyectos de USD 1M a USD 20M
- Necesidad: Financiamiento complementario o alternativo al bancario
- Motivacion: Preventa fraccionada, acceso a base amplia de inversores
- Activo tipico: Lotes con proyecto aprobado, edificios en pozo, desarrollos de barrios cerrados
- Prioridad: ALTA (mayor volumen, marco legal mas claro)

**Segmento 2: Empresas / PyMEs**
- Perfil: Empresas con flujos de caja predecibles que buscan financiamiento
- Necesidad: Capital de trabajo, expansion, refinanciamiento de deuda
- Motivacion: Tasas potencialmente menores que mercado bancario, rapidez
- Activo tipico: Flujos de facturacion, contratos, equity participativo
- Prioridad: MEDIA (requiere mayor educacion, estructuracion mas compleja)

**Segmento 3: Clubes de Futbol / Deportes**
- Perfil: Clubes con jugadores juveniles de alto potencial
- Necesidad: Liquidez inmediata sobre derechos formativos futuros
- Motivacion: Financiamiento para canteras, infraestructura
- Activo tipico: Porcentaje de derechos economicos de jugadores
- Prioridad: MEDIA (alto atractivo mediatico, complejidad juridica)

**Segmento 4: Propietarios de Activos Especiales**
- Perfil: Propietarios de commodities, arte, propiedad intelectual
- Necesidad: Monetizacion parcial sin venta total
- Motivacion: Liquidez parcial, diversificacion del riesgo
- Prioridad: BAJA inicialmente (requiere marcos legales especificos)

#### 4.4.2 Lado Demanda - Inversores

**Segmento A: Inversor Minorista Digital-Native (18-40 anios)**
- Perfil: Familiarizado con apps financieras (Ualala, Brubank, Binance)
- Ticket promedio: USD 100 a USD 2.000
- Motivacion: Diversificacion, acceso a real estate, dolarizacion
- Canal: Redes sociales, influencers fintech, app mobile
- Volumen estimado: 80% de la base de usuarios, 20% del AUM

**Segmento B: Inversor Calificado / Sofisticado**
- Perfil: Profesionales con capital disponible, experiencia en inversiones
- Ticket promedio: USD 5.000 a USD 50.000
- Motivacion: Diversificacion, rendimientos superiores al plazo fijo, activos reales
- Canal: Asesores financieros, webinars, contenido especializado
- Volumen estimado: 15% de la base de usuarios, 50% del AUM

**Segmento C: Inversor Institucional / Family Office**
- Perfil: Fondos, family offices, empresas con excedentes
- Ticket promedio: USD 50.000 a USD 500.000+
- Motivacion: Yield, acceso a deal flow, diversificacion alternativa
- Canal: Relaciones directas, eventos, partnerships
- Volumen estimado: 5% de la base de usuarios, 30% del AUM

### 4.5 Analisis Geografico - Estrategia de Expansion

| Fase | Mercado | Plazo | Justificacion |
|------|---------|-------|---------------|
| Fase 1 | Argentina | Meses 0-18 | Marco regulatorio CNV, first-mover, equipo local |
| Fase 2 | Colombia | Meses 12-24 | Sandbox regulatorio fintech, alta adopcion cripto, integracion banca-cripto |
| Fase 3 | Mexico | Meses 18-30 | Ley Fintech 2025 actualizada, mayor mercado LATAM |
| Fase 4 | Brasil | Meses 24-36 | Mayor economia de la region, CVM abierta a innovacion |
| Fase 5 | Chile, Peru, Uruguay | Meses 30-48 | Mercados estables, menor complejidad regulatoria |

---

## 5. Panorama Competitivo

### 5.1 Competidores Globales con Presencia o Potencial en LATAM

#### 5.1.1 Securitize

| Dimension | Detalle |
|-----------|---------|
| **Origen** | Estados Unidos |
| **Modelo** | Plataforma end-to-end de emision, administracion y trading de digital securities |
| **Fortaleza** | SEC-registered transfer agent, Securitize Markets (ATS), respaldo institucional |
| **AUM** | Multiples miles de millones USD |
| **Presencia LATAM** | Limitada, enfocada en mercado US y Europa |
| **Amenaza** | ALTA si decide entrar a LATAM. Ventaja tecnologica y de capital significativa. |
| **Diferenciacion vs. nosotros** | No tiene operacion local, no entiende marco fiduciario argentino, no tiene equipo legal LATAM |

#### 5.1.2 RealT

| Dimension | Detalle |
|-----------|---------|
| **Origen** | Estados Unidos |
| **Modelo** | Tokenizacion de real estate residencial con renta automatica |
| **Fortaleza** | USD 100M+ en real estate tokenizado, modelo probado, renta diaria via blockchain |
| **Fee model** | 0.2% fee de emision + 1% sobre distribuciones de renta |
| **Presencia LATAM** | Nula operacionalmente, pero accesible para inversores LATAM |
| **Amenaza** | MEDIA. Enfocada en US real estate. Modelo no replicable directamente en LATAM por regulacion. |

#### 5.1.3 Polymath / Polymesh

| Dimension | Detalle |
|-----------|---------|
| **Origen** | Canada |
| **Modelo** | Blockchain dedicada a security tokens + plataforma de emision |
| **Fortaleza** | Blockchain purpose-built, 1000+ emisiones mensuales, infraestructura robusta |
| **Presencia LATAM** | Infraestructura disponible pero sin operacion local |
| **Amenaza** | MEDIA como infraestructura. Podria ser aliado tecnologico mas que competidor directo. |

#### 5.1.4 Ondo Finance

| Dimension | Detalle |
|-----------|---------|
| **Origen** | Estados Unidos |
| **Modelo** | Tokenizacion de bonos del tesoro y productos de renta fija |
| **Fortaleza** | USD 2.600M+ en TVL (febrero 2026), fuerte presencia DeFi |
| **Presencia LATAM** | Accesible via DeFi pero sin operacion local regulada |
| **Amenaza** | BAJA-MEDIA. Enfocado en treasuries, no en activos reales locales. |

### 5.2 Competidores Regionales / Locales

#### 5.2.1 Reental

| Dimension | Detalle |
|-----------|---------|
| **Origen** | Espana |
| **Modelo** | Tokenizacion inmobiliaria |
| **Fortaleza** | USD 80M+ tokenizados, presencia en 6 paises incluyendo Mexico, Argentina, Rep. Dominicana |
| **Amenaza** | ALTA. Competidor directo con traccion en LATAM. |
| **Diferenciacion** | Nosotros ofrecemos diversidad de activos (no solo real estate) y estructura fiduciaria local. |

#### 5.2.2 Win Investments

| Dimension | Detalle |
|-----------|---------|
| **Origen** | Argentina |
| **Modelo** | Tokenizacion de derechos formativos de futbolistas |
| **Fortaleza** | Nicho especifico con alto atractivo mediatico |
| **Amenaza** | BAJA-MEDIA. Competidor en un vertical especifico. |
| **Diferenciacion** | Nosotros somos plataforma multi-activo, no nicho. |

#### 5.2.3 Credix

| Dimension | Detalle |
|-----------|---------|
| **Origen** | Internacional con foco LATAM |
| **Modelo** | Credito privado tokenizado conectando capital institucional con borrowers locales |
| **Fortaleza** | Foco institucional, infraestructura DeFi (Solana) |
| **Amenaza** | MEDIA en el vertical de deuda/credito privado. |

### 5.3 Mapa de Posicionamiento Competitivo

```
                    REGULADO (Securities)
                          |
                          |
    Securitize ----+      |      +---- Nuestra Plataforma
                   |      |      |
    Polymath ------+      |      +---- Reental
                   |      |      |
GLOBAL ------------|------|------|-------------- LOCAL/LATAM
                   |      |      |
    Ondo ----------+      |      +---- Win Investments
                   |      |      |
    RealT ---------+      |      +---- Credix
                          |
                          |
                   NO REGULADO (DeFi)
```

**Posicionamiento estrategico propuesto:** Plataforma regulada, multi-activo, con enfoque local/LATAM, ofreciendo el proceso end-to-end mas completo del mercado regional.

### 5.4 Ventajas Competitivas Sostenibles

1. **Conocimiento regulatorio local profundo:** Dominio del regimen CNV, fideicomiso financiero, y normativa de cada pais LATAM
2. **Red de relaciones con originadores de activos:** Desarrolladores, clubes, empresas - dificil de replicar por competidores globales
3. **Base de inversores locales:** KYC/AML completado, habitos de inversion entendidos, soporte en espanol
4. **Economia de red (network effects):** Mas activos atraen mas inversores y viceversa
5. **Data y track record:** Historial de rendimientos de activos tokenizados genera confianza creciente

---

## 6. Factores Clave de Exito

### 6.1 Factores Criticos (Must-Have)

| # | Factor | Descripcion | Metrica de Cumplimiento |
|---|--------|-------------|------------------------|
| 1 | **Compliance regulatorio impecable** | Cumplimiento estricto de CNV, UIF (lavado), BCRA. Cualquier sancion regulatoria seria terminal. | Cero sanciones regulatorias, auditorias aprobadas al 100% |
| 2 | **Confianza del inversor** | Los inversores deben percibir la plataforma como segura, transparente y confiable. El primer proyecto fallido sin gestion adecuada seria devastador. | NPS > 50, tasa de reinversion > 60%, cero fraudes |
| 3 | **Calidad del activo subyacente** | El exito depende de que los activos tokenizados generen los retornos prometidos. Due diligence riguroso es no negociable. | Tasa de default < 5%, rendimiento real vs. proyectado > 90% |
| 4 | **Experiencia de usuario (UX)** | Proceso de inversion tan simple como comprar en MercadoLibre. KYC fluido, deposito rapido, dashboard claro. | Time-to-first-investment < 15 minutos, abandono de onboarding < 30% |
| 5 | **Liquidez** | Capacidad de los inversores de salir de su posicion en tiempo razonable (mercado secundario o buyback). | Spread promedio < 5%, tiempo promedio de venta < 30 dias |

### 6.2 Factores Diferenciadores (Nice-to-Have con Alto Impacto)

| # | Factor | Descripcion | Impacto Esperado |
|---|--------|-------------|-----------------|
| 6 | **Primer proyecto exitoso emblemtico (lighthouse project)** | Un proyecto de alto perfil con retornos cumplidos genera efecto demostracion masivo. | Reduccion de CAC en 40-60% post-caso de exito |
| 7 | **Alianzas estrategicas** | Partnerships con bancos (Galicia, BBVA), fintechs (Ualala, Naranja X), exchanges (Lemon, Belo) para distribucion. | Acceso a bases de usuarios de millones |
| 8 | **Educacion del mercado** | Contenido educativo de alta calidad (webinars, podcasts, guias) que posicione a la plataforma como autoridad en tokenizacion LATAM. | Brand awareness, SEO, trust building |
| 9 | **Tecnologia robusta y auditable** | Smart contracts auditados por terceros reconocidos, uptime 99.9%, seguridad de primer nivel. | Confianza institucional, reduccion de riesgo |
| 10 | **Equipo con credibilidad** | Fundadores y equipo con track record en finanzas, real estate, tecnologia y regulacion. | Fundraising facilitado, confianza de originadores |

### 6.3 KPIs de Exito por Fase

**Fase 1 - Lanzamiento (Meses 0-6):**
- 3-5 proyectos tokenizados
- USD 2M-5M en AUM
- 500-1.000 inversores registrados
- Cero incidentes regulatorios

**Fase 2 - Traccion (Meses 6-18):**
- 15-20 proyectos acumulados
- USD 20M-50M en AUM
- 5.000-10.000 inversores registrados
- Primera distribucion de utilidades exitosa
- Mercado secundario funcional

**Fase 3 - Escalamiento (Meses 18-36):**
- 50+ proyectos acumulados
- USD 100M+ en AUM
- 25.000+ inversores registrados
- Expansion a segundo mercado (Colombia o Mexico)
- Revenue recurrente > 50% del total

---

## 7. Evaluacion de Riesgos

### 7.1 Matriz de Riesgos

#### 7.1.1 Riesgos Regulatorios

| ID | Riesgo | Prob. | Impacto | Score | Mitigacion |
|----|--------|-------|---------|-------|------------|
| R01 | No renovacion del Sandbox CNV post-agosto 2026 | Media | Critico | 15 | Lobby activo con CNV, demostracion de resultados positivos, contribucion a regulacion permanente. Plan B: migracion a jurisdiccion alternativa. |
| R02 | Cambio de gobierno con politica adversa a cripto/tokenizacion | Baja | Alto | 8 | Diversificacion geografica, regulacion supranacional, relaciones bipartidarias. |
| R03 | Clasificacion adversa de tokens como valores no regulados | Media | Critico | 15 | Estructura legal conservadora, opinion legal previa de cada emision, relacion proactiva con CNV. |
| R04 | Requisitos de compliance crecientes que eleven costos | Alta | Medio | 12 | Automatizacion de compliance, economias de escala, inversion en regtech. |

#### 7.1.2 Riesgos Financieros

| ID | Riesgo | Prob. | Impacto | Score | Mitigacion |
|----|--------|-------|---------|-------|------------|
| R05 | Default de activo subyacente tokenizado | Media | Critico | 15 | Due diligence riguroso, scoring de proyectos, diversificacion, fondo de reserva del 2-3% de AUM. |
| R06 | Insuficiencia de demanda (no se completa la recaudacion) | Media-Alta | Alto | 12 | Pre-marketing, compromiso minimo de anchor investors, mecanismo de devolucion automatica. |
| R07 | Restricciones cambiarias que impidan movimiento de fondos | Alta | Alto | 16 | Operacion en stablecoins, estructura multi-jurisdiccional, cuentas comitentes locales. |
| R08 | Quiebre de la empresa antes de alcanzar break-even | Media | Critico | 15 | Runway minimo de 18-24 meses, revenue temprano via fees de estructuracion, financiamiento en tranches. |

#### 7.1.3 Riesgos Tecnologicos

| ID | Riesgo | Prob. | Impacto | Score | Mitigacion |
|----|--------|-------|---------|-------|------------|
| R09 | Hackeo de smart contracts con perdida de fondos | Baja | Critico | 12 | Auditorias multiples (Certik, OpenZeppelin), bug bounty program, seguro contra hackeos. |
| R10 | Falla de la blockchain elegida (congestion, fork, cierre) | Baja | Alto | 6 | Arquitectura multi-chain, plan de migracion documentado. |
| R11 | Perdida de datos o downtime prolongado | Baja | Alto | 6 | Infraestructura redundante, backups, SLA de 99.9% uptime. |
| R12 | Vulnerabilidad en KYC/AML que permita lavado | Baja-Media | Critico | 12 | Proveedor KYC certificado, monitoreo continuo, reportes a UIF, auditoria periodica. |

#### 7.1.4 Riesgos Operativos

| ID | Riesgo | Prob. | Impacto | Score | Mitigacion |
|----|--------|-------|---------|-------|------------|
| R13 | Incapacidad de escalar equipo legal/compliance | Media | Alto | 10 | Contratacion anticipada, alianzas con estudios juridicos, automatizacion de procesos repetitivos. |
| R14 | Fraude por parte de originador del activo | Media | Critico | 15 | Due diligence exhaustivo, visitas fisicas, verificacion con registros publicos, clausulas de responsabilidad. |
| R15 | Riesgo reputacional por proyecto con malos resultados | Media-Alta | Alto | 12 | Comunicacion transparente, mecanismos de resolucion, seguros, reservas. |
| R16 | Dependencia de personas clave (key-man risk) | Media | Alto | 10 | Documentacion de procesos, equity para retener talento, plan de sucesion. |

#### 7.1.5 Riesgos de Mercado

| ID | Riesgo | Prob. | Impacto | Score | Mitigacion |
|----|--------|-------|---------|-------|------------|
| R17 | Bear market cripto que reduzca interes en tokens | Media | Medio | 8 | Posicionar como inversion en activos reales (no cripto), denominacion en USD/stablecoin. |
| R18 | Competidor global entra a LATAM con recursos superiores | Media-Alta | Alto | 12 | Moat local (regulatorio, relaciones, base de usuarios), velocidad de ejecucion, alianzas defensivas. |
| R19 | Crisis macroeconomica argentina severa | Alta | Alto | 16 | Denominacion en USD, diversificacion geografica, activos con valor intrinseco. |
| R20 | Adopcion mas lenta de lo esperado | Media-Alta | Alto | 12 | Ajustar burn rate, pivotar pricing, intensificar educacion, buscar early adopters institucionales. |

### 7.2 Plan de Contingencia - Top 5 Riesgos

**1. Restricciones cambiarias (R07, Score 16):**
- Trigger: Imposicion de cepo cambiario que impida depositos/retiros en USD
- Accion inmediata: Activar operatoria 100% en stablecoins (USDC/USDT) via on-ramps locales
- Accion a mediano plazo: Estructura offshore para inversores no residentes
- Responsable: CFO + Legal

**2. Crisis macroeconomica (R19, Score 16):**
- Trigger: Devaluacion > 50% en 30 dias o hiperinflacion
- Accion inmediata: Comunicacion a inversores reforzando naturaleza dolarizada de activos
- Accion a mediano plazo: Acelerar expansion a Colombia/Mexico
- Responsable: CEO + Board

**3. Default de activo subyacente (R05, Score 15):**
- Trigger: Originador incumple compromisos de distribucion o activo pierde valor significativo
- Accion inmediata: Activar fideicomiso (el fiduciario ejecuta garantias), comunicacion transparente
- Accion a mediano plazo: Revision de criterios de due diligence, ajuste de scoring
- Responsable: COO + Legal + Compliance

**4. No renovacion del Sandbox (R01, Score 15):**
- Trigger: CNV anuncia no extension del regimen
- Accion inmediata: Evaluar transicion a regimen permanente existente (fideicomiso financiero con oferta publica clasica)
- Accion a mediano plazo: Redomiciliacion parcial a jurisdiccion con regulacion permanente
- Responsable: Legal + CEO

**5. Fraude por originador (R14, Score 15):**
- Trigger: Deteccion de informacion falsa o desvio de fondos por el propietario del activo
- Accion inmediata: Congelar operaciones del token, notificar a CNV y UIF, activar acciones legales
- Accion a mediano plazo: Implementar monitoreo continuo mas estricto, seguro de responsabilidad
- Responsable: Compliance + Legal

---

## 8. Marco de Proyecciones Financieras

### 8.1 Supuestos Clave

| Variable | Anio 1 | Anio 2 | Anio 3 | Anio 4 | Anio 5 |
|----------|--------|--------|--------|--------|--------|
| Proyectos nuevos tokenizados | 5 | 15 | 30 | 50 | 75 |
| Valor promedio por proyecto (USD) | 1.000.000 | 1.500.000 | 2.000.000 | 2.500.000 | 3.000.000 |
| AUM nuevo anual (USD) | 5.000.000 | 22.500.000 | 60.000.000 | 125.000.000 | 225.000.000 |
| AUM acumulado (USD) | 5.000.000 | 27.500.000 | 87.500.000 | 212.500.000 | 437.500.000 |
| Inversores registrados | 1.000 | 5.000 | 15.000 | 35.000 | 70.000 |
| Inversores activos | 500 | 3.000 | 10.000 | 25.000 | 55.000 |
| Tasa de colocacion exitosa | 70% | 80% | 85% | 90% | 90% |

### 8.2 Proyeccion de Ingresos (Escenario Base)

| Fuente de Ingreso | Anio 1 | Anio 2 | Anio 3 | Anio 4 | Anio 5 |
|--------------------|--------|--------|--------|--------|--------|
| Fee Estructuracion (3% AUM nuevo) | 150.000 | 675.000 | 1.800.000 | 3.750.000 | 6.750.000 |
| Comision Colocacion (5% recaudado) | 175.000 | 900.000 | 2.550.000 | 5.625.000 | 10.125.000 |
| Fee Administracion (1.5% AUM acum.) | 37.500 | 412.500 | 1.312.500 | 3.187.500 | 6.562.500 |
| Comision Mercado Secundario | 0 | 50.000 | 300.000 | 1.000.000 | 2.500.000 |
| Servicios Premium / White Label | 0 | 50.000 | 200.000 | 500.000 | 1.000.000 |
| Fee de Exito | 0 | 25.000 | 150.000 | 500.000 | 1.250.000 |
| **Revenue Total (USD)** | **362.500** | **2.112.500** | **6.312.500** | **14.562.500** | **28.187.500** |

*Nota: La comision de colocacion aplica sobre el monto efectivamente recaudado (AUM nuevo x tasa de colocacion).*

### 8.3 Proyeccion de Costos (Escenario Base)

| Categoria de Costo | Anio 1 | Anio 2 | Anio 3 | Anio 4 | Anio 5 |
|---------------------|--------|--------|--------|--------|--------|
| **Personal** | | | | | |
| Equipo fundador (4-5 personas) | 300.000 | 360.000 | 420.000 | 480.000 | 540.000 |
| Desarrollo / Tecnologia (3-5 devs) | 240.000 | 360.000 | 480.000 | 600.000 | 720.000 |
| Legal / Compliance (2-3 personas) | 180.000 | 270.000 | 360.000 | 450.000 | 540.000 |
| Operaciones / Customer Success | 60.000 | 120.000 | 240.000 | 360.000 | 480.000 |
| Ventas / BD | 60.000 | 120.000 | 180.000 | 240.000 | 300.000 |
| **Subtotal Personal** | **840.000** | **1.230.000** | **1.680.000** | **2.130.000** | **2.580.000** |
| **Operativos** | | | | | |
| Infraestructura tecnologica | 60.000 | 120.000 | 180.000 | 240.000 | 300.000 |
| Legal externo (por proyecto) | 100.000 | 200.000 | 350.000 | 500.000 | 650.000 |
| KYC/AML providers | 15.000 | 50.000 | 120.000 | 250.000 | 450.000 |
| Auditorias (smart contracts, financieras) | 50.000 | 80.000 | 120.000 | 150.000 | 180.000 |
| Seguros | 20.000 | 40.000 | 80.000 | 120.000 | 160.000 |
| Oficina / Overhead | 36.000 | 48.000 | 72.000 | 96.000 | 120.000 |
| **Subtotal Operativos** | **281.000** | **538.000** | **922.000** | **1.356.000** | **1.860.000** |
| **Marketing y Ventas** | | | | | |
| Marketing digital | 120.000 | 240.000 | 400.000 | 600.000 | 800.000 |
| Eventos / PR | 30.000 | 60.000 | 100.000 | 150.000 | 200.000 |
| Educacion de mercado | 40.000 | 80.000 | 120.000 | 150.000 | 180.000 |
| **Subtotal Marketing** | **190.000** | **380.000** | **620.000** | **900.000** | **1.180.000** |
| **COSTO TOTAL (USD)** | **1.311.000** | **2.148.000** | **3.222.000** | **4.386.000** | **5.620.000** |

### 8.4 Estado de Resultados Proyectado

| Metrica | Anio 1 | Anio 2 | Anio 3 | Anio 4 | Anio 5 |
|---------|--------|--------|--------|--------|--------|
| Revenue | 362.500 | 2.112.500 | 6.312.500 | 14.562.500 | 28.187.500 |
| Costos Totales | 1.311.000 | 2.148.000 | 3.222.000 | 4.386.000 | 5.620.000 |
| **EBITDA** | **(948.500)** | **(35.500)** | **3.090.500** | **10.176.500** | **22.567.500** |
| Margen EBITDA | -262% | -2% | 49% | 70% | 80% |
| Cash Burn Mensual (Anio 1) | ~79.000 | | | | |
| Meses hasta Break-even | ~24 | | | | |

### 8.5 Metricas Financieras Clave a Monitorear

| Categoria | KPI | Formula | Target |
|-----------|-----|---------|--------|
| **Crecimiento** | AUM Growth Rate | (AUM actual - AUM anterior) / AUM anterior | >100% anual primeros 3 anios |
| **Crecimiento** | Proyectos Nuevos / Mes | Conteo de nuevos proyectos tokenizados | >2/mes en Anio 2+ |
| **Crecimiento** | Inversores Activos Growth | Nuevos inversores activos / mes | >500/mes en Anio 2+ |
| **Revenue** | Revenue per Project | Revenue total / Proyectos activos | >USD 50.000/anio |
| **Revenue** | ARPU (Avg Revenue per User) | Revenue / Inversores activos | >USD 200/anio |
| **Revenue** | Revenue recurrente % | (Admin fee + Secundario) / Revenue total | >50% en Anio 3+ |
| **Eficiencia** | CAC (Customer Acquisition Cost) | Gasto mktg / Nuevos inversores | <USD 50 para minoristas |
| **Eficiencia** | LTV (Lifetime Value) | ARPU x Vida promedio del inversor | >5x CAC |
| **Eficiencia** | LTV/CAC Ratio | LTV / CAC | >5x |
| **Operativo** | Tasa de Colocacion | Capital recaudado / Capital ofrecido | >80% |
| **Operativo** | Time to Market (por proyecto) | Dias desde inicio de estructuracion hasta listing | <90 dias |
| **Operativo** | Tasa de Default | Proyectos en default / Total proyectos | <5% |
| **Calidad** | NPS (Net Promoter Score) | Encuesta estandar | >50 |
| **Calidad** | Tasa de Reinversion | Inversores que participan en >1 proyecto | >60% |
| **Regulatorio** | Compliance Score | Auditorias aprobadas / Total auditorias | 100% |

### 8.6 Necesidad de Financiamiento

| Concepto | Monto (USD) |
|----------|-------------|
| Capital pre-lanzamiento (6 meses desarrollo) | 400.000 - 600.000 |
| Capital Anio 1 (cubrir cash burn) | 950.000 - 1.200.000 |
| Capital Anio 2 (cubrir deficit + crecimiento) | 100.000 - 300.000 |
| **Ronda total necesaria (Pre-Seed + Seed)** | **1.500.000 - 2.100.000** |
| Runway objetivo | 24 meses |

---

## 9. Estrategia de Go-to-Market

### 9.1 Fase 0: Pre-Lanzamiento (Meses -6 a 0)

**Objetivos:**
- Desarrollar MVP de la plataforma
- Obtener registracion como PSAV ante CNV (o alianza con PSAV registrado)
- Cerrar primeros 2-3 proyectos para tokenizar (pipeline)
- Construir equipo fundacional

**Acciones clave:**

| Accion | Responsable | Plazo | Entregable |
|--------|-------------|-------|------------|
| Desarrollo de plataforma MVP | CTO | 4-6 meses | Plataforma funcional con KYC, emision, dashboard |
| Tramite PSAV ante CNV | Legal | 3-6 meses | Registracion aprobada |
| Pipeline de proyectos | CEO/BD | Meses -6 a 0 | 3-5 proyectos en etapa de due diligence |
| Estructura legal template | Legal | Meses -4 a -2 | Modelos de fideicomiso, white paper, contratos |
| Alianza con fiduciario | Legal/BD | Meses -5 a -3 | Contrato con entidad fiduciaria registrada |
| Branding y presencia digital | Marketing | Meses -3 a 0 | Website, redes sociales, contenido educativo |
| Ronda Pre-Seed | CEO/CFO | Meses -6 a -3 | USD 500K-800K levantados |

### 9.2 Fase 1: Lanzamiento y Validacion (Meses 0-6)

**Objetivos:**
- Lanzar primer proyecto tokenizado (lighthouse project)
- Validar product-market fit
- Construir base inicial de inversores
- Generar primer caso de exito con distribucion de utilidades

**Estrategia del Lighthouse Project:**

El primer proyecto debe ser seleccionado estrategicamente:

| Criterio | Requisito |
|----------|-----------|
| Tipo de activo | Inmobiliario (mayor familiaridad del mercado) |
| Tamano | USD 500K - USD 1.5M (suficiente para ser relevante, manejable en riesgo) |
| Plazo | 6-12 meses hasta primera distribucion (demostrar rendimiento rapido) |
| Originador | Desarrollador con track record comprobable y reputacion |
| Retorno proyectado | 12-18% anual en USD (atractivo vs. alternativas) |
| Estructura | Fideicomiso financiero con oferta publica CNV |

**Canales de adquisicion de inversores - Fase 1:**

| Canal | Inversion | Inversores Esperados | CAC Estimado |
|-------|-----------|---------------------|-------------|
| Red personal fundadores + referidos | Bajo | 100-200 | USD 0-10 |
| Influencers fintech (2-3 acuerdos) | USD 10K-20K | 200-400 | USD 25-50 |
| Webinars educativos (2/mes) | USD 5K | 50-100 | USD 50-100 |
| LinkedIn + Twitter orgnanico | USD 5K | 50-100 | USD 50-100 |
| PR en medios especializados | USD 10K | 100-200 | USD 50-100 |
| **Total Fase 1** | **USD 30K-40K** | **500-1.000** | **USD 40-80** |

### 9.3 Fase 2: Traccion y Crecimiento (Meses 6-18)

**Objetivos:**
- Escalar a 15-20 proyectos activos
- Alcanzar USD 20M-50M en AUM
- Lanzar mercado secundario
- Diversificar tipos de activos (primer proyecto no inmobiliario)
- Iniciar expansion regional (Colombia o Mexico)

**Estrategia de crecimiento del lado oferta (originadores):**

| Tactica | Detalle |
|---------|---------|
| Programa de referidos para desarrolladores | 0.5% del monto tokenizado como referral fee |
| Eventos para desarrolladores inmobiliarios | Presentaciones en CAMARCO, AEV, camaras sectoriales |
| Caso de exito documentado | White paper con resultados del lighthouse project |
| Equipo de BD dedicado (2 personas) | Prospecting activo de desarrolladores y empresas |
| Alianza con agentes inmobiliarios | Comision por proyectos referidos que se tokenicen |

**Estrategia de crecimiento del lado demanda (inversores):**

| Canal | Inversion Mensual | CAC Target |
|-------|-------------------|------------|
| Marketing digital (Google, Meta, TikTok) | USD 15K-25K | USD 30-50 |
| Content marketing (blog, YouTube, podcast) | USD 5K-10K | USD 20-40 |
| Partnerships con fintechs (Ualala, Naranja X) | Revenue share | USD 15-25 |
| Programa de referidos (inversores traen inversores) | USD bonus por referido | USD 10-20 |
| Eventos presenciales (meetups, conferencias) | USD 3K-5K | USD 40-60 |
| Email marketing y nurturing | USD 2K-3K | USD 15-25 |

### 9.4 Fase 3: Escalamiento Regional (Meses 18-36)

**Objetivos:**
- Presencia operativa en 2-3 paises
- USD 100M+ en AUM
- Equipo de 30-50 personas
- Revenue recurrente supera al transaccional
- Marca reconocida como lider LATAM en tokenizacion

**Modelo de expansion por pais:**

| Etapa | Duracion | Acciones |
|-------|----------|---------|
| Exploracion | 3 meses | Estudio regulatorio, identificacion de partners legales, 2-3 proyectos piloto |
| Establecimiento | 6 meses | Registro/licencia local, equipo minimo (legal + BD), primeros 5 proyectos |
| Crecimiento | 12 meses | Equipo completo, marketing local, 15+ proyectos, integracion con fintechs locales |
| Madurez | Continuo | Operacion autonoma con governance centralizada |

### 9.5 Estrategia de Pricing

| Escenario | Fee Estructuracion | Comision Colocacion | Fee Admin Anual |
|-----------|-------------------|--------------------|--------------------|
| Lanzamiento (descuento early adopter) | 1.5-2% | 4-5% | 1-1.5% |
| Precio estandar | 2-3% | 5-7% | 1.5-2% |
| Alto volumen (>USD 5M) | 1-2% | 3-5% | 1-1.5% |
| White label | Fijo USD 50K-200K | Revenue share 20-30% | Incluido |

### 9.6 Estrategia de Comunicacion

**Narrativa central:** "Democratizamos el acceso a las mejores inversiones. Lo que antes requeria millones, ahora empieza desde USD 100, con la seguridad de un fideicomiso regulado y la transparencia de blockchain."

**Pilares de comunicacion:**

1. **Confianza y regulacion:** "Operamos bajo el regimen de la CNV. Cada token esta respaldado por un fideicomiso financiero auditado."
2. **Accesibilidad:** "Invertir en un edificio, un desarrollo o un jugador de futbol desde tu celular, desde USD 100."
3. **Transparencia:** "Seguimiento en tiempo real de tu inversion. Distribucion automatica de rendimientos."
4. **Educacion:** "No necesitas ser experto en blockchain. Nosotros nos encargamos de la tecnologia."

---

## 10. Evaluacion de Escalabilidad

### 10.1 Dimensiones de Escalabilidad

#### 10.1.1 Escalabilidad Tecnologica

| Componente | Estado Actual (MVP) | Escalabilidad | Desafio |
|------------|--------------------|--------------|---------|
| Blockchain | Seleccionar blockchain con fees bajos y alta capacidad (Polygon, Avalanche, o Polymesh) | Alta | Interoperabilidad multi-chain a futuro |
| Smart contracts | Templates estandarizados por tipo de activo | Alta | Cada activo tiene particularidades que requieren customizacion |
| KYC/AML | Proveedor externo (Sumsub, Onfido) | Alta | Costo por verificacion escala linealmente |
| Plataforma web/mobile | Arquitectura de microservicios, cloud-native | Alta | Requiere equipo de devops dedicado a partir de Anio 2 |
| Procesamiento de pagos | Integracion con on-ramps fiat y stablecoin | Media | Cada pais requiere integracion con metodos de pago locales |
| Dashboard de inversores | SaaS multi-tenant | Alta | Personalizacion por tipo de activo |

**Evaluacion:** La tecnologia es altamente escalable si se diseña correctamente desde el inicio. El principal cuello de botella no es tecnologico sino legal/operativo.

#### 10.1.2 Escalabilidad Legal/Regulatoria

| Dimension | Escalabilidad | Limitante | Solucion |
|-----------|--------------|-----------|----------|
| Estructuracion por proyecto | Baja-Media | Cada proyecto requiere fideicomiso individual, white paper, aprobacion | Templates estandarizados, equipo legal escalable, automatizacion de documentos |
| Multi-jurisdiccion | Baja | Cada pais tiene regulaciones distintas, requiere licencias locales | Alianzas con estudios juridicos locales, estructura holding |
| Compliance continuo | Media | Monitoreo, reportes, auditorias escalan con AUM | Regtech automation, equipo de compliance creciente |
| Due diligence | Baja-Media | Requiere analisis humano de cada activo | Scoring automatizado + verificacion humana, red de asesores |

**Evaluacion:** La escalabilidad legal es el principal cuello de botella. Se requiere inversion significativa en automatizacion de procesos legales y estandarizacion de templates.

#### 10.1.3 Escalabilidad Operativa

| Dimension | Escalabilidad | Cuello de Botella | Solucion |
|-----------|--------------|-------------------|----------|
| Onboarding de activos | Media | Cada activo requiere analisis individualizado | Pipeline management, scoring, equipo BD escalonado |
| Onboarding de inversores | Alta | KYC automatizado, funnel digital | Self-service con verificacion automatica |
| Distribucion de utilidades | Alta | Smart contracts automatizan la distribucion | Batch processing, oracle para datos off-chain |
| Atencion al cliente | Media | Escala linealmente con usuarios | Chatbot, FAQ, comunidad, soporte escalonado |
| Mercado secundario | Alta | Order matching automatizado | Libro de ordenes automatico o AMM |

#### 10.1.4 Escalabilidad de Mercado

| Dimension | Escalabilidad | Factor Clave |
|-----------|--------------|-------------|
| Tipos de activos | Alta | Templates por vertical, expertise sectorial |
| Geografias | Media | Regulacion local, equipo local, partnerships |
| Segmentos de inversor | Alta | Desde minorista a institucional con misma plataforma |
| Tamano de tickets | Alta | Desde USD 100 hasta millones en misma infraestructura |
| Volumen de proyectos | Media | Limitado por capacidad de due diligence y estructuracion |

### 10.2 Modelo de Escalabilidad por Fases

```
Fase 1 (0-18m)          Fase 2 (18-36m)         Fase 3 (36m+)
Manual/Semi-Auto  --->   Automatizado     --->   Plataforma
                                                  Autoservicio

5-15 proyectos           15-60 proyectos          60-200+ proyectos
1 pais                   2-3 paises               5+ paises
10-15 personas           25-40 personas           50-100 personas
Templates basicos        Scoring automatico       AI-assisted DD
Due diligence manual     DD semi-automatizado     Originador self-service
Marketing directo        Partnerships + digital   Efecto red + marca
```

### 10.3 Indicadores de Preparacion para Escalar

| Indicador | Threshold para Escalar | Racional |
|-----------|----------------------|----------|
| Tasa de colocacion exitosa | > 80% | Demuestra product-market fit |
| NPS inversores | > 50 | Satisfaccion suficiente para crecimiento organico |
| Tasa de reinversion | > 60% | Validacion de propuesta de valor |
| Costo marginal por proyecto | Decreciente | Economias de escala funcionando |
| Time-to-market por proyecto | < 60 dias | Operacion eficiente y replicable |
| Revenue recurrente | > 30% del total | Sostenibilidad del modelo |

---

## 11. Modelo de Unit Economics

### 11.1 Unit Economics por Proyecto (Lado Oferta)

**Proyecto tipo:** Desarrollo inmobiliario, AUT = USD 1.500.000

| Concepto | Monto (USD) | % del AUT |
|----------|-------------|-----------|
| **Ingresos** | | |
| Fee de Estructuracion (2.5%) | 37.500 | 2.5% |
| Comision de Colocacion (5% de USD 1.275.000 recaudado, asumiendo 85% colocacion) | 63.750 | 4.25% |
| Fee de Administracion Anual (1.5% AUM, prorrateado) | 19.125 | 1.28% |
| **Ingreso Total Anio 1** | **120.375** | **8.03%** |
| **Costos Directos** | | |
| Legal externo (fideicomiso, white paper) | 8.000 | 0.53% |
| Due diligence y valuacion | 3.000 | 0.20% |
| Creacion/despliegue smart contract | 2.000 | 0.13% |
| KYC/AML de inversores (~200 inversores x USD 10) | 2.000 | 0.13% |
| Marketing especifico del proyecto | 5.000 | 0.33% |
| Auditoria smart contract (prorrateado) | 2.000 | 0.13% |
| Procesamiento de pagos (1% del recaudado) | 12.750 | 0.85% |
| **Costo Directo Total** | **34.750** | **2.32%** |
| **Margen Bruto por Proyecto** | **85.625** | **5.71%** |
| **Margen Bruto %** | **71.1%** | |

### 11.2 Unit Economics por Inversor (Lado Demanda)

**Inversor tipo:** Segmento A (minorista), ticket promedio USD 1.000, permanencia 2.5 anios

| Concepto | Monto (USD) |
|----------|-------------|
| **Customer Lifetime Value (LTV)** | |
| Inversion inicial promedio | 1.000 |
| Inversiones adicionales (1.5 proyectos mas en 2.5 anios) | 1.500 |
| Inversion total lifetime | 2.500 |
| Revenue de colocacion (5%) | 125 |
| Revenue de admin (1.5% x 2.5 anios promedio) | 93.75 |
| Revenue de mercado secundario (0.75% x 1 transaccion) | 18.75 |
| **LTV Total** | **237.50** |
| **Customer Acquisition Cost (CAC)** | |
| Marketing digital | 25 |
| Onboarding/KYC | 10 |
| Soporte primer mes | 5 |
| **CAC Total** | **40** |
| **LTV/CAC Ratio** | **5.9x** |
| **Payback Period** | **~3 meses** |

**Inversor tipo:** Segmento B (calificado), ticket promedio USD 15.000, permanencia 3 anios

| Concepto | Monto (USD) |
|----------|-------------|
| **LTV** | |
| Inversion total lifetime (3 proyectos) | 45.000 |
| Revenue de colocacion (5%) | 2.250 |
| Revenue de admin (1.5% x 3 anios) | 2.025 |
| Revenue de mercado secundario | 337.50 |
| **LTV Total** | **4.612.50** |
| **CAC** | |
| Eventos/contenido especializado | 80 |
| Onboarding premium | 15 |
| Relationship management | 50 |
| **CAC Total** | **145** |
| **LTV/CAC Ratio** | **31.8x** |

### 11.3 Economia de la Plataforma (Nivel Agregado)

| Metrica | Anio 1 | Anio 2 | Anio 3 | Target Estable |
|---------|--------|--------|--------|----------------|
| Revenue por Empleado | 24.167 | 105.625 | 210.417 | > 300.000 |
| Margen Bruto | 65-70% | 68-72% | 70-75% | 75-80% |
| Margen EBITDA | Negativo | ~0% | 45-50% | 70-80% |
| Revenue Recurrente / Total | 10% | 24% | 29% | 50%+ |
| AUM por Empleado | 333.333 | 1.375.000 | 2.916.667 | > 5.000.000 |
| Costo de Adquisicion por Proyecto | 15.000-20.000 | 10.000-15.000 | 8.000-12.000 | < 8.000 |
| Take Rate (Revenue / AUM) | 7.25% | 7.68% | 7.21% | 6-7% |
| Burn Rate Mensual | 79.000 | 3.000 (casi breakeven) | Positivo | N/A |

### 11.4 Analisis de Sensibilidad

| Variable | Caso Pesimista | Caso Base | Caso Optimista |
|----------|---------------|-----------|----------------|
| Proyectos Anio 1 | 3 | 5 | 8 |
| AUT promedio | USD 750K | USD 1M | USD 2M |
| Tasa de colocacion | 60% | 70% | 85% |
| Fee de colocacion | 4% | 5% | 6% |
| **Revenue Anio 1** | **USD 170K** | **USD 363K** | **USD 780K** |
| **Revenue Anio 3** | **USD 2.5M** | **USD 6.3M** | **USD 14M** |
| **Break-even** | Mes 30-36 | Mes 22-26 | Mes 14-18 |
| **Financiamiento necesario** | USD 2.5M | USD 1.8M | USD 1.2M |

### 11.5 Apalancamiento Operativo

El modelo presenta alto apalancamiento operativo:

- **Costos fijos altos:** Equipo, tecnologia, compliance (~70% de costos totales)
- **Costos variables bajos por proyecto incremental:** Legal externo, KYC, marketing (~30%)
- **Implicancia:** Una vez superado el break-even, cada proyecto adicional tiene margen incremental del 70-80%

Esto significa que la diferencia entre el escenario pesimista y optimista en Anio 3 es de 5.6x en revenue, pero solo 1.5x en costos. El modelo premia fuertemente la escala.

---

## 12. Conclusiones y Recomendaciones

### 12.1 Viabilidad del Negocio

**Conclusion general: El modelo de negocio es VIABLE con alto potencial, sujeto a condiciones especificas.**

| Dimension | Evaluacion | Confianza |
|-----------|-----------|-----------|
| Tamano de mercado | Muy atractivo (TAM de billones, SAM de miles de millones) | Alta |
| Timing regulatorio | Optimo (Sandbox CNV activo, first-mover advantage) | Alta |
| Modelo de ingresos | Robusto (multiple revenue streams, mix recurrente/transaccional) | Media-Alta |
| Unit economics | Saludables (LTV/CAC > 5x, margen bruto > 70%) | Media |
| Competencia | Manageable en el corto plazo, creciente en mediano | Media |
| Riesgo regulatorio | Significativo pero mitigable | Media |
| Escalabilidad | Alta en tecnologia, media en operaciones legales | Media |
| Necesidad de capital | Moderada (USD 1.5M-2.1M para 24 meses) | Media-Alta |

### 12.2 Recomendaciones Estrategicas

**Recomendacion 1: Priorizar el lighthouse project sobre todo lo demas.**
El primer proyecto exitoso con distribucion de rendimientos comprobada sera el activo mas valioso de la empresa. Debe ser seleccionado con criterios conservadores: desarrollador de primer nivel, activo con riesgo bajo, retorno atractivo pero alcanzable, plazo corto hasta primera distribucion.

**Recomendacion 2: Asegurar registracion regulatoria temprana.**
La registracion como PSAV ante la CNV (o alianza con PSAV registrado) es prerequisito no negociable. Iniciar el tramite inmediatamente, en paralelo al desarrollo tecnologico.

**Recomendacion 3: Construir el moat legal y operativo antes de escalar.**
Los templates de fideicomiso, los procesos de due diligence, las relaciones con fiduciarios y la infraestructura de compliance son el moat real del negocio. Invertir desproporcionadamente en estos elementos en la Fase 1.

**Recomendacion 4: Modelo de pricing agresivo en lanzamiento.**
Ofrecer fees reducidos (o incluso fee de estructuracion cero) para los primeros 3-5 proyectos a cambio de originadores de alta calidad. El costo de adquisicion de estos primeros proyectos se amortiza con el efecto demostracion.

**Recomendacion 5: No subestimar el costo de educacion del mercado.**
Asignar minimo 15-20% del presupuesto total a educacion y contenido en los primeros 18 meses. El mercado no existe aun; hay que crearlo.

**Recomendacion 6: Diversificar geograficamente antes de lo previsto.**
Dada la volatilidad macroeconomica argentina, iniciar exploracion de Colombia o Mexico en paralelo a la Fase 1, no esperar a Fase 2. Aunque la operacion inicial sea en Argentina, la estructura societaria debe contemplar expansion desde el dia cero.

**Recomendacion 7: Construir relaciones con la CNV como partnership, no como compliance obligatorio.**
Posicionarse como aliado de la CNV en el desarrollo del ecosistema de tokenizacion. Participar activamente en consultas publicas, compartir datos anonimizados, proponer mejoras regulatorias. Esto protege contra riesgo regulatorio y construye reputacion.

**Recomendacion 8: Levantar capital suficiente para 24 meses de runway.**
No subestimar el tiempo hasta break-even. El escenario base muestra break-even en mes 22-26. Levantar USD 1.8M-2.1M en ronda Seed, con posibilidad de bridge si las metricas son favorables.

### 12.3 Proximos Pasos Inmediatos

| # | Accion | Responsable | Plazo | Prioridad |
|---|--------|-------------|-------|-----------|
| 1 | Iniciar tramite de registracion PSAV ante CNV | Legal | Inmediato | Critica |
| 2 | Seleccionar y comprometer lighthouse project | CEO/BD | 30 dias | Critica |
| 3 | Definir stack tecnologico y comenzar desarrollo MVP | CTO | 30 dias | Critica |
| 4 | Preparar deck para ronda Seed (USD 1.8M-2.1M) | CEO/CFO | 45 dias | Alta |
| 5 | Establecer alianza con estudio juridico especializado | Legal | 30 dias | Alta |
| 6 | Establecer alianza con entidad fiduciaria | Legal/BD | 45 dias | Alta |
| 7 | Disenar templates legales (fideicomiso, white paper, contratos) | Legal | 60 dias | Alta |
| 8 | Desarrollar branding, website y presencia digital | Marketing | 45 dias | Media |
| 9 | Mapear regulacion de Colombia y Mexico | Legal | 60 dias | Media |
| 10 | Construir advisory board (finanzas, real estate, regulacion, tech) | CEO | 60 dias | Media |

---

## 13. Anexos

### Anexo A: Glosario de Terminos

| Termino | Definicion |
|---------|-----------|
| **RWA** | Real World Assets - Activos del mundo real tokenizados en blockchain |
| **AUT** | Assets Under Tokenization - Valor total de activos en proceso o completamente tokenizados |
| **AUM** | Assets Under Management - Activos bajo gestion de la plataforma |
| **CNV** | Comision Nacional de Valores - Regulador de mercados de capitales de Argentina |
| **PSAV** | Proveedor de Servicios de Activos Virtuales - Entidad registrada ante CNV |
| **SPV** | Special Purpose Vehicle - Vehiculo de proposito especifico para aislar activos |
| **Fideicomiso Financiero** | Vehiculo juridico argentino donde un fiduciante transfiere activos a un fiduciario para beneficio de beneficiarios/inversores |
| **KYC** | Know Your Customer - Proceso de verificacion de identidad del inversor |
| **AML** | Anti-Money Laundering - Prevencion de lavado de activos |
| **UIF** | Unidad de Informacion Financiera - Organismo argentino de prevencion de lavado |
| **Smart Contract** | Contrato autoejectable en blockchain que administra la logica del token |
| **White Paper** | Documento que describe el proyecto, riesgos, retornos esperados y estructura legal |
| **Take Rate** | Porcentaje del valor transaccionado que captura la plataforma como ingreso |
| **Sandbox Regulatorio** | Regimen temporal de la CNV para testear innovaciones financieras bajo supervision |
| **On-ramp** | Mecanismo para convertir moneda fiat en criptomonedas o stablecoins |
| **TVL** | Total Value Locked - Valor total bloqueado en un protocolo DeFi |

### Anexo B: Marco Regulatorio Detallado - Argentina

**Resoluciones CNV relevantes:**
- RG 1069/2025 (junio 2025): Regimen base de tokenizacion de valores negociables
- RG 1080/2025 y 1081/2025 (agosto 2025): Ampliacion del universo de valores admitidos (acciones, ON, CEDEARs)
- RG 1087/2025 (octubre 2025): Ajustes adicionales al regimen
- RG 1089/2025: Extension a activos reales

**Principios del regimen:**
- Inexistencia de dualidad de valores negociables (el token ES el valor, no una copia)
- Principio de equivalencia funcional
- Seguridad, trazabilidad, inmutabilidad, fungibilidad y verificabilidad
- Custodia y administracion por PSAV registrados

**Vigencia:** Sandbox Regulatorio hasta agosto 2026, con posibilidad de extension, modificacion o conversion a regimen permanente.

### Anexo C: Proceso Operativo Detallado

```
FLUJO DEL PROCESO END-TO-END

1. CAPTACION DEL ACTIVO
   |-- Contacto inicial con propietario
   |-- NDA y termsheet preliminar
   |-- Evaluacion de elegibilidad (checklist)

2. VALIDACION DEL MODELO DE NEGOCIO
   |-- Analisis financiero del proyecto subyacente
   |-- Proyeccion de flujos de fondos
   |-- Verificacion de rentabilidad
   |-- Scoring interno del proyecto (A/B/C/D)

3. ANALISIS DEL ACTIVO
   |-- Verificacion de titularidad (registros publicos)
   |-- Informe de dominio (inmuebles)
   |-- Verificacion de gravamenes y embargos
   |-- Due diligence del propietario (antecedentes)

4. DEFINICION DE DERECHOS ECONOMICOS
   |-- Tipo de retorno (renta, apreciacion, fijo, variable)
   |-- Plazo y condiciones de distribucion
   |-- Mecanismo de exit / rescate
   |-- Waterfall de distribucion (prioridades)

5. ESTRUCTURACION LEGAL
   |-- Creacion de fideicomiso financiero
   |-- Designacion de fiduciario
   |-- Redaccion de contrato de fideicomiso
   |-- Elaboracion de white paper / prospecto
   |-- Dictamen legal externo

6. APROBACION REGULATORIA
   |-- Presentacion ante CNV
   |-- Respuesta a observaciones
   |-- Autorizacion de oferta publica

7. CREACION DEL TOKEN
   |-- Despliegue de smart contract
   |-- Auditoria de smart contract
   |-- Configuracion de parametros (supply, precio, vesting)
   |-- Testing en testnet
   |-- Deploy en mainnet

8. COMERCIALIZACION
   |-- Listing en marketplace
   |-- Campana de marketing del proyecto
   |-- Roadshow (proyectos grandes)
   |-- Periodo de suscripcion

9. ONBOARDING DE INVERSORES
   |-- Registro en plataforma
   |-- KYC/AML
   |-- Declaracion jurada de inversor
   |-- Deposito de fondos (fiat o stablecoin)
   |-- Compra de tokens

10. OPERACION CONTINUA
    |-- Distribucion de utilidades (automatica via smart contract)
    |-- Reportes periodicos a inversores
    |-- Auditoria del activo subyacente
    |-- Actualizacion de white paper
    |-- Soporte al inversor
    |-- Mercado secundario

11. EXIT / FINALIZACION
    |-- Venta del activo subyacente
    |-- Distribucion final de fondos
    |-- Burn de tokens
    |-- Cierre del fideicomiso
    |-- Reporte final a inversores y CNV
```

### Anexo D: Benchmarks de la Industria

| Metrica | RealT | Securitize | Reental | Target Plataforma |
|---------|-------|-----------|---------|-------------------|
| Fee de emision | 0.2% | 0.5-2.5% | N/D | 2-3% (incluye mas servicios) |
| Fee sobre distribuciones | 1% | Variable | N/D | 1-1.5% |
| Ticket minimo inversor | USD 50 | USD 500+ | EUR 100 | USD 100 |
| Time to market (proyecto) | 30-60 dias | 60-120 dias | N/D | 60-90 dias |
| Tipos de activos | Real estate | Multi-activo | Real estate | Multi-activo |
| Blockchain | Gnosis Chain | Ethereum/Avalanche | Ethereum | Polygon/Avalanche |
| Jurisdiccion | USA | USA/Global | Espana/LATAM | Argentina/LATAM |

### Anexo E: Fuentes y Referencias

- CNV Argentina - Nuevo Regimen de Tokenizacion: https://www.argentina.gob.ar/noticias/nuevo-regimen-de-tokenizacion
- CNV Argentina - Ampliacion del Regimen: https://www.argentina.gob.ar/noticias/ampliacion-del-regimen-de-tokenizacion-para-valores-negociables-con-cotizacion
- EY Argentina - RG CNV 1069/2025: https://www.ey.com/es_ar/technical/law/ey-law-alerts-argentina/rg-cnv-1069-2025-tokenizacion-valores-negociables
- CoinGecko - 2025 RWA Report: https://assets.coingecko.com/reports/2025/CoinGecko-2025-RWA-Report.pdf
- Canton Network - State of RWA Tokenization 2026: https://www.canton.network/blog/state-of-rwa-tokenization-2026
- DataIntelo - RWA Tokenization Market Report: https://dataintelo.com/report/real-world-asset-rwa-tokenization-market
- Infobae - Tokenizacion de activos: https://www.infobae.com/economia/2025/09/07/tokenizacion-de-activos-como-invertir-desde-usd-50-a-millones-en-arte-inmuebles-propiedades-y-hasta-en-futbolistas/
- Ecosistema Startup - Tokenizacion en LATAM: https://ecosistemastartup.com/tokenizacion-en-latinoamerica-de-activos-estaticos-a-economia-fluida-2/
- RWA.io - RWA Tokenization Pricing: https://www.rwa.io/post/rwa-tokenization-pricing-what-it-costs-in-2025
- iProfesional - Tokenizacion y Real Estate: https://www.iprofesional.com/index.php/tecnologia/442907-inversiones-inmobiliarias-desde-100-dolares-tokenizacion-regulada-amplia-el-real-estate

---

**Fin del Documento**

*Este analisis de negocio fue elaborado con base en informacion publica disponible, investigacion de mercado, benchmarks de la industria y modelado financiero basado en supuestos razonables. Las proyecciones financieras son estimaciones y estan sujetas a variabilidad significativa dependiendo de las condiciones de mercado, regulatorias y de ejecucion. Se recomienda actualizacion trimestral de este documento.*
