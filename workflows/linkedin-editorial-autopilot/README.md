# LinkedIn Editorial Autopilot (`monday.com` + `Groq` + `Buffer`)

> **[ES]** Arquitectura de automatización editorial B2B para LinkedIn con flujo *Human-in-the-Loop*, alojada en infraestructura self-hosted a costo **USD $0/mes**.  
> **[EN]** B2B LinkedIn editorial automation architecture with a *Human-in-the-Loop* workflow, self-hosted at **USD $0/month** infrastructure cost.

---

## 🇪🇸 Español

### 1. Arquitectura General

El sistema automatiza la investigación, redacción, revisión editorial y publicación de contenido técnico B2B en LinkedIn utilizando **monday.com** como centro de control operativo:

1. **Infraestructura Self-Hosted ($0/mes):**
   - **VM:** Google Cloud Compute Engine (`e2-micro`, Ubuntu 24.04 LTS, 2 GB Swap).
   - **Contenedores:** Docker + Docker Compose ejecutando `n8n` 24/7.
   - **Reverse Proxy & SSL:** Caddy Server con renovación automática de certificados HTTPS para recibir webhooks instantáneos sin costo de licencias cloud.

2. **Centro de Control en monday.com (Webhooks + GraphQL):**
   - Cada borrador generado se crea como un ítem en un tablero de monday.com con columnas de texto del post, URL fuente, enlace adjunto, estado editorial y notas de feedback.
   - Un webhook instantáneo conectado a la columna de **Estado** dispara acciones en tiempo real en n8n con verificación automática de *challenge* de monday.com.

3. **Motor de 3 Ramas en n8n + Groq LLM + Buffer:**
   - **Rama 1 — Generación Programada (Cron Lun/Jue 16h + Día 1 y 15):**
     - Lee el historial reciente del tablero vía **monday.com GraphQL API** para evitar temas repetidos.
     - Extrae novedades desde el blog oficial y una fuente secundaria (`SECONDARY_URL`).
     - Envía el contexto a **Groq LLM** para generar título, copy B2B y enlace en formato JSON estricto, creando el ítem en estado de revisión.
     - Los días 1 y 15 del mes genera un post orientado a contacto directo con enlace de agenda.
   - **Rama 2 — Aprobación y Publicación (`Estado: Aprobado`):**
     - Toma el texto aprobado y lo publica directamente en LinkedIn mediante **Buffer GraphQL API** (`createPost` con `linkAttachment`), evitando la verificación corporativa de apps en LinkedIn Developers.
     - Marca el ítem como publicado en monday.com.
   - **Rama 3 — Regeneración o Generación On-Demand (`Estado: Regenerar` / `Generar`):**
     - **Regenerar:** Lee la columna de *Feedback* en monday.com, reenvía el borrador + instrucciones a Groq y actualiza el ítem.
     - **Generar:** Crea un borrador nuevo a pedido a partir del título/tema ingresado manualmente en el tablero.

---

### 2. Configuración de Variables y Credenciales

1. **Importar el workflow:**
   - Importá [`workflow.json`](./workflow.json) en tu instancia de n8n.

2. **Variables en el nodo `Configuración Central`:**
   - `MONDAY_BOARD_ID`: Reemplazá `TU_MONDAY_BOARD_ID` por el ID numérico de tu tablero en monday.com.
   - `COL_*`: Verificá que los IDs de columnas (`COL_TEXTO_POST`, `COL_LINK`, `COL_ESTADO`, `COL_FEEDBACK`, `COL_FUENTE_URL`) coincidan con tu tablero.
   - `SECONDARY_URL`: Reemplazá `https://tu-sitio-empresa.com/soluciones/` por la URL de tu sitio o landing principal.

3. **Nodos a personalizar:**
   - **`Fetch Novedades Empresa`:** Actualizá la URL fuente (`https://tu-sitio-empresa.com/novedades/`).
   - **`Publicar en LinkedIn con Buffer`:** Reemplazá `TU_BUFFER_CHANNEL_ID` por el ID de tu canal de LinkedIn en Buffer.
   - **`Crear Ítem Contacto en monday`:** Reemplazá `https://tu-enlace-de-agenda.com` por tu enlace de Calendly / Bookings / Cal.com.
   - **`Webhook monday.com (Instantáneo)`:** Configurá en monday.com la integración Webhook apuntando a la URL de producción de este nodo (`/webhook/monday-linkedin-control`).

