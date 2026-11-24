# Parche al roadmap original: de 28 semanas por disciplina a 32 semanas por proyectos

Se aplica sobre `roadmap-28-semanas.md` (el archivo con el anexo de recursos incluido). Cada bloque indica qué hacer con la sección original y, cuando corresponde, el texto nuevo listo para pegar.

**Leyenda de operaciones:** 🔁 REEMPLAZAR · ➕ AGREGAR · ➖ ELIMINAR · ✅ MANTENER

**Resumen del cambio**

- Ritmo: de 5 jornadas de 2 h 30 a **5 jornadas de 1 h 30 (hasta 2 h como máximo)**.
- Duración: de 28 a **32 semanas** (con jornadas más cortas, 350 h ya no entran).
- Estructura: de 7 etapas por disciplina a **8 sprints por proyecto**, donde cada semana mezcla varios fundamentos y la teoría aparece justo cuando el proyecto la necesita.
- Dos vías que avanzan juntas: **Vía A** (tu modelo propio de IA) y **Vía B** (plataforma B2B monetizable).
- Se agrega una etapa de **mercado** (precios, validación con clientes, cobro).

---

## 1. Encabezado del documento

**Operación:** 🔁 REEMPLAZAR el título y las líneas de Perfil, Ritmo y Carga.

**Original (borrar):**

```
# Roadmap completo: 28 semanas (sin plazo fijo)
**Ritmo:** 5 jornadas de 2 h 30 (12,5 h/semana) · **Carga total:** 350 h
```

**Nuevo:**

```
# Roadmap por proyectos: AI Engineering + Backend (32 semanas, sin plazo fijo)

**Perfil objetivo:** Full-Stack / Backend Developer con base sólida en Software Engineering y especialización práctica en AI Engineering.
**Objetivo doble:** (A) construir tu propio modelo de IA y entender cómo funciona por dentro; (B) construir una plataforma B2B con IA que puedas monetizar y mostrar en el mercado laboral.
**Ritmo:** 5 jornadas por semana de 1 h 30, con hasta 2 h como máximo · **Carga total:** 240 a 320 h
```

**✅ MANTENER** el bloque "Sobre los links" y el bloque "Idioma" tal como están.

---

## 2. Sección "Cómo es cada jornada"

**Operación:** 🔁 REEMPLAZAR la tabla completa por este esquema semanal.

| Día | Qué hacés |
|---|---|
| Lun | **Planear y aprender lo justo.** Escribís el `README.md` del entregable de la semana (antes del código) y mirás solo el recurso ancla que destraba esa semana. |
| Mar–Jue | **Construir.** Cada jornada: 10–15 min de objetivo del día, 60–75 min construyendo, 10–15 min de registro (qué entendí, qué me trabó, qué sigue). Con 2 h, los 30 min extra van a construir. |
| Vie | **Cerrar.** Tests, README final ("qué aprendí y qué falló") y una demo corta, aunque sea grabada para vos mismo. |

➕ **AGREGAR debajo de la tabla:**

```
**Calentamiento de algoritmos (15 min, 2 veces por semana):** un problema relacionado con lo que estás construyendo. Python hasta la semana 8, TypeScript con Vitest desde la 9. Fuentes: NeetCode, LeetCode, VisuAlgo.
```

---

## 3. Sección "Reglas"

**Operación:** 🔁 REEMPLAZAR la lista completa.

```
- Mínimo 3 jornadas por semana si no llegás a las 5.
- No pasás de sprint sin la demo del último viernes del sprint.
- Si un sprint no sale, repetís una semana (es tu colchón; no hay plazo fijo).
- Si hay que recortar, se protege: modelo propio, RAG/agentes y la plataforma. Lo primero que se cae es la profundización opcional.
- Cada entregable lleva README.md escrito antes que el código y completado al final con "qué aprendí y qué falló".
- Profundización opcional (MIT 18.06, MIT 6.006, Khan, OpenStax): solo cuando un tema del proyecto te quede flojo. Ya no es parte del camino obligatorio.
```

