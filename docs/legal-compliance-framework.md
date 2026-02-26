# Marco Legal y de Compliance para Plataforma de Tokenizacion de Activos del Mundo Real (RWA)

**Version:** 2.0
**Fecha:** 25 de febrero de 2026
**Clasificacion:** Confidencial - Solo para uso interno y asesoria legal
**Jurisdiccion principal:** Republica Argentina
**Expansion planificada:** America Latina (Brasil, Mexico, Colombia, Chile)

---

**AVISO LEGAL IMPORTANTE:** Este documento constituye un marco de trabajo preliminar y orientativo. NO reemplaza el asesoramiento legal profesional especializado. Antes de implementar cualquiera de las estructuras o procesos aqui descritos, se debe contratar un estudio juridico especializado en derecho fintech, mercado de capitales y tecnologia blockchain. Las regulaciones en esta materia evolucionan rapidamente; toda referencia normativa debe verificarse al momento de su aplicacion.

---

## INDICE GENERAL

1. [Marco Regulatorio Argentino](#1-marco-regulatorio-argentino)
2. [Estructura Legal del Fideicomiso](#2-estructura-legal-del-fideicomiso)
3. [Programa de Compliance KYC/AML](#3-programa-de-compliance-kycaml)
4. [Proteccion al Inversor](#4-proteccion-al-inversor)
5. [Documentacion Legal de la Plataforma](#5-documentacion-legal-de-la-plataforma)
6. [Expansion Internacional LATAM](#6-expansion-internacional-latam)
7. [Smart Contracts y Validez Legal](#7-smart-contracts-y-validez-legal)
8. [Anexos y Modelos](#8-anexos-y-modelos)

---

## 1. MARCO REGULATORIO ARGENTINO

### 1.1 Comision Nacional de Valores (CNV) - Regulacion de Tokenizacion

#### 1.1.1 Contexto Institucional

La Comision Nacional de Valores (CNV) es el organismo rector del mercado de capitales argentino, con facultades de regulacion, fiscalizacion y sancion sobre todos los sujetos y actividades comprendidas en la Ley de Mercado de Capitales N.o 26.831 y sus modificatorias.

En materia de tokenizacion de activos del mundo real (RWA), la CNV ha adoptado un enfoque progresivo que combina la innovacion tecnologica con la proteccion del inversor, estableciendo un regimen regulatorio a traves de un sandbox controlado.

#### 1.1.2 Evolucion Normativa Relevante

| Norma | Fecha | Contenido Principal |
|-------|-------|---------------------|
| RG N.o 994/2024 | Marzo 2024 | Registro de Proveedores de Servicios de Activos Virtuales (PSAV) |
| RG N.o 1058/2025 | Marzo 2025 | Actualizacion del regimen de PSAV y requisitos de inscripcion |
| RG N.o 1069/2025 | Junio 2025 | Marco regulatorio para tokenizacion de valores negociables (RWA) - Primera etapa |
| RG N.o 1080/2025 | Agosto 2025 | Requisitos patrimoniales actualizados para agentes del mercado |
| RG N.o 1081/2025 | Agosto 2025 | Expansion del regimen de tokenizacion a acciones, ON, CEDEARs |

#### 1.1.3 Resolucion General 1069/2025 - Regimen de Tokenizacion (Primera Etapa)

**Ambito de aplicacion:**

La RG 1069/2025, publicada en el Boletin Oficial el 13 de junio de 2025, establece los parametros regulatorios para la representacion digital de valores negociables mediante tecnologia de registros distribuidos (TRD/blockchain). Constituye la primera etapa del regimen de tokenizacion argentino.

**Valores admisibles para tokenizacion (Primera Etapa):**

- Valores representativos de deuda de fideicomisos financieros con oferta publica
- Certificados de participacion de fideicomisos financieros con oferta publica
- Cuotapartes de fondos comunes de inversion cerrados
- Requisito esencial: que el activo subyacente este compuesto principalmente por activos del mundo real (RWA)

**Valores excluidos:**

- Valores negociables Sociales, Verdes, Sustentables (SVS)
- Valores Vinculados a la Sostenibilidad (VS)
- Emisiones bajo regimenes de oferta publica con autorizacion automatica (salvo emisores frecuentes)
- Deuda soberana extranjera (excepto MERCOSUR y Chile)

**Requisitos tecnicos de los tokens:**

Los valores negociables representados digitalmente deben reunir condiciones de:

- **Seguridad:** proteccion contra accesos no autorizados y manipulacion
- **Inmutabilidad:** registro inalterable de transacciones
- **Verificabilidad:** capacidad de auditoria independiente
- **Fungibilidad:** intercambiabilidad entre unidades del mismo tipo
- **Integridad:** consistencia de los datos a lo largo del tiempo
- **Transferibilidad:** posibilidad de cesion entre titulares
- **Trazabilidad:** seguimiento completo del historial de operaciones

**Proceso de autorizacion:**

1. Solicitud simultanea ante la CNV de autorizacion de oferta publica y representacion digital
2. Presentacion de documentacion tecnica sobre la blockchain o TRD utilizada
3. Designacion de PSAV autorizado para comercializacion y custodia digital
4. Aprobacion del prospecto con informacion clara sobre riesgos de la representacion digital

**Rol de los PSAV (Proveedores de Servicios de Activos Virtuales):**

Los PSAV son los responsables de la comercializacion y custodia digital de los valores tokenizados, con las siguientes obligaciones:

- Segregar los activos de clientes del patrimonio propio de la empresa
- Identificar a los inversores mediante estandares tecnologicos adecuados
- Mantener procedimientos auditados de operacion
- Reportar irregularidades a la CNV
- Establecer canales para que los inversores presenten reclamos y resuelvan conflictos

**Convertibilidad:**

Los valores negociables representados digitalmente mantienen el derecho irrestricto del inversor a solicitar la conversion a representacion tradicional (escritural o cartular) en cualquier momento. Los valores permanecen "irrestrictamente reemplazables" a solicitud del inversor.

#### 1.1.4 RG 1081/2025 - Expansion del Regimen (Segunda Etapa)

La segunda etapa amplio el universo de valores tokenizables a:

- **Acciones** (incluyendo acciones con doble listado)
- **Obligaciones negociables** (bonos corporativos)
- **CEDEARs** (certificados de deposito argentinos de valores extranjeros)
- Mantenimiento de todos los valores de la primera etapa

Principios rectores incorporados:

- **Neutralidad tecnologica:** sin preferencia por blockchain o protocolo especifico
- **Equivalencia funcional:** los derechos del tenedor digital son identicos al tenedor tradicional

Modificaciones operativas relevantes:

- Los agentes de liquidacion y compensacion ahora pueden actuar como titulares registrados de activos tokenizados
- Ciertos PSAV pueden incorporarse como depositantes al depositario central de valores

#### 1.1.5 Sandbox Regulatorio de la CNV

**Caracteristicas del sandbox argentino:**

A diferencia de sandboxes en otras jurisdicciones (como el de la FCA britanica), el sandbox argentino no opera como un mecanismo de evaluacion caso por caso con protocolo de prueba individualizado. En su lugar, establece una **limitacion temporal** que permite evaluar el impacto inicial de la tokenizacion en el mercado.

**Vigencia:** El sandbox permanece activo hasta el **21 de agosto de 2026**.

**Reglas del sandbox:**

- Durante la vigencia, se pueden autorizar nuevas emisiones tokenizadas
- Una vez finalizado el periodo, no se admitiran nuevas emisiones bajo este regimen sin evaluacion previa de la CNV
- Las emisiones autorizadas durante el sandbox mantienen su validez
- Si una emision autorizada no se tokeniza dentro de los 2 anos, queda excluida del regimen
- La CNV evaluara la continuidad, modificacion o ampliacion del regimen al cierre del sandbox

**Implicancias para la plataforma:**

- **URGENCIA:** La ventana del sandbox cierra en agosto de 2026. Cualquier emision que se desee tokenizar bajo este regimen debe estar autorizada antes de esa fecha.
- Se recomienda iniciar tramites de autorizacion a la brevedad, considerando los plazos administrativos de la CNV.
- Mantener comunicacion activa con la CNV para anticipar cambios regulatorios post-sandbox.
- Se esperan cambios regulatorios adicionales potencialmente a partir de abril de 2026, posiblemente del Banco Central (BCRA).

### 1.2 Oferta Publica vs. Oferta Privada

#### 1.2.1 Oferta Publica

**Definicion (Art. 2, Ley 26.831):** Invitacion que se hace a personas en general o a sectores o grupos determinados para realizar cualquier acto juridico con valores negociables, efectuada por los emisores o por organizaciones unipersonales o sociedades dedicadas en forma exclusiva o parcial al comercio de aquellos, por medio de ofrecimientos personales, publicaciones periodicas, transmisiones radiofonicas, de television, proyecciones cinematograficas, publicaciones en internet u otros medios de difusion.

**Requisitos principales:**

- Autorizacion previa de la CNV
- Prospecto de emision completo y aprobado
- Calificacion de riesgo (cuando aplique)
- Estados contables auditados
- Designacion de agentes colocadores autorizados
- Cumplimiento continuo del regimen informativo de la CNV

**Ventajas para la plataforma:**

- Acceso a un universo amplio de inversores (incluyendo minoristas)
- Mayor liquidez potencial
- Marco regulatorio claro y proteccion legal robusta
- Habilitacion para tokenizacion bajo RG 1069/2025 y 1081/2025

**Desventajas:**

- Costos regulatorios significativos
- Tiempos de autorizacion prolongados
- Obligaciones informativas continuas
- Menor flexibilidad estructural

#### 1.2.2 Oferta Privada

**Definicion:** Ofrecimiento de valores negociables dirigido exclusivamente a inversores calificados, sin recurrir a medios de difusion masiva.

**Marco legal:**

- No requiere autorizacion previa de la CNV
- Limitada a inversores calificados conforme la definicion de la CNV
- Sin obligacion de prospecto publico (aunque se recomienda memorandum informativo privado)
- Menor carga regulatoria

**Inversores calificados (segun normativa CNV):**

- Estado nacional, provincial, municipal y sus entidades
- Organismos internacionales y entidades financieras
- Fondos comunes de inversion, fideicomisos financieros y otros vehiculos de inversion colectiva
- Personas humanas o juridicas con patrimonio neto superior a UVA equivalente (se actualiza periodicamente)
- Personas humanas que acrediten conocimientos y experiencia en mercado de capitales

**Consideraciones para la plataforma:**

- La oferta privada **NO esta comprendida** en el regimen de tokenizacion de la RG 1069/2025 (que requiere oferta publica)
- Si se opera exclusivamente en oferta privada, la tokenizacion se realizaria fuera del marco del sandbox de la CNV
- Existe riesgo regulatorio de que la CNV considere que la comercializacion a traves de una plataforma digital constituye de facto una oferta publica
- Se recomienda **extrema cautela** y consulta previa con la CNV si se pretende operar en regimen de oferta privada con tokens

#### 1.2.3 Estrategia Recomendada

Para la plataforma de tokenizacion RWA, se recomienda una **estrategia dual:**

1. **Fase inicial:** Oferta publica bajo el sandbox de la CNV (RG 1069/2025) para fideicomisos financieros con RWA como activo subyacente. Esto brinda legitimidad regulatoria y acceso al mercado minorista.

2. **Operaciones complementarias:** Oferta privada a inversores calificados para estructuras que no encuadren en el sandbox (por ejemplo, derechos economicos sobre jugadores de futbol u otros activos no tradicionales), con estricto cumplimiento de las limitaciones de la oferta privada.

3. **Post-sandbox:** Evaluacion de la regulacion definitiva para ajustar la estrategia.

### 1.3 Ley de Mercado de Capitales N.o 26.831

#### 1.3.1 Disposiciones Clave para la Plataforma

**Definicion de valor negociable (Art. 2):** Titulos valores emitidos tanto en forma cartular como escritural, los que incorporan derechos creditorios, derechos de participacion en sociedades o un derecho de credito contra una entidad colectiva, y los contratos de futuros, opciones y derivados. Asimismo, se consideran valores negociables los cheques de pago diferido, los certificados de deposito de plazo fijo admisibles, las facturas de credito, y otros instrumentos y operaciones que la CNV autorice.

**Relevancia:** Los tokens que representan derechos economicos sobre activos reales pueden encuadrar como valores negociables segun esta definicion, lo que los somete a la jurisdiccion de la CNV.

**Obligaciones del emisor:**

- Suministrar informacion al publico en forma veraz, suficiente y oportuna (Art. 62)
- Responsabilidad por la informacion contenida en prospectos (Art. 63)
- Mantenimiento de libros y registros (Art. 64)
- Sujecion al regimen de oferta publica (Titulo II)

**Regimen sancionatorio:**

- Apercibimiento
- Multas (hasta 5 veces el monto de la emision o la operacion)
- Inhabilitacion temporal o definitiva
- Suspension o cancelacion de la autorizacion de oferta publica

### 1.4 Regimen Impositivo Aplicable a Tokens

#### 1.4.1 Impuesto a las Ganancias

**Personas humanas residentes:**

- Las rentas derivadas de la enajenacion de criptoactivos/tokens constituyen ganancias gravadas
- **Alicuota cedular:**
  - 5% para enajenaciones en pesos argentinos y sin clausula de ajuste
  - 15% para enajenaciones en moneda extranjera o con clausula de ajuste
- Base imponible: diferencia entre precio de venta y costo de adquisicion actualizado

**Personas juridicas:**

- Las ganancias por tokens se incluyen en el resultado impositivo general
- Alicuotas progresivas del 25% al 35% segun escala

**Retenciones en la fuente:**

- La plataforma, como intermediaria, podria tener obligaciones de retencion segun el regimen que determine ARCA (ex AFIP)
- Consultar regimen especifico para operaciones con activos digitales

**Distribucion de rendimientos del fideicomiso:**

- Los rendimientos distribuidos a los beneficiarios tributan segun su naturaleza (renta financiera, alquiler, etc.)
- El fideicomiso financiero con oferta publica tiene tratamiento especifico bajo la Ley de Impuesto a las Ganancias

#### 1.4.2 Impuesto al Valor Agregado (IVA)

**Enajenacion de tokens:**

- La venta de tokens/criptoactivos no esta gravada por IVA, al no encuadrar como "venta de cosas muebles" en los terminos de la ley
- Los criptoactivos, al ser bienes digitales intangibles, no se asimilan a cosas muebles

**Servicios de intermediacion:**

- La prestacion del servicio de intermediacion en la compraventa de tokens (comisiones de la plataforma) **SI esta gravada por IVA**
- Alicuota general: 21%
- Base imponible: comision o spread cobrado por la plataforma

**Servicios profesionales y tecnologicos:**

- Los servicios de desarrollo, mantenimiento y auditoria de smart contracts estan gravados por IVA
- Los servicios de administracion fiduciaria estan gravados por IVA

#### 1.4.3 Impuesto sobre los Bienes Personales

**Gravabilidad:**

- Los criptoactivos se encuentran gravados conforme el inciso j) del articulo 19 de la Ley N.o 23.966
- Deben declararse al 31 de diciembre de cada ano

**Valuacion:**

- Costo de adquisicion, incrementado por intereses, actualizaciones y diferencias de cambio devengadas hasta el 31/12
- No existe cotizacion de mercado oficial para todos los tokens, lo que genera desafios de valuacion

**Alicuotas:**

- Sujetas al regimen general de Bienes Personales (alicuotas progresivas segun patrimonio total)
- Se aplican las reformas y moratorias vigentes al momento de la liquidacion

**Responsabilidad sustituta:**

- El fiduciario del fideicomiso financiero actua como responsable sustituto del impuesto sobre los bienes fideicometidos
- Evaluar si esta responsabilidad se extiende a los tokens que representan certificados de participacion

#### 1.4.4 Impuesto sobre los Ingresos Brutos (Provincial)

- Varia segun jurisdiccion provincial
- La actividad de intermediacion financiera y la administracion de fideicomisos pueden estar gravadas
- Evaluar adhesion al Convenio Multilateral si se opera en multiples provincias
- Consultar regimenes de retencion/percepcion provinciales aplicables

#### 1.4.5 Impuesto a los Debitos y Creditos Bancarios

- Alicuota general: 0,6% por cada debito y credito bancario
- Aplicable a movimientos en cuentas bancarias de la plataforma y del fideicomiso
- Evaluar posibilidad de computo como pago a cuenta de Ganancias

#### 1.4.6 Recomendaciones Tributarias

1. Obtener dictamen profesional tributario antes del lanzamiento
2. Implementar sistema de tracking fiscal para todas las operaciones con tokens
3. Generar informes fiscales automatizados para inversores (similar a los informes de brokers)
4. Monitorear cambios en la normativa tributaria aplicable a criptoactivos (area en constante evolucion)
5. Evaluar convenios para evitar la doble imposicion internacional ante la expansion LATAM

---

## 2. ESTRUCTURA LEGAL DEL FIDEICOMISO

### 2.1 Fideicomiso Financiero bajo el Codigo Civil y Comercial

#### 2.1.1 Marco Normativo

El contrato de fideicomiso se encuentra regulado en el Capitulo 30 (articulos 1666 a 1700) y el dominio fiduciario en el Capitulo 31 (articulos 1701 a 1707) del Codigo Civil y Comercial de la Nacion (Ley 26.994).

**Definicion (Art. 1666 CCyCN):**

> "Hay contrato de fideicomiso cuando una parte, llamada fiduciante, transmite o se compromete a transmitir la propiedad de bienes a otra persona denominada fiduciario, quien se obliga a ejercerla en beneficio de otra llamada beneficiario, que se designa en el contrato, y a transmitirla al cumplimiento de un plazo o condicion al fideicomisario."

**Fideicomiso financiero (Art. 1691 CCyCN):**

> "Fideicomiso financiero es el contrato de fideicomiso sujeto a las reglas precedentes, en el cual el fiduciario es una entidad financiera o una sociedad especialmente autorizada por el organismo de contralor de los mercados de valores para actuar como fiduciario financiero, y beneficiarios son los titulares de los titulos valores garantizados con los bienes transmitidos."

#### 2.1.2 Requisitos Esenciales del Contrato (Art. 1667 CCyCN)

El contrato de fideicomiso debe contener obligatoriamente:

1. **Individualizacion de los bienes objeto del contrato.** En caso de no resultar posible tal individualizacion a la fecha de la celebracion del fideicomiso, constara la descripcion de los requisitos y caracteristicas que deberan reunir los bienes.

2. **Determinacion del modo en que otros bienes pueden ser incorporados al fideicomiso,** en su caso.

3. **El plazo o condicion a que se sujeta la propiedad fiduciaria.** El plazo maximo es de treinta (30) anos, excepto que el beneficiario sea una persona incapaz o con capacidad restringida, en cuyo caso podra durar hasta el cese de la incapacidad o de la restriccion a su capacidad.

4. **La identificacion del beneficiario,** o la manera de determinarlo conforme con el articulo 1671.

5. **El destino de los bienes a la finalizacion del fideicomiso,** con indicacion del fideicomisario a quien deben transmitirse o la manera de determinarlo conforme con el articulo 1672.

6. **Los derechos y obligaciones del fiduciario** y el modo de sustituirlo si cesare.

### 2.2 Roles en el Fideicomiso para Tokenizacion RWA

#### 2.2.1 Fiduciante (Originador)

**Definicion:** Persona humana o juridica que transmite la propiedad de los bienes al patrimonio fiduciario.

**En el contexto RWA:**

- Propietario del inmueble que transfiere derechos economicos
- Empresa que aporta flujos de ingresos futuros
- Club o intermediario que cede derechos economicos sobre futbolistas
- Originador de carteras de credito o instrumentos de deuda

**Obligaciones principales:**

- Transferir efectivamente los bienes al patrimonio fiduciario
- Garantizar la legitimidad de los bienes transferidos
- Proporcionar informacion veraz sobre los activos
- Cumplir con las obligaciones fiscales derivadas de la transferencia
- Colaborar con el fiduciario en la gestion

**Derechos:**

- Puede ser designado como beneficiario o fideicomisario
- Puede solicitar la remocion judicial del fiduciario por incumplimiento
- Puede designar fideicomisario sustituto

#### 2.2.2 Fiduciario (Administrador)

**Definicion:** Persona humana o juridica que recibe los bienes en propiedad fiduciaria y se obliga a administrarlos en beneficio de los beneficiarios.

**Requisitos para fideicomiso financiero:**

- Debe ser una **entidad financiera** autorizada por el BCRA, o
- Una **sociedad especialmente autorizada** por la CNV para actuar como fiduciario financiero
- Inscripcion como agente de administracion de productos de inversion colectiva ante la CNV

**Obligaciones del fiduciario (Art. 1674 CCyCN):**

- Cumplir las obligaciones impuestas por la ley y el contrato con la prudencia y diligencia del buen hombre de negocios que actua sobre la base de la confianza depositada en el
- Rendir cuentas (Art. 1675): con periodicidad no mayor a un ano
- No adquirir para si los bienes fideicomitidos (Art. 1676)
- Contratar seguros sobre los bienes fideicomitidos (Art. 1685)

**Responsabilidades especificas en tokenizacion RWA:**

- Verificar la correcta emision de tokens correspondientes a los certificados de participacion o valores de deuda
- Supervisar la distribucion de rendimientos a traves de smart contracts o mecanismos tradicionales
- Mantener la correspondencia entre tokens emitidos y derechos subyacentes
- Reportar a la CNV conforme el regimen informativo aplicable
- Custodiar la documentacion respaldatoria de los activos subyacentes

#### 2.2.3 Beneficiario (Inversor/Tenedor del Token)

**Definicion (Art. 1671 CCyCN):** Persona humana o juridica que recibe los beneficios del fideicomiso. Puede ser designada en el contrato o determinable segun los parametros establecidos.

**En el contexto de tokenizacion:**

- Es el inversor que adquiere tokens representativos de certificados de participacion o valores de deuda del fideicomiso
- Sus derechos estan determinados por la clase de titulo que represente el token (deuda vs. participacion)

**Derechos del beneficiario:**

- Percibir los rendimientos conforme las condiciones de emision
- Acceder a la informacion del fideicomiso
- Solicitar rendicion de cuentas
- Transferir sus tokens (y con ello, sus derechos de beneficiario)
- Solicitar la remocion del fiduciario por causa justificada
- Solicitar la conversion del token a representacion tradicional

#### 2.2.4 Fideicomisario

**Definicion (Art. 1672 CCyCN):** Persona a quien se transmitiran los bienes al cumplimiento del plazo o condicion que extingue el fideicomiso.

**En el contexto RWA:**

- Generalmente es el fiduciante original (recupera el remanente)
- Puede ser el conjunto de beneficiarios (reparto proporcional del patrimonio residual)
- Se determina en el contrato de fideicomiso

### 2.3 Separacion Patrimonial - Proteccion ante Quiebra

#### 2.3.1 Principio Fundamental

**Art. 1685 CCyCN - Patrimonio separado:**

> "Los bienes fideicomitidos constituyen un patrimonio separado del patrimonio del fiduciario, del fiduciante, del beneficiario y del fideicomisario."

Esta separacion patrimonial es el **pilar juridico fundamental** de la estructura de tokenizacion RWA.

#### 2.3.2 Protecciones Especificas

**Proteccion ante acreedores del fiduciante:**

- Los bienes transferidos al fideicomiso salen del patrimonio del fiduciante
- Los acreedores del fiduciante no pueden agredir los bienes fideicomitidos
- Excepcion: accion de fraude (Art. 338 CCyCN) si la transferencia fue en perjuicio de acreedores

**Proteccion ante acreedores del fiduciario:**

- El patrimonio fiduciario no responde por las deudas propias del fiduciario
- Los acreedores del fiduciario no pueden ejecutar los bienes fideicomitidos

**Proteccion ante quiebra:**

- Si el fiduciante quiebra: los bienes en fideicomiso no integran la masa concursal
- Si el fiduciario quiebra: los bienes fideicomitidos no integran su masa concursal
- Los tenedores de tokens (beneficiarios) mantienen sus derechos intactos

**Limites de la proteccion:**

- Los bienes del fideicomiso SI responden por las obligaciones contraidas en la ejecucion del fideicomiso (Art. 1687)
- La insuficiencia de los bienes fideicomitidos para atender esas obligaciones no da lugar a la declaracion de quiebra del fideicomiso (Art. 1687, segundo parrafo)
- En tal caso, se produce la liquidacion del patrimonio fiduciario

#### 2.3.3 Importancia para el Inversor en Tokens

Esta estructura ofrece al inversor:

1. **Aislamiento del riesgo del originador:** Si el desarrollador inmobiliario quiebra, los inmuebles en fideicomiso estan protegidos
2. **Aislamiento del riesgo del administrador:** Si el fiduciario entra en dificultades, los activos estan segregados
3. **Aislamiento del riesgo de la plataforma:** Los activos del fideicomiso son independientes de la plataforma de tokenizacion
4. **Transparencia:** El patrimonio fiduciario tiene contabilidad separada y auditada

### 2.4 SPV para Operaciones Internacionales

#### 2.4.1 Necesidad del SPV

Para operaciones con inversores internacionales o activos ubicados en multiples jurisdicciones, puede ser necesario constituir un Special Purpose Vehicle (SPV) complementario al fideicomiso argentino.

**Escenarios que requieren SPV:**

- Inversores no residentes que no pueden participar directamente en fideicomisos argentinos
- Activos ubicados fuera de Argentina
- Necesidad de emitir tokens en blockchains con jurisdiccion offshore
- Optimizacion de estructura impositiva internacional
- Cumplimiento de regulaciones de multiples jurisdicciones

#### 2.4.2 Estructuras Recomendadas

**Opcion A: SPV en Uruguay**

- Sociedad Anonima o SAS uruguaya
- Ventajas: proximidad, tratados bilaterales con Argentina, marco regulatorio estable
- El SPV actua como fiduciante o vehiculo intermedio
- Tributacion favorable para rentas de fuente extranjera

**Opcion B: SPV en Islas Caiman o BVI**

- Estructuras tradicionales para securitizacion internacional
- Mayor aceptacion por inversores institucionales internacionales
- Costos de constitucion y mantenimiento elevados
- Consideraciones de sustancia economica

**Opcion C: SPV en Delaware (EE.UU.)**

- LLC o Corporation
- Util si se buscan inversores estadounidenses (con cumplimiento SEC)
- Marco legal muy desarrollado para securitizacion
- Implicancias tributarias complejas (FATCA, withholding tax)

#### 2.4.3 Estructura Internacional Recomendada

```
Inversor Internacional
        |
        v
  [SPV Offshore]
        |
        v
  [Fideicomiso Financiero Argentino (CNV)]
        |
        v
  [Activo del Mundo Real en Argentina]
```

El SPV offshore suscribe certificados de participacion o valores de deuda del fideicomiso argentino. Los tokens se emiten a nivel del SPV, y el SPV canaliza los fondos hacia y desde el fideicomiso.

### 2.5 Template de Estructura - Proyecto Inmobiliario Tipo

#### 2.5.1 Descripcion del Caso Modelo

**Proyecto:** Edificio de departamentos para renta en Ciudad Autonoma de Buenos Aires
**Valor del activo:** USD 2.000.000 (equivalente)
**Tokens a emitir:** 2.000 tokens (cada token = USD 1.000 de valor nominal)
**Rendimiento esperado:** Alquileres mensuales + apreciacion del activo
**Plazo del fideicomiso:** 10 anos (con opcion de extension por 5 anos)

#### 2.5.2 Estructura Legal

```
ESTRUCTURA LEGAL - PROYECTO INMOBILIARIO TOKENIZADO

[FIDUCIANTE/ORIGINADOR]
  Desarrollador inmobiliario SA
  - Transfiere inmueble al fideicomiso
  - Puede actuar como administrador operativo
        |
        v
[FIDEICOMISO FINANCIERO "Nombre del Proyecto"]
  Fiduciario: Entidad autorizada por CNV
  Patrimonio fiduciario: Inmueble + rentas
  Contabilidad separada y auditada
        |
        +---> [VALORES DE DEUDA]
        |       Clase A - Senior
        |       Prioridad de cobro
        |       Tasa fija + variable
        |       Token Serie A
        |
        +---> [CERTIFICADOS DE PARTICIPACION]
                Clase B - Subordinada
                Rendimiento residual
                Mayor riesgo / Mayor retorno
                Token Serie B
        |
        v
[PLATAFORMA DE TOKENIZACION]
  PSAV registrado ante CNV
  Comercializacion y custodia digital
  KYC/AML de inversores
  Mercado secundario
        |
        v
[INVERSORES / BENEFICIARIOS]
  Tenedores de tokens
  Reciben rendimientos periodicos
  Pueden negociar en mercado secundario
```

#### 2.5.3 Flujo de Fondos

1. **Colocacion:** Inversores adquieren tokens a traves de la plataforma -> Fondos ingresan al fideicomiso -> Fideicomiso adquiere/recibe el inmueble
2. **Operacion:** Inmueble genera ingresos por alquiler -> Fiduciario cobra y administra -> Distribucion periodica:
   - Primero: gastos de administracion, impuestos, seguros, mantenimiento
   - Segundo: pago de valores de deuda (Clase A)
   - Tercero: distribucion a certificados de participacion (Clase B)
3. **Distribucion via smart contract:** El fiduciario instruye la distribucion -> Smart contract ejecuta transferencias proporcionales a wallets de los tenedores
4. **Liquidacion (al vencimiento):** Venta del inmueble -> Pago preferente Clase A -> Distribucion residual Clase B -> Extincion del fideicomiso

#### 2.5.4 Documentacion Necesaria para el Proyecto Tipo

| Documento | Responsable | Prioridad |
|-----------|-------------|-----------|
| Contrato de fideicomiso | Estudio juridico + Fiduciario | Critica |
| Prospecto de emision | Estudio juridico + CNV | Critica |
| Escritura de transferencia del inmueble | Escribano publico | Critica |
| Tasacion independiente del inmueble | Tasador matriculado | Critica |
| Calificacion de riesgo | Calificadora autorizada por CNV | Requerida |
| Contrato de administracion operativa | Estudio juridico | Necesaria |
| Polizas de seguro | Compania de seguros | Critica |
| Auditoria de smart contracts | Empresa especializada | Altamente recomendada |
| White paper tecnico | Equipo tecnico + Legal | Necesaria |
| Informe de due diligence ambiental | Consultora ambiental | Recomendada |

---

## 3. PROGRAMA DE COMPLIANCE KYC/AML

### 3.1 Marco Normativo Anti-Lavado

#### 3.1.1 Legislacion Principal

- **Ley 25.246** (modificada por Ley 26.683 y Ley 27.739): Encubrimiento y lavado de activos de origen delictivo. Crea la UIF.
- **Ley 27.739** (marzo 2024): Incorpora a los Proveedores de Servicios de Activos Virtuales (PSAV) como sujetos obligados ante la UIF.
- **Decreto 918/2012:** Reglamentacion de la Ley 25.246.
- **Resoluciones UIF:** Marco reglamentario especifico para cada tipo de sujeto obligado.

#### 3.1.2 La Plataforma como Sujeto Obligado

**Clasificacion del sujeto obligado:**

La plataforma de tokenizacion RWA, en tanto opera como PSAV y/o como intermediario en la comercializacion de valores negociables, esta sujeta a las obligaciones de la Ley 25.246 en multiples categorias:

1. **Como PSAV:** Conforme Art. 20, inc. 22 de la Ley 25.246 (incorporado por Ley 27.739)
2. **Como agente del mercado de capitales:** Si registrada ante la CNV, conforme Art. 20, inc. 4
3. **El fiduciario financiero:** Sujeto obligado conforme Art. 20, inc. 4

**Obligacion de registro ante la UIF:**

- Inscripcion obligatoria ante la UIF como sujeto obligado
- Designacion de Oficial de Cumplimiento (requisito excluyente)
- Presentacion del manual de prevencion de lavado de activos y financiamiento del terrorismo (LA/FT/FP)

### 3.2 Resolucion UIF 49/2024 - Regimen para PSAV

#### 3.2.1 Ambito de Aplicacion

La Resolucion UIF 49/2024 establece los requisitos minimos que los PSAV deben implementar para gestionar los riesgos de LA/FT/FP, en cumplimiento de la incorporacion de los PSAV como sujetos obligados a traves de la Ley 27.739 de marzo de 2024. Define como PSAV a toda persona humana o juridica que, como actividad comercial, realice una o mas de las siguientes actividades:

- Intercambio entre activos virtuales y monedas de curso legal
- Intercambio entre una o mas formas de activos virtuales
- Transferencia de activos virtuales
- Custodia y/o administracion de activos virtuales o instrumentos que permitan el control sobre activos virtuales
- Prestacion de servicios financieros relacionados con la oferta o venta de activos virtuales

#### 3.2.2 Obligaciones Principales

**Sistema de prevencion LA/FT/FP:**

- Implementar politicas, procedimientos y controles documentados para la identificacion, evaluacion, monitoreo, administracion y mitigacion de riesgos de LA/FT/FP
- Designar un Oficial de Cumplimiento con nivel gerencial e independencia funcional
- Capacitacion anual obligatoria a todo el personal
- Evaluacion de riesgo institucional (autoevaluacion) con actualizacion anual
- Programa de monitoreo continuo de operaciones

### 3.3 Resolucion UIF 30-E/2017 y Modificatorias

#### 3.3.1 Contexto

La Resolucion UIF 30-E/2017, emitida el 16 de junio de 2017, establecio los lineamientos minimos para la gestion de riesgos de LA/FT que las entidades financieras sujetas a la Ley 21.526 y las entidades cambiarias sujetas a la Ley 18.924 deben adoptar. Si bien esta resolucion precede a la inclusion de los PSAV como sujetos obligados, sus principios y estructura sirven como modelo complementario para el programa de compliance de la plataforma.

#### 3.3.2 Principios Aplicables

- Enfoque basado en riesgo para la gestion de LA/FT
- Identificacion y verificacion de la identidad del cliente
- Conocimiento del cliente (perfil transaccional, actividad economica, origen de fondos)
- Monitoreo continuo de la relacion comercial
- Conservacion de registros y documentacion
- Reporte de operaciones sospechosas

### 3.4 Niveles de Debida Diligencia

#### 3.4.1 Debida Diligencia Simplificada (DDS)

**Aplicable cuando:**

- Operaciones de bajo monto (por debajo de umbrales establecidos)
- Clientes de bajo riesgo segun la matriz de riesgo institucional
- Relaciones comerciales de naturaleza simple y transparente

**Requisitos minimos:**

- Identificacion basica: nombre completo, DNI/CUIT/CUIL, fecha de nacimiento, nacionalidad
- Domicilio real declarado
- Verificacion de identidad por medios digitales validados (biometria, RENAPER)
- Declaracion jurada de origen de fondos simplificada

**Umbrales sugeridos (a validar con normativa vigente):**

- Operaciones individuales menores a ARS equivalente a USD 1.000
- Saldo acumulado mensual menor a ARS equivalente a USD 5.000

#### 3.4.2 Debida Diligencia Estandar (DDE)

**Aplicable a:**

- Todos los clientes que superen los umbrales de DDS
- Operaciones habituales de la plataforma
- Inversores minoristas regulares

**Requisitos:**

- Todo lo requerido en DDS, mas:
- Verificacion documental de identidad (DNI, pasaporte o documento equivalente)
- Comprobante de domicilio (no mayor a 3 meses)
- Declaracion jurada de origen y licitud de fondos detallada
- Perfil transaccional esperado (monto y frecuencia de inversiones)
- Identificacion del beneficiario final (si aplica, para personas juridicas)
- Verificacion de actividad economica declarada
- Documentacion respaldatoria de ingresos
- Screening contra listas de sanciones internacionales (ONU, OFAC, UE)
- Screening PEP (ver seccion 3.5)
- Para personas juridicas: estatuto, acta de designacion de autoridades, CUIT, estados contables

#### 3.4.3 Debida Diligencia Reforzada (DDR)

**Aplicable cuando:**

- Cliente identificado como PEP o relacionado con PEP
- Operaciones que superen umbrales elevados
- Clientes de jurisdicciones de alto riesgo (segun listas GAFI/UIF)
- Operaciones complejas o inusuales sin justificacion economica aparente
- Relaciones de corresponsalia o con otros PSAV
- Cualquier situacion que eleve el nivel de riesgo segun la matriz institucional

**Requisitos adicionales:**

- Todo lo requerido en DDE, mas:
- Aprobacion de la relacion comercial por la alta gerencia
- Origen de patrimonio documentado (no solo de fondos)
- Verificacion independiente de la informacion proporcionada
- Monitoreo continuo intensificado de transacciones
- Revisiones periodicas del perfil (minimo cada 6 meses)
- Documentacion detallada del analisis de riesgo
- Para PEP: declaracion jurada de cargos publicos actuales y pasados (ultimos 2 a 5 anos segun categoria)

### 3.5 Screening PEP (Personas Expuestas Politicamente)

#### 3.5.1 Definicion de PEP

Conforme la normativa argentina vigente (Decreto 895/2016 y Resolucion UIF 134/2018), se consideran PEP las siguientes categorias:

**PEP Nacional:**

- Presidente y Vicepresidente de la Nacion
- Senadores y Diputados de la Nacion
- Miembros de la Corte Suprema de Justicia
- Ministros, Secretarios y Subsecretarios del Poder Ejecutivo Nacional
- Interventores federales
- Gobernadores, Vicegobernadores, legisladores provinciales
- Intendentes y concejales
- Jueces y fiscales federales y nacionales
- Miembros del Ministerio Publico
- Directores y sindicos de empresas del Estado
- Titulares de entes reguladores y autarquicos
- Personal de las Fuerzas Armadas y de Seguridad con jerarquia de oficial superior o equivalente
- Embajadores y consules
- Autoridades de partidos politicos
- Autoridades de organizaciones sindicales y empresariales con actuacion significativa

**PEP Extranjero:**

- Jefes de Estado, de Gobierno y altos funcionarios equivalentes de paises extranjeros
- Funcionarios de organizaciones internacionales con rango equivalente

**PEP por vinculacion familiar o cercana:**

- Conyuge o conviviente
- Padres, hermanos, hijos, suegros, yernos, nueras, cunados
- Personas juridicas donde el PEP tenga participacion significativa
- Personas estrechamente asociadas por razones profesionales, comerciales o de amistad

#### 3.5.2 Procedimiento de Screening

1. **Al onboarding:** Consulta obligatoria contra bases de datos PEP (nacionales e internacionales)
2. **Periodicamente:** Re-screening al menos cada 6 meses de toda la base de clientes
3. **Ante actualizacion de datos:** Nuevo screening cada vez que el cliente modifique informacion
4. **Bases de datos recomendadas:**
   - Base de PEP de la UIF
   - Listas de sanciones ONU (Resoluciones del Consejo de Seguridad)
   - Lista OFAC (SDN List)
   - Listas de la Union Europea
   - Bases comerciales especializadas (World-Check, Dow Jones, etc.)
5. **Resultado positivo (match):** Escalar inmediatamente al Oficial de Cumplimiento para aplicacion de DDR

### 3.6 Monitoreo de Transacciones y Umbrales de Reporte

#### 3.6.1 Sistema de Monitoreo

**Requisitos del sistema:**

- Monitoreo en tiempo real (o cuasi-tiempo real) de todas las transacciones
- Alertas automaticas basadas en reglas predefinidas
- Capacidad de analisis de patrones y comportamientos atipicos
- Registro y trazabilidad completa de todas las operaciones
- Generacion automatica de reportes para el Oficial de Cumplimiento

**Reglas de alerta sugeridas (a calibrar con la normativa vigente):**

| Tipo de Alerta | Criterio | Accion |
|----------------|----------|--------|
| Monto individual elevado | Operacion individual superior a ARS equivalente a USD 10.000 | Revision manual |
| Acumulacion | Operaciones acumuladas en 30 dias superiores a ARS equivalente a USD 50.000 | Revision manual |
| Fraccionamiento (structuring) | Multiples operaciones justo por debajo de umbrales de reporte | Alerta automatica |
| Inconsistencia de perfil | Operacion que excede 3x el perfil transaccional declarado | Revision manual |
| PEP | Cualquier operacion de un PEP confirmado | Revision manual |
| Jurisdiccion de riesgo | Fondos provenientes de o destinados a jurisdicciones GAFI de alto riesgo | Alerta inmediata |
| Velocidad inusual | Compra y venta rapida de tokens sin logica economica aparente | Revision manual |
| Concentracion | Un inversor adquiere mas del 10% de una emision | Revision manual |

#### 3.6.2 Umbrales de Reporte Sistematico

**Reportes a la UIF (Art. 20 bis, Ley 25.246):**

- Operaciones realizadas por sujetos obligados que superen el monto minimo establecido por la UIF (actualmente ARS equivalente segun actualizacion vigente)
- Se reportan sistematicamente, independientemente de si son sospechosas o no

**Nota importante:** Los umbrales se actualizan periodicamente por la UIF. La plataforma debe implementar un mecanismo de actualizacion automatica de umbrales conforme las resoluciones vigentes.

### 3.7 Reporte de Operacion Sospechosa (ROS)

#### 3.7.1 Obligacion de Reporte

**Que es un ROS:**

El Reporte de Operacion Sospechosa es la comunicacion obligatoria que los sujetos obligados deben realizar a la UIF cuando detecten operaciones inusuales, sospechosas, o que presenten indicios de estar vinculadas al lavado de activos, financiamiento del terrorismo o financiamiento de la proliferacion de armas de destruccion masiva.

**Plazo de presentacion:**

- **Lavado de activos:** Dentro de los 30 dias corridos desde que la operacion fue realizada o tentada, o desde que se tomo conocimiento de su caracter sospechoso
- **Financiamiento del terrorismo:** Dentro de las 48 horas habiles

**Canal de presentacion:**

- A traves del sistema informatico de la UIF (portal web oficial)
- Firmado por el Oficial de Cumplimiento

#### 3.7.2 Indicadores de Sospecha para Plataformas de Tokenizacion

**Indicadores transaccionales:**

- Compra de tokens por montos significativos sin justificacion de ingresos
- Compra y venta rapida de tokens con aparente perdida economica
- Utilizar multiples cuentas o identidades para adquirir tokens
- Transferencia de tokens a wallets no custodiadas inmediatamente despues de la compra
- Solicitud de retiro de rendimientos a cuentas bancarias de terceros

**Indicadores de identificacion:**

- Documentacion falsa o adulterada
- Negativa a proporcionar informacion requerida en el proceso de KYC
- Datos de contacto inconsistentes o no verificables
- Vinculacion con personas o entidades en listas de sanciones

**Indicadores operativos:**

- Inversores que realizan operaciones sin aparente logica economica
- Solicitudes de estructuracion compleja sin justificacion
- Presion para acelerar procesos omitiendo controles
- Patrones de inversion identicos entre cuentas aparentemente no relacionadas

#### 3.7.3 Confidencialidad del ROS

- El ROS es **estrictamente confidencial**
- Queda prohibido alertar al cliente sobre la existencia del reporte (tipping off)
- Solo el Oficial de Cumplimiento y personal autorizado pueden acceder a la informacion del ROS
- Sancion penal por violacion de la confidencialidad

#### 3.7.4 Proteccion del Reportante

- El sujeto obligado que reporta de buena fe queda exento de responsabilidad administrativa, civil y penal que pudiera derivarse del cumplimiento de la obligacion de reportar
- Esta proteccion se extiende al Oficial de Cumplimiento y al personal involucrado en la deteccion

### 3.8 Registro ante UIF como Sujeto Obligado

#### 3.8.1 Proceso de Registro

1. **Inscripcion en el Registro de Sujetos Obligados de la UIF**
   - A traves del sitio web de la UIF
   - Datos del sujeto obligado (razon social, CUIT, domicilio, actividad)
   - Datos del Oficial de Cumplimiento designado

2. **Designacion del Oficial de Cumplimiento**
   - Debe tener nivel gerencial o superior
   - Independencia funcional para el ejercicio de sus funciones
   - Acceso irrestricto a toda la informacion de la empresa
   - Capacitacion especifica en prevencion LA/FT/FP

3. **Presentacion del Manual de Prevencion LA/FT/FP**
   - Politicas de identificacion y conocimiento del cliente
   - Procedimientos de monitoreo de operaciones
   - Criterios para calificar operaciones como sospechosas
   - Procedimiento para la elaboracion y presentacion de ROS
   - Plan de capacitacion del personal
   - Matriz de riesgo institucional

4. **Autoevaluacion de Riesgo Institucional**
   - Evaluacion anual obligatoria
   - Identificacion de riesgos especificos del negocio
   - Medidas de mitigacion implementadas
   - Presentacion ante la UIF

#### 3.8.2 Obligaciones Continuas

- Reportes sistematicos periodicos a la UIF
- Presentacion de ROS cuando corresponda
- Actualizacion anual de la autoevaluacion de riesgo
- Capacitacion anual del personal
- Conservacion de documentacion por un minimo de **10 anos** desde la finalizacion de la relacion con el cliente
- Colaboracion con la UIF ante requerimientos de informacion
- Actualizacion del Manual de Prevencion ante cambios normativos o del negocio

#### 3.8.3 Regimen Sancionatorio UIF

El incumplimiento de las obligaciones puede resultar en:

- Multas de 1 a 10 veces el valor de la operacion no reportada
- Multas de ARS (montos actualizados por la UIF)
- Suspension o cancelacion de la inscripcion como sujeto obligado
- Responsabilidad penal del Oficial de Cumplimiento y directivos
- Comunicacion a la CNV (puede derivar en sanciones adicionales en el ambito bursatil)

---

## 4. PROTECCION AL INVERSOR

### 4.1 Requisitos de Divulgacion de Riesgos

#### 4.1.1 Riesgos Generales a Divulgar

Todo material de oferta, prospecto o white paper debe incluir una seccion prominente de factores de riesgo que contenga, como minimo:

**Riesgos del activo subyacente:**

- Riesgo de valuacion: los activos del mundo real pueden depreciarse
- Riesgo de liquidez del activo subyacente: dificultad para vender el activo rapidamente
- Riesgo de concentracion: dependencia de un unico activo o tipo de activo
- Riesgo operativo: costos de mantenimiento, vacancias (inmuebles), lesiones (futbolistas)
- Riesgo ambiental/regulatorio: cambios zonales, restricciones de uso, normativa ambiental
- Riesgo de titulo: disputas sobre la propiedad o derechos del activo

**Riesgos de la estructura fiduciaria:**

- Riesgo de contraparte del fiduciario
- Riesgo de administracion deficiente
- Riesgo de conflicto de intereses
- Riesgo legal/estructural: posibles impugnaciones de la estructura
- Riesgo de liquidacion anticipada

**Riesgos tecnologicos:**

- Riesgo de fallas en smart contracts (bugs, vulnerabilidades)
- Riesgo de hackeo o acceso no autorizado a la plataforma
- Riesgo de perdida de claves privadas
- Riesgo de congestion o fallas en la blockchain subyacente
- Riesgo de obsolescencia tecnologica
- Riesgo de forks o actualizaciones disruptivas de la blockchain

**Riesgos regulatorios:**

- Riesgo de cambios en la regulacion aplicable
- Riesgo de finalizacion del sandbox sin continuidad
- Riesgo de restricciones a la comercializacion o transferencia de tokens
- Riesgo impositivo: cambios en el tratamiento fiscal

**Riesgos de mercado:**

- Riesgo de liquidez del token en mercado secundario
- Riesgo de volatilidad del precio del token
- Riesgo cambiario (si los activos/rendimientos son en una moneda y los tokens en otra)
- Riesgo de tasa de interes
- Riesgo macroeconomico (inflacion, controles de cambio en Argentina)

#### 4.1.2 Formato de Divulgacion

- Los riesgos deben presentarse en **lenguaje claro y comprensible** (no exclusivamente juridico)
- Deben figurar de manera **prominente** en el prospecto (no ocultos al final)
- Se debe requerir al inversor una **declaracion expresa** de haber leido y comprendido los riesgos
- La plataforma debe implementar un **mecanismo de confirmacion activa** (checkbox individual por categoria de riesgo, no un unico boton de aceptacion)

### 4.2 Test de Idoneidad (Perfil del Inversor)

#### 4.2.1 Fundamento Legal

La normativa de la CNV exige a los intermediarios evaluar la idoneidad de los inversores para los productos ofrecidos. Esto implica determinar si el producto es adecuado para el perfil de riesgo, conocimientos y situacion financiera del inversor.

#### 4.2.2 Categorias de Inversor

**Inversor Minorista:**

- No cumple requisitos de inversor calificado
- Acceso restringido a ciertos productos
- Mayor nivel de proteccion
- Limites de inversion aplicables (ver seccion 4.3)

**Inversor Calificado:**

- Cumple criterios patrimoniales y/o de conocimiento establecidos por la CNV
- Acceso a la totalidad de productos
- Menor restriccion en montos de inversion
- Debe acreditar su calificacion documentalmente

**Inversor Profesional:**

- Entidades financieras, fondos de inversion, aseguradoras
- No requieren test de idoneidad
- Sin limites de inversion

#### 4.2.3 Cuestionario de Evaluacion

El test de idoneidad debe evaluar:

1. **Conocimientos y experiencia:**
   - Experiencia previa en inversiones (tipos, anos, montos)
   - Conocimiento de productos de renta fija y variable
   - Conocimiento de activos digitales y blockchain
   - Comprension de riesgos de inversion
   - Nivel educativo y formacion financiera

2. **Situacion financiera:**
   - Ingresos anuales netos
   - Patrimonio neto total
   - Porcentaje del patrimonio destinado a inversiones
   - Nivel de endeudamiento
   - Existencia de fondo de emergencia

3. **Objetivos de inversion:**
   - Horizonte temporal
   - Objetivo (preservacion de capital, renta, crecimiento, especulacion)
   - Tolerancia al riesgo (conservador, moderado, agresivo)
   - Necesidad de liquidez

4. **Resultado:** Clasificacion del inversor en perfil de riesgo que determina:
   - Productos accesibles
   - Limites de inversion
   - Advertencias especificas

#### 4.2.4 Procedimiento de Desacuerdo (Override)

Si un inversor desea adquirir un producto que excede su perfil de riesgo:

1. La plataforma debe emitir una **advertencia clara y especifica**
2. El inversor debe reconocer por escrito que:
   - Fue informado de la inadecuacion del producto para su perfil
   - Comprende los riesgos especificos
   - Desea proceder bajo su exclusiva responsabilidad
3. La plataforma debe **documentar y conservar** el registro del override
4. Se recomienda establecer un **limite de override** (no mas de un numero razonable de operaciones por ano)

### 4.3 Limites de Inversion para Minoristas

#### 4.3.1 Limites Propuestos

En ausencia de limites especificos para tokenizacion RWA en la normativa vigente, se proponen los siguientes limites prudenciales (sujetos a revision por asesoria legal):

| Categoria | Limite Individual por Emision | Limite Anual Acumulado |
|-----------|-------------------------------|------------------------|
| Inversor minorista conservador | 5% de patrimonio declarado o USD 1.000 (el menor) | 10% de patrimonio declarado o USD 5.000 |
| Inversor minorista moderado | 10% de patrimonio declarado o USD 5.000 (el menor) | 20% de patrimonio declarado o USD 20.000 |
| Inversor minorista agresivo | 15% de patrimonio declarado o USD 10.000 (el menor) | 30% de patrimonio declarado o USD 50.000 |
| Inversor calificado | Sin limite predeterminado | Sin limite predeterminado |

#### 4.3.2 Fundamento de los Limites

- Proteger al inversor minorista de sobreexposicion a activos iliquidos
- Alinearse con mejores practicas internacionales (crowdfunding regulations EU/US)
- Mitigar riesgo reputacional de la plataforma
- Anticiparse a posibles requisitos regulatorios futuros

### 4.4 Periodo de Enfriamiento (Cooling-Off)

#### 4.4.1 Mecanismo Propuesto

**Periodo de desistimiento:**

- El inversor minorista tendra un plazo de **72 horas habiles** (o el que determine la normativa aplicable) desde la confirmacion de la compra para desistir sin costo ni penalidad.
- Este derecho debe comunicarse de manera clara antes, durante y despues de la transaccion.

**Procedimiento:**

1. El inversor notifica su desistimiento a traves de la plataforma
2. La plataforma cancela la operacion
3. Los fondos se restituyen integramente al inversor dentro de las 48 horas habiles siguientes
4. Los tokens (si ya fueron asignados) se cancelan automaticamente

**Excepciones:**

- No aplica a inversores calificados o profesionales (salvo que la normativa lo exija)
- No aplica en mercado secundario (compraventa entre inversores)
- No aplica una vez que se haya completado la asignacion definitiva de la emision (post-settlement)

### 4.5 Mecanismos de Resolucion de Disputas

#### 4.5.1 Estructura Escalonada

**Nivel 1 - Atencion al Cliente:**

- Canal de reclamos habilitado en la plataforma (formulario, email, chat)
- Plazo de respuesta: 10 dias habiles
- Registro de todos los reclamos y resoluciones
- Escalamiento automatico si no se resuelve en plazo

**Nivel 2 - Mediacion:**

- Si el reclamo no se resuelve en Nivel 1, se ofrece mediacion obligatoria
- Mediador designado de comun acuerdo o de listas oficiales
- Costos: a cargo de la plataforma (hasta cierto monto) o compartidos
- Plazo: 30 dias habiles para alcanzar acuerdo

**Nivel 3 - Arbitraje:**

- Si la mediacion fracasa, sometimiento a arbitraje
- Tribunal arbitral: Tribunal de Arbitraje General de la Bolsa de Comercio de Buenos Aires (o el que resulte competente)
- Laudo definitivo, irrecurrible y obligatorio
- Aplicacion del Reglamento de Arbitraje correspondiente

**Nivel 4 - Justicia Ordinaria:**

- Para cuestiones no arbitrables o si las partes no acuerdan arbitraje
- Jurisdiccion: Tribunales ordinarios competentes de la Ciudad Autonoma de Buenos Aires (o la que se designe)
- Fuero: Comercial

**Alternativa regulatoria:**

- El inversor siempre puede acudir directamente a la CNV a traves de su sistema de denuncias y reclamos
- La plataforma debe informar esta via al inversor

#### 4.5.2 Defensor del Inversor (Ombudsman)

Se recomienda la creacion de una figura de **Defensor del Inversor** independiente de la plataforma, que:

- Reciba y analice reclamos de inversores
- Emita recomendaciones no vinculantes
- Publique informes periodicos de reclamos y tendencias
- Actue como canal de comunicacion entre inversores y la administracion

### 4.6 Derechos del Tenedor de Tokens

#### 4.6.1 Catalogo de Derechos

Los tenedores de tokens emitidos por la plataforma tendran los siguientes derechos fundamentales:

**Derechos economicos:**

1. Derecho a percibir los rendimientos del fideicomiso en proporcion a su participacion
2. Derecho a participar en la distribucion del patrimonio residual al liquidarse el fideicomiso
3. Derecho a negociar libremente sus tokens en el mercado secundario de la plataforma

**Derechos de informacion:**

4. Derecho a acceder a toda la informacion publica del fideicomiso (prospecto, estados contables, informes de valuacion, hechos relevantes)
5. Derecho a recibir un estado de cuenta periodico (minimo trimestral)
6. Derecho a ser informado oportunamente de hechos relevantes que afecten al fideicomiso o al activo subyacente

**Derechos de conversion y portabilidad:**

7. Derecho irrestricto a solicitar la conversion del token a representacion escritural tradicional
8. Derecho a transferir tokens a wallets custodiadas o no custodiadas (sujeto a restricciones regulatorias)

**Derechos de gobernanza (si aplica):**

9. Derecho a participar en asambleas de tenedores (para cuestiones relevantes del fideicomiso)
10. Derecho a voto en decisiones que afecten sus intereses (segun el contrato de fideicomiso)

**Derechos de proteccion:**

11. Derecho a solicitar la remocion del fiduciario por causa justificada
12. Derecho a acceder a mecanismos de resolucion de disputas
13. Derecho a presentar reclamos ante la CNV
14. Derecho a la proteccion de sus datos personales

---

## 5. DOCUMENTACION LEGAL DE LA PLATAFORMA

### 5.1 Terminos y Condiciones (Framework)

#### 5.1.1 Estructura Propuesta

Los Terminos y Condiciones de la plataforma deben contener las siguientes secciones:

**A. Disposiciones Generales**

1. Identificacion de la plataforma (razon social, CUIT, domicilio, datos de inscripcion CNV)
2. Objeto de la plataforma
3. Definiciones clave (token, activo subyacente, fideicomiso, PSAV, wallet, etc.)
4. Aceptacion de los terminos (mecanismo de consentimiento informado)
5. Modificaciones a los terminos (procedimiento de notificacion, plazo de aceptacion)

**B. Registro y Cuenta**

6. Requisitos de elegibilidad (edad minima 18 anos, capacidad legal)
7. Proceso de registro y verificacion de identidad (KYC)
8. Responsabilidad del usuario sobre credenciales de acceso
9. Cuenta unica por persona (prohibicion de cuentas multiples)
10. Suspension y cancelacion de cuentas

**C. Servicios de la Plataforma**

11. Descripcion de servicios: marketplace de tokens RWA, mercado secundario, custodia digital
12. Naturaleza de los tokens (representacion de derechos economicos, NO propiedad directa)
13. Proceso de compra de tokens en mercado primario
14. Proceso de compra/venta en mercado secundario
15. Distribucion de rendimientos
16. Comisiones y tarifas
17. Horario de operacion y mantenimiento programado

**D. Declaraciones y Garantias del Usuario**

18. El usuario declara ser mayor de edad y tener capacidad legal
19. El usuario declara que los fondos son de origen licito
20. El usuario comprende los riesgos de la inversion (remision a documento de riesgos)
21. El usuario reconoce la naturaleza del token (derechos economicos, no propiedad)

**E. Responsabilidad y Limitaciones**

22. Limitacion de responsabilidad de la plataforma
23. Exclusion de garantias (la plataforma no garantiza rendimientos)
24. Responsabilidad por fallas tecnologicas (smart contracts, blockchain)
25. Clausula de fuerza mayor
26. Indemnizacion

**F. Propiedad Intelectual**

27. Derechos de propiedad intelectual de la plataforma
28. Licencia limitada al usuario
29. Restricciones de uso

**G. Privacidad y Datos Personales**

30. Remision a la Politica de Privacidad
31. Consentimiento para el tratamiento de datos

**H. Resolucion de Controversias**

32. Ley aplicable (Republica Argentina)
33. Jurisdiccion (ver mecanismos escalonados de la seccion 4.5)
34. Mediacion y arbitraje

**I. Disposiciones Finales**

35. Cesion
36. Nulidad parcial
37. Renuncia a derechos
38. Comunicaciones y notificaciones
39. Vigencia

### 5.2 Politica de Privacidad (Ley 25.326)

#### 5.2.1 Marco Legal

La Ley 25.326 de Proteccion de Datos Personales y su Decreto Reglamentario 1558/2001 establecen el marco para el tratamiento de datos personales en Argentina. La autoridad de aplicacion es la Agencia de Acceso a la Informacion Publica (AAIP), que sucedio a la Direccion Nacional de Proteccion de Datos Personales.

**Nota:** La Ley 25.326 data del ano 2000 y se encuentra en proceso de reforma. La plataforma debe monitorear el avance de proyectos de actualizacion legislativa que puedan modificar sustancialmente las obligaciones.

#### 5.2.2 Principios Rectores

La politica de privacidad de la plataforma debe respetar y reflejar los siguientes principios de la Ley 25.326:

- **Licitud (Art. 3):** Tratamiento conforme a la ley, registracion de bases de datos ante la AAIP
- **Finalidad (Art. 4):** Datos recolectados para fines especificos, explicitos y legitimos
- **Consentimiento (Art. 5):** Consentimiento libre, expreso e informado del titular
- **Calidad (Art. 4):** Datos ciertos, adecuados, pertinentes y no excesivos
- **Seguridad (Art. 9):** Medidas tecnicas y organizativas para proteger los datos
- **Confidencialidad (Art. 10):** Obligacion de secreto profesional

#### 5.2.3 Contenido Minimo de la Politica

La politica de privacidad debe incluir:

1. **Identidad del responsable del tratamiento:** Datos completos de la plataforma
2. **Datos recolectados:**
   - Datos de identificacion (nombre, DNI, CUIT, etc.)
   - Datos de contacto (email, telefono, domicilio)
   - Datos financieros (cuentas bancarias, historial de inversiones)
   - Datos biometricos (si se utilizan para verificacion de identidad)
   - Datos de navegacion y uso de la plataforma (cookies, logs)
   - Datos de blockchain (direcciones de wallet, historial de transacciones on-chain)
3. **Finalidad del tratamiento:**
   - Provision del servicio
   - Cumplimiento de obligaciones KYC/AML
   - Comunicaciones comerciales (con consentimiento separado)
   - Mejora del servicio
   - Cumplimiento de obligaciones legales y regulatorias
4. **Base legal del tratamiento:**
   - Consentimiento del titular
   - Ejecucion de contrato
   - Cumplimiento de obligacion legal (UIF, CNV, ARCA)
   - Interes legitimo del responsable
5. **Destinatarios de los datos:**
   - Fiduciario del fideicomiso
   - UIF (en cumplimiento de obligaciones AML)
   - CNV (en cumplimiento de obligaciones regulatorias)
   - ARCA/AFIP (en cumplimiento de obligaciones fiscales)
   - Proveedores de servicios tecnologicos (con acuerdo de confidencialidad)
   - Auditores externos
6. **Transferencia internacional de datos:**
   - Paises destinatarios (si los hay)
   - Garantias adecuadas (Art. 12 Ley 25.326: solo a paises con nivel adecuado de proteccion, o con consentimiento expreso)
7. **Plazo de conservacion:**
   - Datos KYC: 10 anos desde la finalizacion de la relacion (obligacion UIF)
   - Datos fiscales: segun plazos de prescripcion tributaria
   - Datos operativos: durante la vigencia de la relacion mas un plazo prudencial
8. **Derechos del titular:**
   - Derecho de acceso (Art. 14): conocer los datos que se poseen
   - Derecho de rectificacion, actualizacion y supresion (Art. 16)
   - Derecho de oposicion
   - Procedimiento para ejercer los derechos
   - Plazo de respuesta: 10 dias habiles
9. **Medidas de seguridad:**
   - Descripcion general de medidas tecnicas y organizativas
   - Encriptacion de datos sensibles
   - Control de acceso
   - Backups y recuperacion
10. **Cookies y tecnologias de rastreo:**
    - Tipos de cookies utilizadas
    - Finalidad de cada tipo
    - Mecanismo de aceptacion/rechazo
11. **Modificaciones a la politica:**
    - Procedimiento de notificacion
    - Fecha de ultima actualizacion
12. **Contacto del Responsable de Proteccion de Datos:**
    - Nombre (o cargo)
    - Email de contacto

#### 5.2.4 Registracion de Bases de Datos

Conforme el Art. 21 de la Ley 25.326, las bases de datos destinadas a proporcionar informes deben inscribirse en el Registro que habilite la AAIP. La plataforma debe registrar sus bases de datos que contengan datos personales.

### 5.3 Contrato de Compra de Tokens - Clausulas Esenciales

#### 5.3.1 Clausulas Obligatorias

El contrato de suscripcion/compra de tokens debe contener:

**1. Partes:**

- Identificacion completa del emisor (fideicomiso financiero)
- Identificacion del fiduciario
- Identificacion del inversor (suscriptor)
- Identificacion de la plataforma (como intermediaria/PSAV)

**2. Objeto:**

- Descripcion precisa del token: tipo (deuda o participacion), serie, clase
- Especificacion de que el token representa derechos economicos (NO propiedad directa sobre el activo)
- Referencia al prospecto de emision y contrato de fideicomiso
- Blockchain utilizada y estandar del token (ERC-20, ERC-1400, etc.)

**3. Precio y Forma de Pago:**

- Precio unitario del token
- Moneda de denominacion y de pago
- Medios de pago aceptados (transferencia bancaria, stablecoins, etc.)
- Momento de perfeccionamiento de la compra
- Mecanismo de ajuste de precio (si aplica)

**4. Derechos Conferidos por el Token:**

- Detalle especifico de los derechos economicos:
  - Derecho a rendimientos periodicos (frecuencia, metodo de calculo)
  - Derecho al remanente de liquidacion
  - Prioridad de pago (senior vs. subordinado)
- Derechos de informacion
- Derechos de voto (si los hay)
- Derechos de conversion

**5. Riesgos:**

- Remision al documento de factores de riesgo
- Declaracion del inversor de haber leido y comprendido los riesgos

**6. Comisiones y Gastos:**

- Comision de la plataforma (compra, venta, custodia)
- Gastos del fideicomiso que reducen rendimientos
- Impuestos a cargo del inversor

**7. Periodo de Enfriamiento:**

- Descripcion del derecho de desistimiento
- Plazo y procedimiento

**8. Declaraciones del Inversor:**

- Capacidad legal
- Origen licito de fondos
- Comprension de riesgos
- Resultado del test de idoneidad
- Aceptacion de los Terminos y Condiciones

**9. Responsabilidad:**

- Limitacion de responsabilidad del emisor
- Limitacion de responsabilidad de la plataforma
- Supuestos de responsabilidad del fiduciario

**10. Resolucion de Disputas:**

- Mecanismo escalonado (mediacion, arbitraje, justicia)
- Ley aplicable y jurisdiccion

**11. Terminacion:**

- Causales de rescision
- Efectos de la terminacion
- Procedimiento de recompra (si existe)

### 5.4 White Paper - Requisitos Legales

#### 5.4.1 Contenido Minimo

El white paper de cada emision tokenizada debe incluir:

**Seccion 1: Resumen Ejecutivo**

- Descripcion breve del proyecto y la oportunidad de inversion
- Estructura legal utilizada (fideicomiso financiero)
- Monto total de la emision
- Numero de tokens y valor nominal
- Rendimiento estimado (con advertencia de que no es garantizado)
- Plazo del fideicomiso
- Riesgos principales

**Seccion 2: Descripcion del Activo Subyacente**

- Descripcion detallada del activo (ubicacion, caracteristicas, estado)
- Tasacion independiente y metodologia utilizada
- Historial de rendimientos (si existe)
- Proyeccion de ingresos (con supuestos claramente identificados)
- Riesgos especificos del activo

**Seccion 3: Estructura Legal**

- Descripcion del fideicomiso (partes, plazo, objeto)
- Flujo de fondos detallado
- Cascada de pagos (waterfall)
- Derechos de los tenedores por clase de token
- Mecanismos de proteccion del inversor
- Eventos de incumplimiento y remedios

**Seccion 4: Informacion del Originador y Administrador**

- Antecedentes del fiduciante/originador
- Experiencia relevante
- Situacion financiera (cuando corresponda)
- Antecedentes del fiduciario
- Antecedentes del administrador operativo

**Seccion 5: Aspectos Tecnologicos**

- Blockchain utilizada (justificacion de la eleccion)
- Estandar del smart contract
- Auditorias de seguridad realizadas
- Mecanismo de distribucion de rendimientos
- Proceso de tokenizacion y emision
- Interoperabilidad y portabilidad

**Seccion 6: Informacion Financiera**

- Estados financieros del activo (historicos, si existen)
- Proyecciones financieras (con supuestos detallados)
- Analisis de sensibilidad
- Gastos y comisiones del fideicomiso
- Impacto impositivo para el inversor

**Seccion 7: Factores de Riesgo**

- Listado completo de riesgos (ver seccion 4.1)
- Advertencia prominente de que la inversion puede resultar en perdida total

**Seccion 8: Marco Regulatorio**

- Regulacion aplicable
- Autorizaciones obtenidas (CNV)
- Obligaciones regulatorias continuas

**Seccion 9: Informacion Legal**

- Ley aplicable
- Jurisdiccion
- Restricciones de oferta por jurisdiccion
- Fecha del white paper y vigencia

### 5.5 Deberes Fiduciarios del Administrador

#### 5.5.1 Estandar de Conducta

El fiduciario y la plataforma (en su rol de intermediario) estan sujetos a los siguientes deberes fiduciarios:

**Deber de lealtad:**

- Anteponer los intereses de los beneficiarios (inversores) a los propios
- Evitar conflictos de intereses
- Revelar cualquier conflicto real o potencial
- No realizar operaciones en beneficio propio con los bienes fideicomitidos (Art. 1676 CCyCN)

**Deber de diligencia:**

- Administrar los bienes con la prudencia y diligencia del buen hombre de negocios (Art. 1674 CCyCN)
- Aplicar los estandares de la industria
- Tomar decisiones informadas y razonadas
- Documentar el proceso de toma de decisiones

**Deber de informacion y transparencia:**

- Rendir cuentas periodicamente (no menos de una vez al ano, Art. 1675)
- Informar hechos relevantes oportunamente
- Mantener registros completos y accesibles
- Proporcionar informacion veraz y suficiente

**Deber de conservacion:**

- Preservar el valor de los bienes fideicomitidos
- Contratar seguros adecuados (Art. 1685)
- Realizar el mantenimiento necesario del activo subyacente
- Evitar actos que deterioren el patrimonio fiduciario

**Deber de confidencialidad:**

- Proteger la informacion sensible de los inversores
- No divulgar informacion del fideicomiso a terceros no autorizados
- Cumplir con la normativa de proteccion de datos personales

#### 5.5.2 Politica de Conflictos de Intereses

La plataforma debe implementar y publicar una politica de conflictos de intereses que contemple:

- Identificacion de conflictos potenciales (ej: la plataforma es tambien originador de proyectos)
- Medidas de prevencion (murallas chinas, comites independientes)
- Procedimiento de revelacion
- Mecanismo de resolucion
- Registro de conflictos identificados y su tratamiento
- Revision periodica (anual como minimo)

---

## 6. EXPANSION INTERNACIONAL LATAM

### 6.1 Consideraciones Generales

#### 6.1.1 Principios de Expansion

La expansion internacional de la plataforma debe considerar:

- **Regulacion local prevaleciente:** Cada jurisdiccion tiene su propio marco regulatorio. No se puede asumir equivalencia regulatoria.
- **Licencias locales:** Generalmente se requiere autorizacion del regulador local para ofrecer valores negociables o servicios de activos virtuales.
- **Restricciones de oferta transfronteriza:** Ofrecer tokens desde Argentina a inversores en otros paises puede violar regulaciones locales de esos paises (ver seccion 6.6).
- **Tratamiento impositivo:** Cada jurisdiccion tiene su propio regimen fiscal para tokens y criptoactivos.

### 6.2 Brasil - Comissao de Valores Mobiliarios (CVM)

#### 6.2.1 Marco Regulatorio

**Entidad reguladora principal:** Comissao de Valores Mobiliarios (CVM) para valores; Banco Central do Brasil (BCB) para PSAV.

**Legislacion clave:**

- **Lei 14.478/2022** (Marco legal de activos virtuales): Establece directrices para la prestacion de servicios de activos virtuales y regula las proveedoras de servicios de activos virtuales. El BCB es el regulador principal de los PSAV.
- **Resolucao CVM 175/2022:** Nuevo marco para fondos de inversion, con apertura a la inclusion de criptoactivos.
- **Resolucao CVM 88/2022:** Regulacion de crowdfunding de inversion (plataformas electronicas de financiamiento participativo), con posibilidad de tokenizacion de ofertas.

**Estado de la tokenizacion:**

- Brasil es lider regional en tokenizacion, con mas de R$ 1.000 millones en emisiones tokenizadas
- Mas del 60% de las plataformas especializadas operan bajo licencias y estandares de la CVM
- La CVM ha incluido la tokenizacion como prioridad en su agenda regulatoria para 2026
- Proyecto 135 Light en desarrollo: revision de Resoluciones CVM 135 y 31 con foco en mercados menores y tokenizacion
- DREX (real digital del BCB) como potencial infraestructura para liquidacion de activos tokenizados

#### 6.2.2 Requisitos para Operar

- Registro como proveedor de servicios de activos virtuales ante el BCB (o como plataforma de crowdfunding ante la CVM, segun la estructura)
- Cumplimiento de normas AML del COAF (Conselho de Controle de Atividades Financeiras)
- Adecuacion a la LGPD (Lei Geral de Protecao de Dados - Ley General de Proteccion de Datos)
- Posible necesidad de constituir entidad local
- Cumplimiento de obligaciones fiscales brasilenas (Receita Federal)

#### 6.2.3 Oportunidades y Desafios

**Oportunidades:**

- Mercado de capitales mas grande de LATAM
- Marco regulatorio en rapida evolucion y favorable a la innovacion
- Infraestructura DREX como ventaja competitiva
- Gran demanda de inversion alternativa

**Desafios:**

- Complejidad tributaria elevada
- Necesidad de entidad local para operaciones reguladas
- Barrera idiomatica (portugues)
- Competencia local avanzada (plataformas brasilenas ya operan con volumen significativo)

### 6.3 Mexico - Comision Nacional Bancaria y de Valores (CNBV)

#### 6.3.1 Marco Regulatorio

**Entidad reguladora principal:** Comision Nacional Bancaria y de Valores (CNBV)

**Legislacion clave:**

- **Ley para Regular las Instituciones de Tecnologia Financiera (Ley Fintech, 2018):** Marco regulatorio para Instituciones de Tecnologia Financiera (ITF). Clasifica en dos tipos: Instituciones de Fondos de Pago Electronico (IFPE) e Instituciones de Financiamiento Colectivo (IFC).
- **Ley del Mercado de Valores:** Regulacion de valores y su oferta publica.
- **Disposiciones de la CNBV** aplicables a ITF.

**Particularidades sobre activos virtuales:**

- El Banco de Mexico (Banxico) es el encargado de determinar cuales activos virtuales pueden ser utilizados en el sistema financiero
- Las ITF requieren autorizacion previa de la CNBV para operar
- El sandbox regulatorio de la CNBV permite evaluar proyectos innovadores, incluyendo tokenizacion, con enfoque en proteccion al usuario y estabilidad financiera

#### 6.3.2 Requisitos para Operar

- Autorizacion de la CNBV como Institucion de Tecnologia Financiera
- Cumplimiento de requisitos de capital minimo
- Implementacion de controles AML conforme la Ley Federal para la Prevencion e Identificacion de Operaciones con Recursos de Procedencia Ilicita (LFPIORPI)
- Reportes a la UIF mexicana (Unidad de Inteligencia Financiera)
- Aprobacion de Banxico para operaciones con activos virtuales especificos
- Cumplimiento de la Ley Federal de Proteccion de Datos Personales en Posesion de Particulares (LFPDPPP)

#### 6.3.3 Oportunidades y Desafios

**Oportunidades:**

- Segunda economia de LATAM
- Marco Fintech pionero en la region
- Gran mercado de remesas y servicios financieros digitales
- Proximidad comercial con EE.UU. (T-MEC)

**Desafios:**

- Proceso de autorizacion largo y costoso
- Banxico como gatekeeper de activos virtuales permitidos
- Incertidumbre sobre clasificacion regulatoria de tokens RWA
- Complejidad regulatoria multi-agencia

### 6.4 Colombia - Superintendencia Financiera (SFC)

#### 6.4.1 Marco Regulatorio

**Entidad reguladora principal:** Superintendencia Financiera de Colombia (SFC)

**Legislacion clave:**

- **Decreto 2555 de 2010** (y modificatorios): Marco general del sistema financiero
- **Decreto 1357 de 2018:** Regula la actividad de financiacion colaborativa (crowdfunding)
- **Proyecto de Ley de Activos Virtuales** (en tramite legislativo): Busca crear un marco integral para PSAV con requisitos de registro, supervision y proteccion al consumidor

**Estado actual:**

- La SFC ha declarado oficialmente que no regula, ni supervisa, ni avala operaciones basadas en criptomonedas
- Sin embargo, tokens que representen valores mobiliarios pueden caer bajo la jurisdiccion de la SFC y requieren que la Superintendencia los catalogue formalmente como valores
- **Valores de financiacion colaborativa:** Instrumentos representativos de deuda o capital emitidos por entidades de financiacion colaborativa, que ofrecen cierto sustento juridico para modelos de tokenizacion
- El sandbox regulatorio de la SFC (LaArenera) ha explorado modelos de tokenizacion en entornos controlados

#### 6.4.2 Requisitos para Operar

- Si los tokens califican como valores: autorizacion de la SFC
- Si operan como financiacion colaborativa: cumplimiento del Decreto 1357/2018
- Registro ante la SFC como intermediario del mercado de valores (si aplica)
- Cumplimiento de normas SARLAFT (Sistema de Administracion del Riesgo de Lavado de Activos y de la Financiacion del Terrorismo)
- Reportes a la UIAF (Unidad de Informacion y Analisis Financiero)
- Proteccion de datos conforme Ley 1581 de 2012 (Habeas Data)

#### 6.4.3 Oportunidades y Desafios

**Oportunidades:**

- Economia en crecimiento con apetito por inversion digital
- Marco de crowdfunding relativamente desarrollado
- Proyecto de ley de activos virtuales en avance legislativo
- Poblacion joven y digitalizada

**Desafios:**

- Incertidumbre regulatoria significativa para tokens de valores
- Posicion conservadora de la SFC sobre criptoactivos
- Necesidad de esperar definiciones legislativas claras
- Restricciones cambiarias

### 6.5 Chile - Comision para el Mercado Financiero (CMF)

#### 6.5.1 Marco Regulatorio

**Entidad reguladora principal:** Comision para el Mercado Financiero (CMF)

**Legislacion clave:**

- **Ley 21.521 (Ley Fintech, 2023):** Regula servicios financieros basados en tecnologia, incluyendo la intermediacion y custodia de criptoactivos. Establece reglas prudenciales, de gobernanza, transparencia y obligaciones AML/CFT bajo supervision de la CMF.
- **Ley 18.045 (Ley del Mercado de Valores):** Regula la oferta publica de valores
- **Normativa de la CMF** aplicable a prestadores de servicios de activos virtuales

**Tokenizacion de valores:**

- Tokens que representen valores transferibles (acciones, bonos, cuotapartes de fondos) se rigen por la Ley del Mercado de Valores
- Su emision y negociacion requieren autorizacion previa de la CMF y cumplimiento de reglas prudenciales y de proteccion al inversor

#### 6.5.2 Requisitos para Operar

- Registro y autorizacion ante la CMF como prestador de servicios financieros fintech
- Si los tokens son valores: cumplimiento de la Ley del Mercado de Valores
- Cumplimiento de normas AML de la UAF (Unidad de Analisis Financiero)
- Proteccion de datos conforme Ley 19.628 y su reforma (Ley 21.719 de 2024)
- Requisitos de capital y solvencia
- Obligaciones de gobernanza corporativa

#### 6.5.3 Oportunidades y Desafios

**Oportunidades:**

- Marco regulatorio fintech reciente y claro
- Economia estable y mercado de capitales desarrollado
- Alta penetracion tecnologica y financiera
- Chile como puerta de entrada al Pacifico (Alianza del Pacifico)

**Desafios:**

- Mercado relativamente pequeno
- Requisitos regulatorios exigentes
- Competencia de actores financieros tradicionales
- Proceso de autorizacion puede ser extenso

### 6.6 Restricciones de Oferta Transfronteriza

#### 6.6.1 Principio General

La oferta de tokens RWA desde Argentina a inversores ubicados en otras jurisdicciones esta sujeta a las regulaciones del pais donde se encuentre el inversor, independientemente de que la plataforma y el fideicomiso esten domiciliados en Argentina.

**Riesgo principal:** Ofrecer tokens a inversores de un pais sin cumplir con las regulaciones locales de ese pais puede constituir una oferta publica no autorizada de valores, con consecuencias legales graves.

#### 6.6.2 Medidas de Mitigacion

**Geoblocking y restricciones de acceso:**

- Implementar mecanismos tecnologicos para restringir el acceso a la plataforma desde jurisdicciones no autorizadas
- Verificacion de residencia/domicilio durante el proceso KYC
- Declaracion jurada del inversor sobre su jurisdiccion de residencia fiscal

**Disclaimers jurisdiccionales:**

- Advertencia prominente en la plataforma y en todos los materiales de oferta indicando las jurisdicciones donde la oferta esta autorizada
- Exclusion expresa de jurisdicciones de alto riesgo regulatorio (EE.UU., UE, etc., salvo que se obtengan autorizaciones)

**Estrategia de expansion regulada:**

1. **Fase 1:** Operar exclusivamente en Argentina
2. **Fase 2:** Expansion a jurisdicciones con acuerdos bilaterales o reconocimiento mutuo
3. **Fase 3:** Obtencion de licencias locales en mercados objetivo (Brasil, Mexico, Colombia, Chile)

#### 6.6.3 Jurisdicciones de Especial Atencion

**Estados Unidos:**

- Ofrecer tokens a personas estadounidenses (US Persons) sin registro ante la SEC puede constituir violacion de la Securities Act de 1933 y la Investment Company Act de 1940
- Excepciones posibles: Regulation S (offshore), Regulation D (oferta privada a acreditados)
- Recomendacion: Excluir a US Persons hasta obtener asesoria legal especializada en derecho de valores estadounidense

**Union Europea:**

- MiCA (Markets in Crypto-Assets Regulation) vigente desde 2024
- Tokens que representen valores: sujetos a la regulacion de valores de la UE (MiFID II, Prospectus Regulation)
- Recomendacion: Excluir inversores de la UE hasta evaluar cumplimiento MiCA y normativa de valores

**MERCOSUR:**

- Posibilidad de acuerdos de reconocimiento mutuo entre reguladores
- Evaluar marco del Mercosur para servicios financieros transfronterizos
- Argentina tiene beneficios potenciales por su membresia

---

## 7. SMART CONTRACTS Y VALIDEZ LEGAL

### 7.1 Validez Juridica de Distribuciones via Smart Contract

#### 7.1.1 Marco Legal Aplicable

**Codigo Civil y Comercial de la Nacion:**

- **Art. 957 - Contrato:** "Contrato es el acto juridico mediante el cual dos o mas partes manifiestan su consentimiento para crear, regular, modificar, transferir o extinguir relaciones juridicas patrimoniales." Un smart contract puede encuadrar en esta definicion si cumple los requisitos esenciales.

- **Art. 958 - Libertad de contratacion:** Las partes son libres para celebrar un contrato y determinar su contenido, dentro de los limites impuestos por la ley, el orden publico, la moral y las buenas costumbres.

- **Art. 959 - Efecto vinculante:** Todo contrato validamente celebrado es obligatorio para las partes.

- **Art. 284 - Libertad de formas:** Si la ley no designa una forma determinada para la exteriorizacion de la voluntad, las partes pueden utilizar la que estimen conveniente. Esto incluye medios electronicos.

- **Art. 288 - Firma:** La firma prueba la autoria de la declaracion de voluntad expresada en el texto al cual corresponde. En los instrumentos generados por medios electronicos, el requisito de la firma de una persona queda satisfecho si se utiliza una firma digital.

**Ley 25.506 de Firma Digital:**

- Reconoce la eficacia juridica de la firma electronica y digital
- La firma digital tiene los mismos efectos que la firma manuscrita (Art. 3)
- Relevancia: la interaccion del inversor con el smart contract (aprobacion de transacciones con wallet) puede asimilarse a una firma electronica

#### 7.1.2 Naturaleza Juridica del Smart Contract

El smart contract en el contexto de la plataforma RWA NO es en si mismo un contrato juridico autonomo. Es un **mecanismo de ejecucion automatizada** de obligaciones contractuales previamente acordadas en documentos juridicos tradicionales (contrato de fideicomiso, prospecto, terminos y condiciones).

**Modelo propuesto:**

```
ESTRUCTURA LEGAL-TECNOLOGICA

[Contrato de Fideicomiso]  <-- Documento juridico principal
        |                      (papel/digital con firma)
        |
        v
[Prospecto de Emision]    <-- Condiciones de la oferta
        |                      (aprobado por CNV)
        |
        v
[Smart Contract]           <-- Ejecucion automatizada
        |                      de las condiciones del
        |                      prospecto y contrato
        v
[Distribucion de Tokens/Rendimientos]
```

**Consecuencia practica:** El smart contract ejecuta lo que el contrato juridico establece. En caso de discrepancia, **prevalece el documento juridico** (contrato de fideicomiso, prospecto).

#### 7.1.3 Validez de las Distribuciones Automaticas

Las distribuciones de rendimientos ejecutadas via smart contract tienen validez legal siempre que:

1. **Estipulacion contractual:** El contrato de fideicomiso y el prospecto prevean expresamente la distribucion a traves de smart contracts
2. **Consentimiento del inversor:** El inversor acepte este mecanismo de distribucion (en los Terminos y Condiciones)
3. **Auditabilidad:** Las distribuciones sean trazables y verificables
4. **Correspondencia:** Los montos distribuidos coincidan con lo calculado conforme las reglas del fideicomiso
5. **Supervision fiduciaria:** El fiduciario supervise y autorice (o pueda detener) las distribuciones automaticas

**Clausula modelo recomendada para el contrato de fideicomiso:**

> "Las distribuciones a los beneficiarios podran realizarse a traves de mecanismos automatizados basados en tecnologia de registros distribuidos (smart contracts), los cuales operaran conforme las reglas y parametros establecidos en este contrato y el prospecto de emision. En caso de discrepancia entre la ejecucion del smart contract y las disposiciones de este contrato, prevaleceran las disposiciones contractuales, debiendo el fiduciario adoptar las medidas correctivas necesarias."

### 7.2 Marco de Responsabilidad por Fallas Tecnicas

#### 7.2.1 Tipologia de Fallas

| Tipo de Falla | Descripcion | Ejemplo |
|---------------|-------------|---------|
| Bug en smart contract | Error de programacion que causa ejecucion incorrecta | Distribucion de rendimientos incorrectamente calculados |
| Vulnerabilidad explotada | Ataque malicioso que explota debilidad del codigo | Drain de fondos por reentrancy attack |
| Falla de blockchain | Problemas en la red subyacente | Congestion que impide distribucion, fork de la red |
| Error de oraculo | Datos externos incorrectos alimentan el smart contract | Precio erroneo de activo subyacente |
| Falla de infraestructura | Problemas en servidores, APIs, o integraciones | Plataforma inaccesible durante periodo critico |
| Error humano | Configuracion incorrecta de parametros | Admin ingresa monto de distribucion erroneo |

#### 7.2.2 Asignacion de Responsabilidad

**Responsabilidad de la plataforma (como PSAV y desarrollador):**

- Bugs en smart contracts propios: responsabilidad directa
- Fallas de infraestructura: responsabilidad directa
- Error humano de su personal: responsabilidad directa
- **Mitigacion:** Auditorias de codigo, seguros, fondos de contingencia

**Responsabilidad del fiduciario:**

- Aprobacion de distribuciones incorrectas
- Falta de supervision adecuada de los mecanismos automatizados
- Demora injustificada en corregir errores detectados

**Responsabilidad compartida:**

- Fallas en la interaccion entre sistemas del fiduciario y smart contracts
- Errores de oraculo (segun responsabilidad contractual del proveedor de datos)

**Exclusion de responsabilidad (sujeta a revision juridica):**

- Fallas inherentes a la blockchain subyacente (fuerza mayor tecnologica)
- Ataques zero-day no razonablemente previsibles
- Cambios regulatorios que invaliden funcionalidades

#### 7.2.3 Medidas de Mitigacion

1. **Auditorias de smart contracts:**
   - Auditoria completa por al menos 2 firmas independientes antes del despliegue
   - Auditoria de actualizaciones y modificaciones
   - Programa de bug bounty publico

2. **Mecanismos de emergencia:**
   - Funcion de pausa (pause) en smart contracts criticos
   - Capacidad de actualizacion (upgradeable contracts) con gobernanza multi-firma
   - Mecanismo de rescate de fondos por el fiduciario (multi-sig o timelock)
   - Plan de contingencia documentado y probado

3. **Seguros:**
   - Seguro de responsabilidad civil para la plataforma
   - Evaluacion de cobertura de seguro DeFi (protocolos como Nexus Mutual o similares)
   - Seguro del fideicomiso contra perdidas operativas

4. **Fondo de garantia/contingencia:**
   - Reserva del 2-5% de los rendimientos del fideicomiso para contingencias tecnicas
   - Mecanismo de recomposicion del fondo cuando se utilice

### 7.3 Gobernanza On-Chain vs. Off-Chain

#### 7.3.1 Modelo Hibrido Recomendado

Dada la naturaleza regulada de la operacion (fideicomiso financiero con oferta publica bajo supervision CNV), se recomienda un **modelo hibrido** que combine gobernanza on-chain y off-chain:

**Gobernanza Off-Chain (Ambito juridico-regulatorio):**

| Decision | Responsable | Mecanismo |
|----------|-------------|-----------|
| Modificacion del contrato de fideicomiso | Fiduciante + Fiduciario + Asamblea de beneficiarios | Documento juridico formal |
| Cambio de fiduciario | CNV + Asamblea de beneficiarios | Resolucion administrativa/judicial |
| Venta o disposicion del activo subyacente | Fiduciario (con aprobacion contractual) | Acto juridico formal |
| Modificacion del prospecto | Emisor + CNV | Suplemento de prospecto |
| Reportes regulatorios | Fiduciario | Presentaciones ante CNV |
| Resolucion de disputas | Mediador/Arbitro/Juez | Procedimiento legal |

**Gobernanza On-Chain (Ambito operativo-automatizado):**

| Decision/Accion | Responsable | Mecanismo |
|-----------------|-------------|-----------|
| Distribucion de rendimientos | Smart contract (autorizado por fiduciario) | Transaccion blockchain |
| Transferencia de tokens entre inversores | Inversores | Transaccion p2p en blockchain |
| Registro de titularidad de tokens | Smart contract | Estado del contrato en blockchain |
| Votacion de tenedores (consultiva) | Tenedores de tokens | Votacion on-chain |
| Verificacion de compliance (transferencia) | Smart contract con whitelist | Logica automatizada |

#### 7.3.2 Reglas de Prevalencia

1. En caso de conflicto entre decisiones on-chain y off-chain, **prevalece la decision off-chain** (decisiones juridicas y regulatorias)
2. El fiduciario tiene la facultad de instruir la modificacion del smart contract para alinearlo con decisiones off-chain
3. Las votaciones on-chain de tenedores son **consultivas** salvo que el contrato de fideicomiso les otorgue caracter vinculante
4. La CNV puede ordenar la suspension de cualquier operacion on-chain

#### 7.3.3 Implementacion Tecnica de la Gobernanza

**Smart contracts recomendados:**

1. **Token Contract (ERC-1400 o equivalente):**
   - Representacion de los tokens con compliance incorporado
   - Whitelist de inversores verificados (KYC aprobado)
   - Restricciones de transferencia por jurisdiccion
   - Funcion de pausa de emergencia
   - Capacidad de forzar transferencia (por orden judicial)

2. **Distribution Contract:**
   - Calculo y ejecucion de distribucion de rendimientos
   - Cascada de pagos (waterfall) codificada
   - Aprobacion del fiduciario requerida antes de cada distribucion
   - Registro inmutable de todas las distribuciones

3. **Governance Contract:**
   - Registro de propuestas y votaciones
   - Snapshots de tenedores para votaciones
   - Resultados transparentes y verificables
   - Conexion con decisiones off-chain del fiduciario

4. **Registry Contract:**
   - Registro maestro de inversores y sus KYC status
   - Gestion de whitelist/blacklist
   - Logs de eventos regulatorios

---

## 8. ANEXOS Y MODELOS

### 8.1 Checklist de Lanzamiento Legal

#### Pre-Lanzamiento de la Plataforma

- [ ] Constitucion de sociedad operadora de la plataforma
- [ ] Inscripcion ante la CNV como PSAV
- [ ] Inscripcion ante la UIF como sujeto obligado
- [ ] Designacion de Oficial de Cumplimiento
- [ ] Aprobacion del Manual de Prevencion LA/FT/FP
- [ ] Registro de bases de datos ante AAIP (Ley 25.326)
- [ ] Contratacion de fiduciario financiero autorizado
- [ ] Redaccion y aprobacion de Terminos y Condiciones
- [ ] Redaccion y publicacion de Politica de Privacidad
- [ ] Implementacion del sistema KYC/AML
- [ ] Auditoria de smart contracts (al menos 2 firmas independientes)
- [ ] Contratacion de seguros (RC profesional, cyber, D&O)
- [ ] Designacion de asesores legales y tributarios permanentes
- [ ] Implementacion de sistema de monitoreo de transacciones
- [ ] Pruebas de penetracion (pentest) de la plataforma
- [ ] Plan de contingencia y continuidad del negocio aprobado

#### Pre-Lanzamiento de Cada Emision

- [ ] Contrato de fideicomiso suscripto y formalizado
- [ ] Solicitud de autorizacion de oferta publica ante CNV
- [ ] Solicitud de autorizacion de representacion digital ante CNV
- [ ] Prospecto aprobado por CNV
- [ ] White paper publicado
- [ ] Calificacion de riesgo obtenida
- [ ] Tasacion independiente del activo subyacente
- [ ] Smart contracts auditados y desplegados
- [ ] Poliza de seguro sobre el activo subyacente
- [ ] Apertura de cuentas bancarias del fideicomiso
- [ ] Verificacion de separacion patrimonial efectiva
- [ ] Comunicacion al mercado (aviso de suscripcion)

### 8.2 Matriz de Riesgos Legales

| Riesgo | Probabilidad | Impacto | Mitigacion | Responsable |
|--------|-------------|---------|------------|-------------|
| Cambio regulatorio desfavorable | Alta | Alto | Monitoreo continuo, diversificacion regulatoria, participacion en consultas publicas | Directorio + Legal |
| Falla en smart contract con perdida de fondos | Baja | Critico | Auditorias multiples, seguros, fondo de contingencia, mecanismo de pausa | CTO + Legal |
| Incumplimiento KYC/AML | Media | Alto | Capacitacion, sistemas automatizados, supervisiones periodicas | Oficial de Cumplimiento |
| Demanda por inversor insatisfecho | Alta | Medio | Disclosure robusto, mecanismo de disputas, seguros RC | Legal |
| Sancion de la CNV | Baja | Alto | Compliance proactivo, comunicacion fluida con regulador | Legal + Compliance |
| Sancion de la UIF | Baja | Alto | Manual actualizado, capacitacion, auditorias internas | Oficial de Cumplimiento |
| Impugnacion de la estructura fiduciaria | Baja | Critico | Asesoria legal especializada, documentacion robusta | Legal externo |
| Violacion de datos personales (data breach) | Media | Alto | Seguridad informatica, plan de respuesta, seguros cyber | CISO + Legal |
| Oferta transfronteriza no autorizada | Media | Alto | Geoblocking, verificacion de jurisdiccion, disclaimers | Legal + Tech |
| Conflicto de intereses no revelado | Media | Medio | Politica de conflictos, comite independiente, auditorias | Directorio |

### 8.3 Cronograma Regulatorio Sugerido

| Mes | Actividad | Prioridad |
|-----|-----------|-----------|
| 1-2 | Constitucion societaria, designacion de asesores legales, inicio tramite PSAV ante CNV | Critica |
| 2-3 | Inscripcion UIF, designacion Oficial de Cumplimiento, desarrollo Manual PLA/FT | Critica |
| 3-4 | Desarrollo de documentacion legal (TyC, Politica Privacidad, contratos modelo) | Alta |
| 4-5 | Implementacion sistema KYC/AML, auditorias de smart contracts | Alta |
| 5-6 | Estructuracion primer fideicomiso piloto, seleccion fiduciario | Alta |
| 6-7 | Solicitud oferta publica y representacion digital ante CNV (dentro del sandbox) | Critica |
| 7-8 | Periodo de consultas con CNV, ajustes al prospecto y documentacion | Alta |
| 8-10 | Obtencion de autorizaciones, lanzamiento primera emision tokenizada | Critica |
| 10-12 | Evaluacion operativa, ajustes, planificacion segunda emision | Alta |
| 12-18 | Analisis de expansion LATAM, inicio tramites en primera jurisdiccion adicional | Media |

### 8.4 Glosario de Terminos Clave

| Termino | Definicion |
|---------|-----------|
| **AAIP** | Agencia de Acceso a la Informacion Publica. Autoridad de aplicacion de la Ley 25.326 de Proteccion de Datos Personales. |
| **AML/CFT** | Anti-Money Laundering / Combating the Financing of Terrorism. Prevencion del lavado de activos y financiamiento del terrorismo. |
| **ARCA** | Administracion de Recaudacion y Control Aduanero (ex AFIP). Autoridad tributaria argentina. |
| **Beneficiario** | Persona que recibe los beneficios del fideicomiso. En el contexto de tokenizacion, es el inversor tenedor de tokens. |
| **CCyCN** | Codigo Civil y Comercial de la Nacion (Ley 26.994). |
| **CNV** | Comision Nacional de Valores. Regulador del mercado de capitales argentino. |
| **DDE** | Debida Diligencia Estandar. Nivel intermedio de verificacion del cliente. |
| **DDR** | Debida Diligencia Reforzada. Nivel maximo de verificacion del cliente. |
| **DDS** | Debida Diligencia Simplificada. Nivel basico de verificacion del cliente. |
| **Fideicomisario** | Destinatario final de los bienes a la extincion del fideicomiso. |
| **Fideicomiso financiero** | Fideicomiso donde el fiduciario es entidad financiera o autorizada por CNV, y los beneficiarios son titulares de valores garantizados con los bienes transmitidos. |
| **Fiduciante** | Persona que transmite bienes al fideicomiso (originador). |
| **Fiduciario** | Persona que recibe y administra los bienes fideicomitidos. |
| **GAFI/FATF** | Grupo de Accion Financiera Internacional. Organismo intergubernamental de estandares AML. |
| **KYC** | Know Your Customer. Proceso de identificacion y verificacion del cliente. |
| **LA/FT/FP** | Lavado de Activos, Financiamiento del Terrorismo, Financiamiento de la Proliferacion de armas de destruccion masiva. |
| **PEP** | Persona Expuesta Politicamente. |
| **PSAV** | Proveedor de Servicios de Activos Virtuales. |
| **ROS** | Reporte de Operacion Sospechosa. Comunicacion obligatoria a la UIF. |
| **RWA** | Real World Assets. Activos del mundo real. |
| **Sandbox regulatorio** | Entorno controlado para evaluar el impacto de regulaciones innovadoras. |
| **Smart contract** | Programa informatico autoejecutable desplegado en blockchain. |
| **SPV** | Special Purpose Vehicle. Vehiculo de proposito especial. |
| **TRD** | Tecnologia de Registros Distribuidos (Distributed Ledger Technology / DLT). |
| **UIF** | Unidad de Informacion Financiera. Autoridad AML argentina. |

### 8.5 Normativa de Referencia Consolidada

#### Argentina

| Norma | Materia |
|-------|---------|
| Ley 26.831 (y modif.) | Ley de Mercado de Capitales |
| Ley 26.994 - CCyCN Arts. 1666-1707 | Fideicomiso y dominio fiduciario |
| Ley 25.246 (modif. por 26.683 y 27.739) | Prevencion del lavado de activos |
| Ley 25.326 | Proteccion de datos personales |
| Ley 25.506 | Firma digital |
| Ley 27.739 (2024) | Incorporacion PSAV como sujetos obligados UIF |
| RG CNV 994/2024 | Registro de PSAV |
| RG CNV 1058/2025 | Actualizacion regimen PSAV |
| RG CNV 1069/2025 | Tokenizacion de valores negociables (1ra etapa) |
| RG CNV 1081/2025 | Expansion del regimen de tokenizacion (2da etapa) |
| RG CNV 1080/2025 | Requisitos patrimoniales de agentes del mercado |
| Res. UIF 49/2024 | Regimen de PSAV ante UIF |
| Res. UIF 30-E/2017 (y modif.) | Sujetos obligados - entidades financieras |
| Res. UIF 134/2018 | Definicion y categorias de PEP |
| Decreto 895/2016 | Definicion de PEP |
| Decreto 918/2012 | Reglamentacion Ley 25.246 |

#### Brasil

| Norma | Materia |
|-------|---------|
| Lei 14.478/2022 | Marco legal de activos virtuales |
| Resolucao CVM 175/2022 | Fondos de inversion |
| Resolucao CVM 88/2022 | Crowdfunding de inversion |
| LGPD (Lei 13.709/2018) | Proteccion de datos personales |

#### Mexico

| Norma | Materia |
|-------|---------|
| Ley Fintech (2018) | Instituciones de Tecnologia Financiera |
| Ley del Mercado de Valores | Regulacion de valores |
| LFPIORPI | Prevencion de lavado de activos |
| LFPDPPP | Proteccion de datos personales |

#### Colombia

| Norma | Materia |
|-------|---------|
| Decreto 2555/2010 (y modif.) | Marco del sistema financiero |
| Decreto 1357/2018 | Financiacion colaborativa |
| Ley 1581/2012 | Habeas Data / Proteccion de datos |
| Proyecto de Ley de Activos Virtuales | En tramite legislativo |

#### Chile

| Norma | Materia |
|-------|---------|
| Ley 21.521 (2023) | Ley Fintech |
| Ley 18.045 | Ley del Mercado de Valores |
| Ley 19.628 / Ley 21.719 (2024) | Proteccion de datos personales |

---

## CONTROL DE VERSIONES

| Version | Fecha | Autor | Cambios |
|---------|-------|-------|---------|
| 1.0 | 2026-02-25 | Equipo Legal (borrador inicial) | Creacion del documento original |
| 2.0 | 2026-02-25 | Equipo Legal (revision ampliada) | Reestructuracion completa. Incorporacion de RG CNV 1069/2025, 1081/2025, Res. UIF 49/2024, detalle del sandbox regulatorio, expansion de secciones de compliance, proteccion al inversor, smart contracts y expansion LATAM. |

---

## PROXIMOS PASOS RECOMENDADOS

1. **Inmediato (Semana 1-2):** Contratar estudio juridico especializado en fintech/mercado de capitales argentino para revision y validacion de este marco. Priorizar estudios con experiencia en tokenizacion ante la CNV.

2. **Corto plazo (Mes 1-2):** Iniciar tramites de inscripcion como PSAV ante CNV y como sujeto obligado ante UIF. Evaluar opciones de fiduciarios financieros autorizados. Designar Oficial de Cumplimiento.

3. **Mediano plazo (Mes 3-6):** Desarrollar documentacion legal definitiva (contratos, prospectos, manuales de compliance) con asesoria del estudio juridico. Implementar sistemas KYC/AML y monitoreo de transacciones.

4. **CRITICO - SANDBOX:** Asegurar que la primera emision tokenizada este presentada ante la CNV antes del cierre del sandbox (21 de agosto de 2026). Los plazos administrativos pueden ser extensos. Considerar que pueden haber cambios regulatorios adicionales a partir de abril de 2026.

5. **Expansion LATAM (Mes 12+):** Iniciar evaluacion detallada de la primera jurisdiccion de expansion (se recomienda Chile por la claridad de su Ley Fintech 2023, o Brasil por el tamano del mercado), contratando asesoria legal local en la jurisdiccion elegida.

---

*Documento preparado como marco de referencia preliminar. Requiere validacion por asesoria legal especializada antes de cualquier implementacion. Las referencias normativas deben verificarse al momento de su aplicacion, dado el caracter dinamico de la regulacion en esta materia.*