4. **Credenciales en n8n:**
   - **monday.com (`httpHeaderAuth`):** Header `Authorization` con tu API Token v2 de monday.com.
   - **Groq (`httpBearerAuth`):** Bearer Token con tu API Key de Groq.
   - **Buffer (`httpBearerAuth`):** Bearer Token con tu Access Token de Buffer GraphQL API.

---

## 🇬🇧 English

### 1. System Architecture

This system automates B2B technical research, copywriting, editorial review, and publishing on LinkedIn using **monday.com** as the operational control center:

1. **Self-Hosted Infrastructure ($0/month):**
   - **VM:** Google Cloud Compute Engine (`e2-micro`, Ubuntu 24.04 LTS, 2 GB Swap).
   - **Containers:** Docker + Docker Compose running `n8n` 24/7.
   - **Reverse Proxy & SSL:** Caddy Server with automatic HTTPS certificates to handle instant webhooks with zero cloud licensing fees.

2. **monday.com Control Center (Webhooks + GraphQL):**
   - Every generated draft is stored as an item on a monday.com board with columns for post copy, source URL, link attachment, editorial status, and feedback notes.
   - An instant webhook attached to the **Status** column triggers n8n in real time, including automatic monday.com webhook challenge verification.

3. **3-Branch Engine in n8n + Groq LLM + Buffer:**
   - **Branch 1 — Scheduled Generation (Mon/Thu 16:00 + 1st & 15th):**
     - Queries recent board items via **monday.com GraphQL API** to prevent duplicate topics.
     - Scrapes recent updates from the primary blog and a secondary source (`SECONDARY_URL`).
     - Calls **Groq LLM** to output structured JSON (title, B2B copy, link) and creates a draft item in review status.
     - On the 1st and 15th of each month, generates a direct-contact post with a scheduling link.
   - **Branch 2 — Approval & Publishing (`Status: Aprobado`):**
     - Publishes the approved copy to LinkedIn via **Buffer GraphQL API** (`createPost` with `linkAttachment`), bypassing LinkedIn Developers corporate app verification friction.
     - Updates the monday.com item status to published.
   - **Branch 3 — Regeneration & On-Demand (`Status: Regenerar` / `Generar`):**
     - **Regenerate:** Reads the *Feedback* column in monday.com, sends the draft + notes back to Groq, and updates the board item.
     - **Generate:** Creates a new on-demand draft from a manually entered topic/item name.

---

### 2. Variables & Credentials Setup

1. **Import the workflow:**
   - Import [`workflow.json`](./workflow.json) into your n8n instance.

2. **Variables in `Configuración Central`:**
   - `MONDAY_BOARD_ID`: Replace `TU_MONDAY_BOARD_ID` with your numeric monday.com board ID.
   - `COL_*`: Ensure column IDs (`COL_TEXTO_POST`, `COL_LINK`, `COL_ESTADO`, `COL_FEEDBACK`, `COL_FUENTE_URL`) match your board schema.
   - `SECONDARY_URL`: Replace `https://tu-sitio-empresa.com/soluciones/` with your company/landing URL.

3. **Nodes to customize:**
   - **`Fetch Novedades Empresa`:** Update the source URL (`https://tu-sitio-empresa.com/novedades/`).
   - **`Publicar en LinkedIn con Buffer`:** Replace `TU_BUFFER_CHANNEL_ID` with your Buffer LinkedIn channel ID.
   - **`Crear Ítem Contacto en monday`:** Replace `https://tu-enlace-de-agenda.com` with your booking link.
   - **`Webhook monday.com (Instantáneo)`:** Point your monday.com board webhook integration to this node's production URL (`/webhook/monday-linkedin-control`).

4. **n8n Credentials:**
   - **monday.com (`httpHeaderAuth`):** `Authorization` header with your monday.com API v2 token.
   - **Groq (`httpBearerAuth`):** Bearer Token with your Groq API key.
   - **Buffer (`httpBearerAuth`):** Bearer Token with your Buffer GraphQL API token.