Cambios respecto al original: se quitó "No avanzás de semana sin terminar el entregable del viernes" (ahora el control es por sprint) y se agregó la regla de profundización opcional.

---

## 4. Sección "Hilos transversales"

**Operación:** 🔁 REEMPLAZAR la lista completa.

```
- SQL: aparece desde la semana 1 dentro de proyectos reales: consultas, joins, modelado, índices y EXPLAIN, pgvector, JSONB, transacciones, RLS, backups.
- Testing: pytest desde la semana 2, Vitest y Supertest desde la 9, tests de acceso entre tenants en la 17, contract tests en la 20.
- Matemática justo a tiempo: estadística (S1), álgebra lineal (S2), cálculo y gradiente (S3), backprop (S10), probabilidad y entropía cruzada (S21 a S23).
- Redes: diagnosticar fallas reales (S7); subnetting solo como concepto.
- Plataforma B2B: nace en la semana 4 (antes era la 9) y crece en cada sprint.
- Modelo propio (Vía A): se prepara en S9 a S12 con ML y PyTorch, se construye en S21 a S24 y se despliega dentro de la plataforma en S28.
```

---

## 5. Tabla "Etapas"

**Operación:** 🔁 REEMPLAZAR por el mapa de sprints.

| Sprint | Semanas | Proyecto que sale al final | Vía |
|---|---|---|---|
| 1. Datos reales → primer modelo | 1–4 | Recomendador + predictor + API v0 | A + B |
| 2. Sistemas: Docker, servidor, redes | 5–8 | Plataforma desplegada con CI | B |
| 3. Machine Learning de verdad | 9–12 | Clasificador servido en la plataforma | A + B |
| 4. Embeddings, LLMs y RAG | 13–16 | RAG evaluado dentro de la plataforma | B |
| 5. Producto B2B: multi-tenant y agentes | 17–20 | Plataforma v1 beta | B |
| 6. Tu modelo propio | 21–24 | Mini-GPT propio + modelo fine-tuneado | A |
| 7. Cloud, operación y observabilidad | 25–28 | Plataforma en AWS con tu modelo | B + A |
| 8. Mercado | 29–32 | Producto defendible, cobrable y portfolio | B + A |

---

## 6. Sección "Biblioteca base"

**Operación:** ✅ MANTENER la tabla. ➕ **AGREGAR** esta nota debajo:

```
Los cursos largos (MIT 18.06, MIT 6.006, Khan, OpenStax) pasan a ser profundización opcional. Se consultan solo las clases que un proyecto necesite, no se recorren en orden.
```

---

## 7. Etapas 1 a 7 (semanas 1–28, detalle semanal)

**Operación:** ➖ ELIMINAR todas las secciones "ETAPA 1" a "ETAPA 7" con sus semanas, tablas y guías de armado. ➕ **AGREGAR** en su lugar los 8 sprints siguientes.

> Las guías de armado originales no se tiran: la sección 8 de este parche indica qué guía reutilizar en cada semana nueva.

### Sprint 1 (S1–4): Datos reales → primer modelo

| Sem | Proyecto aplicado | Fundamentos que aparecen | Entregable del viernes |
|---|---|---|---|
| 1 | Elegí un dataset real (por ejemplo del portal de datos abiertos de Argentina, datos.gob.ar 🔶), cargalo en SQLite y analizalo con pandas | SQL básico (SELECT, WHERE, ORDER BY, GROUP BY); estadística descriptiva y valores atípicos; hash maps (Two Sum) | `data-explorer`: reporte con 3 hallazgos y las consultas SQL usadas |
| 2 | Recomendador de artículos o películas por similitud coseno, con vectores y matrices hechos por vos | Álgebra lineal: producto escalar, norma, matrices, coseno; joins; pytest | `recommender`: funciones a mano comparadas con NumPy, con tests |
| 3 | Predictor de precios o consumo con regresión lineal y gradient descent escrito a mano | Derivadas y gradiente (solo lo necesario); MAE y RMSE; train/test; learning rate | `price-predictor`: notebook con 3 learning rates + `LIMITATIONS.md` |
| 4 | **Plataforma v0:** API CRUD (usuarios y documentos) con PostgreSQL | Modelado de tablas, claves primarias y foráneas; auth básico; tests con Supertest | `platform-api` v0 corriendo en tu máquina, con README de alcance |

