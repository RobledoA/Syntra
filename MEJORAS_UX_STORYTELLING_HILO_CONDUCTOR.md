# Consolidado de Mejoras: Experiencia de Usuario (UX/UI), Storytelling e Hilo Conductor
**Proyecto:** Syntra Consulting · Caso de Estudio EIA (Emprendimientos Inmobiliarios Arenales S.A. / Madero Este)  
**Fecha:** 30 de Noviembre de 2026  
**Documento:** Informe Técnico y Estratégico de Mejoras Implementadas  

---

## 1. Experiencia de Usuario (UX) y Responsive Design Mobile

### A. Corrección Estructural del Viewport y Eliminación de Scroll Horizontal
- **Control de Desbordamiento:** Se aplicaron reglas globales en `styles.css` sobre `html, body` con `overflow-x: hidden; max-width: 100vw;` para prevenir fugas de ancho provocadas por elementos decorativos.
- **Redimensionamiento de Elementos Gráficos:** Los elementos abstractos como `.cutout-circle` (que medían 320px de ancho fijo y rompían pantallas de smartphones) se adaptaron proporcionalmente mediante media queries a 180px–220px.

### B. Corrección de Componentes Críticos en Dispositivos Móviles
- **Tarjetas en Cascada (Stacking Cards):** En `index.html`, la sección de proceso metodológico utilizaba `position: sticky` con desplazamientos progresivos que en pantallas menores a 768px provocaban solapamiento ilegible. Se reconfiguró a flujo vertical nativo en mobile (`position: relative !important; top: auto !important`).
- **Carrusel 3D Interactivo:** En `script.js`, se ajustaron las coordenadas de traslación y rotación de las tarjetas inactivas (`±40px` y rotación de `-12deg` en lugar de `±76px`), evitando que las flechas de navegación quedaran tapadas o que las tarjetas se salieran del viewport.
- **Tablas con Scroll Horizontal Asistido:** En `3-evaluar-opciones.html`, la tabla de evaluación multicriterio RFP y Costo Total (CTP) se envolvió en contenedores responsivos (`.table-scroll-wrap` con ancho mínimo de seguridad de 640px) acompañados de un indicador visual (`.table-scroll-hint`) para guiar la interacción táctil.
- **Prevención de Zoom Automático en iOS:** Se estandarizó el tamaño de fuente de inputs y textareas en `16px` para evitar el molesto zoom forzado de Safari móvil al interactuar con formularios.
- **Barra de Navegación del Recorrido (EIA Journey Tracker):** En resoluciones móviles, la barra de 6 pasos ahora cuenta con scroll horizontal suave (`overflow-x: auto; -webkit-overflow-scrolling: touch;`), permitiendo saltar ágilmente entre fases sin ocupar media pantalla de altura.

---

## 2. Storytelling y Arquitectura de la Información

### A. Limpieza Visual y Espacio de Lectura
- **Descongestión del Hub Principal (`eia.html`):** Se eliminó el layout lateral restrictivo (`2fr 1fr`) que comprimía el texto introductorio y la descripción de locatarios contra la barra de gobernanza. Se otorgó ancho completo al cuerpo de lectura, mejorando drásticamente la legibilidad editorial.
- **Ubicación Orgánica del Equipo Sponsor:** La sección de *Equipo Sponsor & Gobernanza* (Dora Poceiro, Guillermo Pizzoglio, Luis Celli e Infosud IT SRL) fue reposicionada estratégicamente inmediatamente debajo de las tarjetas de *"Propósito Actual"* y *"Aspiración Futura"*, dando sentido de autoría y jerarquía antes de ingresar al detalle operativo.
- **Limpieza de Prefijos Repetitivos:** Se eliminó el texto redundante `"Fase [I-V] · "` en los kickers de capítulos de `eia.html`, manteniendo solo los títulos temáticos directos (*Identidad & Contexto Operacional*, *Metas Corporativas*, *Cadena de Valor*, etc.).
- **Ajustes de Claridad en Métricas y Textos:**
  - En la tarjeta resumen de la solución se retiró la ambigüedad de *"en RFP"*.
  - En la métrica de contratos vigentes se eliminó la sigla técnica innecesaria `(USD/UVA)`.
  - En el hero de `index.html` se quitó la sobrecarga de títulos para abrir con el mensaje de impacto directo.

### B. Precisión Conceptual y Rigor Metodológico
- **Causa Raíz Real:** Se corrigió la narrativa para dejar en claro que el problema no se originó en Tango ERP, sino en la **inexistencia previa de procesos estandarizados** y el traspaso artesanal de contratos (papel y WhatsApp).
- **Estatus Real del CLM:** Se ajustó la narrativa de la recomendación: el CLM no fue impuesto ni dado por comprado, sino que fue **evaluado técnicamente para que la Gerencia General tome la decisión fundada de implementarlo o no**.
- **Ampliación del Modelo CMM a 5 Niveles:** En `1-entender-la-organizacion.html` y `eia-charts.js`, el gráfico interactivo de madurez que mostraba solo 4 niveles fue expandido al estándar completo de 5 niveles (incorporando *Nivel 5: Optimizado*).
- **Estandarización de las 4 Plataformas del RFP:** Se unificaron en todos los gráficos, tablas comparativas y análisis de frontera eficiente las 4 herramientas evaluadas: **Webdox**, **Calipso**, **Tango** y **Microsoft 365**.

---

## 3. Implementación del Hilo Conductor

### A. Propósito Narrativo
Para evitar que el caso pareciera una serie de entregables aislados o meros documentos académicos, se estableció un **hilo conductor de causa y efecto** que guía al lector a lo largo de la historia de transformación.