**Teoría justo a tiempo:** 3Blue1Brown (álgebra lineal cap. 1–4; cálculo: esencia y derivadas) y Google MLCC (regresión lineal, descenso del gradiente).

### Sprint 2 (S5–8): Sistemas: Docker, servidor, redes

| Sem | Proyecto aplicado | Fundamentos que aparecen | Entregable del viernes |
|---|---|---|---|
| 5 | Contenerizar la plataforma: Dockerfile multi-stage y Compose con API y PostgreSQL con volumen | Comandos Linux dentro del contenedor, volúmenes, variables de entorno; empezás TypeScript y Vitest | Plataforma levantando con `docker compose up`, con README de problemas encontrados |
| 6 | Desplegar en un servidor propio (VM local o VPS barato): SSH con clave, `ufw`, Nginx como proxy y script de backup | Usuarios, permisos, procesos, systemd, logs; SQL: instalar PostgreSQL y hacer backup | Plataforma accesible por Nginx + `RUNBOOK.md` |
| 7 | Diagnóstico de fallas: provocás un puerto cerrado y un DNS roto, y los resolvés capa por capa | IP, puertos, DNS, TCP, HTTP/TLS con `dig`, `curl -v` y Wireshark; subnetting solo como concepto | `network-report`: síntoma, hipótesis, prueba y causa de 2 fallas |
| 8 | **CI/CD básico** con GitHub Actions y un **motor de dependencias entre tareas** (orden topológico y detección de ciclos) como funcionalidad del producto | Grafos, BFS/DFS, tests en CI; SQL: constraints (`CHECK`, `UNIQUE`) | Plataforma v0.5 con CI en verde + motor con tests (incluido el caso de ciclo) |

**Evaluación del sprint:** simulá que la API "no responde" y explicá tu diagnóstico en voz alta: red, DNS, firewall, procesos, puertos y logs.

### Sprint 3 (S9–12): Machine Learning de verdad

| Sem | Proyecto aplicado | Fundamentos que aparecen | Entregable del viernes |
|---|---|---|---|
| 9 | Clasificador de tickets de soporte o de textos cortos (armás un dataset propio de 200+ ejemplos etiquetados) | scikit-learn, precision, recall, F1, matriz de confusión, fuga de datos; SQL: índices y `EXPLAIN` | `ticket-classifier`: informe comparando regresión logística vs Random Forest |
| 10 | Reescribir un clasificador chico como red neuronal en NumPy: forward, backward y actualización de pesos | Backpropagation (a mano en papel primero), regla de la cadena, test contra gradiente numérico | `nn-from-scratch` con manual en papel y gráfico de loss |
| 11 | Pasar el mismo clasificador a PyTorch, reproducible desde un clon limpio | Tensores, `nn.Module`, autograd, `config.yaml`, semilla, guardar y cargar | `pytorch-classifier` con `train.py`, `evaluate.py` y comandos exactos en el README |
| 12 | **Servir el modelo:** microservicio FastAPI que la plataforma consulta y que guarda las predicciones en PostgreSQL | Entrenamiento vs inferencia, versionado de modelos; SQL: reescribir una consulta lenta con índice | Endpoint `/classify` integrado a la plataforma + análisis de 5 errores del modelo |

**Evaluación del sprint:** explicá entrenamiento vs inferencia, detectá un caso de overfitting y reproducí el experimento desde cero.

### Sprint 4 (S13–16): Embeddings, LLMs y RAG

| Sem | Proyecto aplicado | Fundamentos que aparecen | Entregable del viernes |
|---|---|---|---|
| 13 | **Búsqueda semántica** sobre documentos reales de la plataforma con pgvector | Tokenización, embeddings, similitud coseno; SQL: tipos vectoriales y vecino más cercano | `semantic-search`: 20 textos, 10 consultas esperadas y 2 casos donde falla |
| 14 | Servicio de generación con LLM: salida JSON validada con Zod, errores, reintentos, latencia y costo por request | Cómo funcionan los Transformers (atención: Q, K, V), temperature y top-p; SQL: JSONB | Servicio integrado a la plataforma, con tests con respuestas simuladas |
| 15 | **RAG v1:** ingesta, chunking, retrieval con filtros y respuesta con citas | Chunking, top-k, metadata; SQL: full-text search | RAG funcionando + `eval/questions.json` con 10 preguntas |
| 16 | Evaluar y mejorar: búsqueda híbrida (texto + vectores), comparar tamaños de chunk, medir costo y latencia | Métricas de retrieval, groundedness, Ragas | `REPORT.md` con tabla antes/después de cada cambio |

**Evaluación del sprint:** dataset de evaluación, métricas de retrieval, latencia y costo por pregunta.

### Sprint 5 (S17–20): Producto B2B: multi-tenant y agentes

| Sem | Proyecto aplicado | Fundamentos que aparecen | Entregable del viernes |
|---|---|---|---|
| 17 | **Multi-tenancy:** cada empresa cliente ve solo sus datos, con roles y permisos | Row Level Security, auth, JWT, OWASP; SQL: transacciones y `ROLLBACK` | Tests de acceso cruzado (un tenant no ve datos de otro) |
| 18 | **Agente** con tools de lectura y de acción, estado persistente y permisos explícitos | Tool use, workflow vs agente, OWASP Top 10 para LLMs; SQL: tabla de sesiones y mensajes | Agente con `permissions.md` y tests de acciones no autorizadas |
| 19 | Ingesta asíncrona de documentos con colas e idempotencia | BullMQ, idempotencia, bloqueos (`SELECT ... FOR UPDATE`), niveles de aislamiento | Subir un documento 2 veces no duplica datos (con test) |
| 20 | Refactorizar a monolito modular con patrones y decisiones documentadas | Clean/Hexagonal, code smells, Strategy/Adapter/Repository, ADRs, contract tests | Plataforma v1 beta + diagrama + mínimo 3 ADRs |

**Evaluación del sprint:** explicá por qué monolito modular, cuándo separarías servicios y cómo controlás el acceso entre clientes.

### Sprint 6 (S21–24): Tu modelo propio

Aviso honesto: un modelo de lenguaje entrenado desde cero con tus recursos es **educativo**, no va a competir con modelos comerciales. Por eso el sprint tiene dos mitades: entender y construir uno propio (S21–23) y después entrenar uno **útil** para tu producto (S24).

| Sem | Proyecto aplicado | Fundamentos que aparecen | Entregable del viernes |
|---|---|---|---|
| 21 | Mini-GPT: empezás con un modelo de bigramas y lo llevás a self-attention, siguiendo "Let's build GPT" de Karpathy | Probabilidad condicional, entropía cruzada, atención | `mini-gpt` con corpus propio en español (textos públicos que elijas) y pipeline de datos |
| 22 | Entrenar: tokenizador BPE, entrenamiento en GPU gratuita (Colab o Kaggle), curvas de loss | Overfitting, batch size, learning rate, regularización | Modelo entrenado + curvas train/validación |
| 23 | Evaluar con honestidad: perplejidad, comparación con un baseline, muestreo con temperature/top-p | Perplejidad, sesgos del corpus, límites | `MODEL_CARD.md`: datos, métricas, limitaciones y usos no recomendados |
| 24 | **Modelo útil para el producto:** fine-tuning de un modelo chico preentrenado (embeddings, reranker o clasificador) con datos de tu plataforma | Fine-tuning, evaluación contra el baseline actual | Modelo que gana (o pierde, y lo explicás) frente al de la semana 15 en tu dataset de evaluación |