### B. Mecanismo de Hilo Conductor hacia la Fase Siguiente
Al pie de cada fase, inmediatamente antes de los botones de navegación, se implementó una tarjeta destacada de enlace reflexivo (`.hilo-transition-card`):

1. **De Fase 01 a Fase 02 (`Hilo Conductor hacia la Fase 02`):**  
   *Del Diagnóstico del Dolor a la Arquitectura de Solución.*  
   Explica que cuando el relevamiento constata procesos inexistentes (CMM 1) y traspasos informales, no alcanza con pedirle al personal que "cargue mejor los datos"; se vuelve obligatorio diseñar una Arquitectura To-Be en 4 capas.
2. **De Fase 02 a Fase 03 (`Hilo Conductor hacia la Fase 03`):**  
   *Del Modelo Conceptual a la Selección de Proveedores.*  
   Definido el Escenario 4 (adquirir un CLM SaaS e integrarlo modularmente protegiendo la inversión en Tango), se plantea la pregunta lógica de negocio: ¿cuál es la mejor herramienta del mercado al menor costo total de propiedad?
3. **De Fase 03 a Fase 04 (`Hilo Conductor hacia la Fase 04`):**  
   *De la Evaluación de Opciones a la Automatización Asistida.*  
   Muestra que Webdox lidera la frontera eficiente resolviendo repositorio y firmas, pero surge el cuello de botella operativo: ¿cómo transcribir contratos complejos de 40 páginas con cláusulas de indexación UVA sin error humano? Eso abre paso al prototipo de IA Generativa.
4. **De Fase 04 a Fase 05 (`Hilo Conductor hacia la Fase 05`):**  
   *De la Validación Técnica al Plan Integral de Decisión.*  
   Validados el CLM y el prototipo de IA con supervisión humana, se arriba a la instancia decisiva para la dirección de EIA: cronograma de 11 meses, TCO consolidado a 3 años y gobernanza operativa.
5. **Cierre Reflexivo Final en Fase 05 (`Balance Metodológico Final · Hilo Conductor Completo`):**  
   *De la Ausencia de Procesos a la Decisión Ejecutiva.*  
   Cierra la historia recordando que el primer paso real no requiere presupuesto tecnológico de IT: **Recomendación Clave Transversal de Cero Costo: Empezar a medir y documentar la línea base del circuito YA**.

---

## 4. Profundización del RFP y Documentación de Soporte

### A. Incorporación de las 8 Condiciones Excluyentes (Templates 06 y 07)
En `3-evaluar-opciones.html` se agregaron las 8 reglas innegociables del pliego licitatorio:
1. *Repositorio Único*
2. *Perfiles Diferenciados (RBAC)*
3. *Trazabilidad de Auditoría*
4. *Gestión de Vencimientos y Alertas a 90/60/30 días*
5. *Intercambio de Datos con Tango ERP*
6. *Soporte y Capacitación Formal*
7. *Claridad de Costos Recurrentes*
8. *Requisitos de Seguridad y Respaldo*

### B. Desglose Numérico y Frontera Eficiente
- Se documentó la regla de ponderación de los 77 ítems: Funcional (35%), Proveedor (30%), Técnico (20%) y Económico (15%).
- Se fundamentó la razón matemática de por qué **Tango** ($76.288 · 53,4%) y **Calipso** ($84.855 · 64,8%) son alternativas estrictamente dominadas.
- Se explicó en detalle qué significan los **USD 6.475 de diferencia a 3 años (~USD 180/mes)** entre Microsoft 365 y Webdox CLM: comprar la solución nativa lista para usar sin necesidad de programar ni mantener aplicaciones a medida sobre SharePoint.
- Se remarcó que Webdox presenta el **desembolso de entrada más accesible en el Año 1 (USD 24.050)**.

### C. Mapeo Oficial de Enlaces a Google Drive (T-01 a T-11)
Se relevaron y conectaron de forma directa los 11 entregables oficiales en los botones de anexos documentales:
- **T-01:** Caso de Negocio y Relevamiento Organizacional (`1R5PXQuXt01RTFB-nly46LU9t8cVZJVFr`)
- **T-02:** Arquitectura Empresarial Actual (`1z30hwufL9v5X9AorxZjGylEXwkNedAk4`)
- **T-03:** Visión de Arquitectura Empresarial Destino (`1bTXHz9HRTo1LOBZIzhVBBWKY_BSIFjn6`)
- **T-04:** Matriz de Brechas y Análisis de Escenarios (`1aP-oFSi99I2oCw5l5SzIETjX4OsB3hkq`)
- **T-05:** Alcance y Mercado de Soluciones (`1MgpI-A8JGkHfZsujiFMVpsnwCygrLYsE`)
- **T-06:** Matriz RFP (`1p5A-mVoy6tTK9Mrm7tmYqtLY2yZFYm6U`)
- **T-07:** Comparación y Evaluación Económica (`1w2uN3pG497MqkxEXVgAj5OaAyS11CuZV`)
- **T-08:** Análisis de Propuesta Comercial y Selección (`1JVddnU0EIidlyHJ_1dhOEwk_L9ar26qf`)
- **T-09:** Oportunidad de Innovación con IA (`1JV9fQtgPYsdb4VtOT6DPrlzq1CUX9Lhj`)
- **T-10:** Diseño y Validación de Solución IA (`1jJ3kysp9j4FXtQMunLHpL6kJ_VQBGwrH`)
- **T-11:** Carpeta de Cierre del Proyecto (`1xOm3OdCKKCjckehVkhuSz0wABnoqFOnC`)