**Evaluación del sprint:** explicá, sin mirar el código, qué hace cada parte de tu mini-GPT y defendé tus métricas.

### Sprint 7 (S25–28): Cloud, operación y observabilidad

| Sem | Proyecto aplicado | Fundamentos que aparecen | Entregable del viernes |
|---|---|---|---|
| 25 | Diseñar la plataforma en AWS: VPC con subred pública y privada, IAM de mínimo privilegio, S3, RDS | IaaS/PaaS/SaaS, región vs zona, responsabilidad compartida, Security Groups; SQL: backup y restauración | `architecture-aws.md` con diagrama, IAM y costo mensual estimado |
| 26 | Infraestructura como código y despliegue automático con rollback | Terraform, GitHub Actions, secretos, migraciones en el pipeline | `terraform plan` guardado + rollback probado |
| 27 | Observar el sistema: trazas, métricas, dashboard y prueba de carga | OpenTelemetry, Prometheus, Grafana, k6; SQL: `pg_stat_statements` | Dashboard + resultados de k6 |
| 28 | Seguridad y simulacro de incidente; desplegar tu modelo propio como servicio dentro de la plataforma | OWASP Top 10, restauración de backup, postmortem | `security-review.md` + `incident-report.md` + modelo propio en producción |

**Evaluación del sprint:** explicá cómo se despliega, cómo se controla el acceso, cómo se monitorea y cómo se investiga un incidente.

### Sprint 8 (S29–32): Mercado

| Sem | Proyecto aplicado | Entregable del viernes |
|---|---|---|
| 29 | Auditar la plataforma (arquitectura, datos, tests, costos) y definir **precios**: cuánto cuesta atender a un cliente (infraestructura + IA) y cuánto cobrar | `audit.md` + backlog priorizado + tabla de costos y planes |
| 30 | **Validar con clientes reales:** hablás con 5 potenciales clientes (pymes, estudios, equipos de soporte), armás landing y onboarding, y probás el cobro en modo de prueba (Stripe test) | Notas de 5 conversaciones + landing + flujo de alta |
| 31 | Calidad final del sistema de IA: dataset de evaluación ampliado, informe de métricas, costos y límites | `ai-report.md` |
| 32 | Portfolio y defensa: README, video demo de 3 minutos, CV, LinkedIn y simulacro de entrevista de 10 minutos con preguntas difíciles | Repo público + demo + defensa ensayada |

**Evaluación final:** defender de punta a punta arquitectura, IA propia, seguridad, despliegue, operación y modelo de negocio.

---

## 8. Qué se reutiliza del roadmap original

**Operación:** ➕ AGREGAR esta sección. Cada guía de armado original sigue siendo válida: se reubica en la semana nueva indicada.

| Semana original | Entregable original | Dónde va ahora | Cambio |
|---|---|---|---|
| 1 | `linear-algebra-lab` | S2 (`recommender`) | Reutilizá los pasos de vectores, matrices y tests; el solver de Gauss es opcional |
| 2 | `transformations-lab` (PCA/SVD) | Opcional | Pasa a profundización; si lo hacés, encaja bien antes de S13 (embeddings) |
| 3 | `gradient-descent-lab` | S3 (`price-predictor`) | Se aplica a un dataset real en vez de una función abstracta |
| 4 | `stats-analysis` | S1 (`data-explorer`) | Se hace antes y sobre datos reales |
| 5 | `algorithm-patterns` | Calentamientos (15 min, 2 veces por semana) | Ya no es un entregable de una semana entera |
| 6 | `task-dependency-engine` | S8 | Intacta: ahora es una funcionalidad del producto |
| 7 | Informe de diagnóstico de red | S7 | Intacta; Packet Tracer pasa a opcional |
| 8 | Servidor documentado con API | S6 | Viene después de Docker (S5) |
| 9 | `ml-regression` + `platform-api` v0 | S3 + S4 | Se separan: la plataforma nace antes |
| 10 | Informe de clasificadores | S9 | Se aplica a tickets reales |
| 11 | `nn-from-scratch` | S10 | Intacta |
| 12 | `pytorch-classifier` | S11 | Intacta; S12 agrega el servicio de modelo |
| 13 | `embeddings-lab` | S13 | Intacta |
| 14 | Servicio de generación | S14 | Intacta |
| 15 | RAG con pgvector y evaluación | S15 | Intacta |
| 16 | Agente con tools, estado y permisos | S18 | Intacta, después de multi-tenancy |
| 17 | `cloud-design.md` | S25 | Se funde con el diseño de AWS |
| 18 | Aplicación contenerizada | S5 | Se adelanta: la plataforma vive en Docker casi desde el inicio |
| 19–20 | Refactor, patrones, ADRs | S20 | Se comprimen en una semana |
| 21–22 | VPC, IAM, S3, RDS, costos | S25 | Se comprimen en una semana |
| 23 | CI/CD y Terraform | S8 (CI básico) y S26 (Terraform) | Se parte en dos |
| 24 | Seguridad, observabilidad, performance | S27–28 | Intacta |
| 25–28 | Auditoría, calidad, seguridad, defensa | S29–32 | Se suma validación de mercado; tests de tenants pasan a S17 y colas a S19 |

---

## 9. Anexo de recursos

**Operación:**

- ✅ MANTENER: "Criterio de esta versión", "Cómo comprobar los subtítulos en 10 segundos" y "Leyenda de estado".
- ➖ ELIMINAR: las tablas "Mapa por semana" (Etapas 1 a 7).
- ➕ AGREGAR: la tabla siguiente, que reasigna los mismos recursos por sprint. Los estados ✅ / 🔶 / ⚠️ se conservan del anexo original; lo marcado como nuevo no fue verificado.

| Sprint | Original (inglés) | Opción en español |
|---|---|---|
| 1 | [3Blue1Brown](https://www.3blue1brown.com/topics/linear-algebra) (álgebra lineal y cálculo), [Google MLCC](https://developers.google.com/machine-learning/crash-course), [SQLBolt](https://sqlbolt.com/), [Kaggle Learn: Pandas](https://www.kaggle.com/learn/pandas) | 🗣️ ✅ [Khan Academy en español](https://es.khanacademy.org/) · 🗣️ ✅ [MathRocks](https://www.youtube.com/c/MathRocks) · ✅ [MLCC en español](https://developers.google.com/machine-learning/crash-course?hl=es-419) · 🗣️ ✅ [UNED: Álgebra Lineal I](https://contenidosdigitales.uned.es/node/70973) (profundización) · SQLBolt con **TR** |
| 2 | [Docker Get Started](https://docs.docker.com/get-started/), [Linux Journey](https://linuxjourney.com/), [Wireshark User Guide](https://www.wireshark.org/docs/wsug_html_chunked/), [GitHub Actions](https://docs.github.com/en/actions) | 🗣️ ✅ [Docker de Novato a Pro](https://cursa.app/es/curso-gratis/docker-de-novato-a-pro-dbai) · 🗣️ ✅ [NetAcad en español: Networking Essentials y Linux 1/2](https://www.netacad.com/es/courses/all-courses) · 🔶 [MDN en español: HTTP](https://developer.mozilla.org/es/docs/Web/HTTP) · el resto con **TR** |
| 3 | [Kaggle: Intro to ML](https://www.kaggle.com/learn/intro-to-machine-learning), [scikit-learn](https://scikit-learn.org/stable/getting_started.html), [3Blue1Brown: redes neuronales](https://www.3blue1brown.com/topics/neural-networks), [Karpathy: micrograd](https://www.youtube.com/watch?v=VMj-3S1tku0), [PyTorch Learn the Basics](https://pytorch.org/tutorials/beginner/basics/intro.html) | 🗣️ ✅ [Universidad del Rosario: Introducción a Machine Learning (edX)](https://edx.org/es/learn/machine-learning/universidad-del-rosario-introduccion-a-machine-learning) · 🗣️ ✅ [Dot CSV: ¿Qué es una Red Neuronal?](https://www.youtube.com/@DotCSV) · 🔶 Dot CSV para PyTorch · 🗣️ ✅ [IBM: ML con Python (edX)](https://edx.org/es/course/aprendizaje-automatico-con-python-una-introduccion-practica) |
| 4 | [HF LLM Course](https://huggingface.co/learn/llm-course), [The Illustrated Transformer](https://jalammar.github.io/illustrated-transformer/), [pgvector](https://github.com/pgvector/pgvector), [LlamaIndex](https://docs.llamaindex.ai/en/stable/), [Ragas](https://docs.ragas.io/) | 🔶 [Dot CSV](https://www.youtube.com/@DotCSV) (transformers) · ✅ [edX: catálogo de IA en español](https://www.edx.org/aprende/inteligencia-artificial) · **Hueco:** sin curso nativo de RAG; documentación con **TR** |
| 5 | [Anthropic: Building effective agents](https://www.anthropic.com/engineering/building-effective-agents), [OWASP Top 10 for LLM Apps](https://genai.owasp.org/llm-top-10/), [PostgreSQL: Row Level Security](https://www.postgresql.org/docs/current/ddl-rowsecurity.html), [BullMQ](https://docs.bullmq.io/), [Refactoring Guru](https://refactoring.guru/design-patterns) | 🔶 [Refactoring Guru en español](https://refactoring.guru/es/design-patterns) · **Hueco:** agentes, colas y sistemas distribuidos sin equivalente verificado; documentación con **TR** |
| 6 *(nuevo)* | [Karpathy: Zero to Hero / "Let's build GPT"](https://karpathy.ai/zero-to-hero.html) 🔶, [HF LLM Course](https://huggingface.co/learn/llm-course) | **Hueco:** sin equivalente nativo verificado. Las clases de Karpathy son en inglés: antes de empezar, hacé la comprobación de subtítulos de 10 segundos |
| 7 | [AWS docs](https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html), [Terraform](https://developer.hashicorp.com/terraform/tutorials/aws-get-started), [OpenTelemetry](https://opentelemetry.io/docs/getting-started/), [k6](https://grafana.com/docs/k6/latest/), [OWASP Top 10](https://owasp.org/www-project-top-ten/) | 🔶 [Microsoft Learn en español](https://learn.microsoft.com/es-es/training/paths/microsoft-azure-fundamentals-describe-cloud-concepts/) (conceptos cloud) · 🔶 selector de idioma de AWS · **TR** para el resto |
| 8 | [Tech Interview Handbook](https://www.techinterviewhandbook.org/), [Google SRE](https://sre.google/sre-book/table-of-contents/), [Make a README](https://www.makeareadme.com/) | Sin equivalente nativo: **TR**. El trabajo propio (README, demo, conversaciones con clientes) lo hacés vos |

➕ **AGREGAR al final de la sección "Lo que no cumplí o no pude verificar":**

```
6. **Recursos nuevos del parche:** no abrí datos.gob.ar ni la página de Karpathy (marcados 🔶). Tampoco confirmé el modo gratuito de los cursos de edX y Coursera, ni un curso de SQL en español de una cátedra concreta.
7. **Sprint 6 (modelo propio):** no hay curso nativo en español verificado para entrenar un GPT desde cero. El recurso ancla es en inglés; confirmá subtítulos reales antes de depender de él.
```