<div align="center">
  <br />
  <img src="https://raw.githubusercontent.com/hassanMansoor518/supportpilot/main/public/favicon.ico" alt="SupportPilot Logo" width="80" height="80" />
  <h1>SupportPilot</h1>
  <p><strong>Next-Generation Enterprise AI Customer Support & Chatbot SaaS Platform</strong></p>

  <p>
    <a href="https://nextjs.org"><img src="https://img.shields.io/badge/Next.js-15.2-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 15" /></a>
    <a href="https://react.dev"><img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19" /></a>
    <a href="https://www.typescriptlang.org"><img src="https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" /></a>
    <a href="https://www.mongodb.com"><img src="https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" /></a>
    <a href="https://ai.google.dev"><img src="https://img.shields.io/badge/Google%20Gemini-AI%20Engine-4285F4?style=for-the-badge&logo=google-gemini&logoColor=white" alt="Gemini AI" /></a>
    <a href="https://stripe.com"><img src="https://img.shields.io/badge/Stripe-Billing%20Ready-635BFF?style=for-the-badge&logo=stripe&logoColor=white" alt="Stripe" /></a>
    <a href="https://tailwindcss.com"><img src="https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" /></a>
  </p>

  <p>
    <a href="#-overview">Overview</a> •
    <a href="#-key-features">Key Features</a> •
    <a href="#-architecture--workflow">Architecture</a> •
    <a href="#-tech-stack">Tech Stack</a> •
    <a href="#-project-structure">Structure</a> •
    <a href="#-quick-start">Quick Start</a> •
    <a href="#-widget-integration">Widget Integration</a> •
    <a href="#-api-reference">API Reference</a> •
    <a href="#-environment-variables">Environment</a>
  </p>
</div>

---

## 📖 Overview

**SupportPilot** is a production-grade, full-stack SaaS platform architected for modern organizations looking to automate tier-1 and tier-2 customer support. Powered by **Google Gemini AI**, SupportPilot allows teams to configure custom AI support agents trained on proprietary business knowledge, test them in real-time developer sandboxes, track usage metrics, and deploy them across any web property in seconds via an ultra-lightweight, zero-dependency widget.

Built on the latest **Next.js 15 (App Router)**, **React 19**, and **TypeScript**, the platform incorporates a clean 3-tier enterprise architecture (Repositories, Services, Controllers/API Routes) coupled with robust subscription billing, multi-tenant usage metering, and enterprise-level authentication.

---

## ✨ Key Features

### 🤖 Intelligent AI Agent Engine
* **Contextual Knowledge Injection:** Chatbots answer customer questions strictly based on business data and knowledge base rules configured in the dashboard.
* **Strict Guardrails:** Prevents hallucinations by constraining responses to verified company context with fallback support contact routing.
* **Powered by Google Gemini:** Fast, cost-efficient inference utilizing `@google/genai` models (`gemini-3.1-flash-lite`).

### 💬 Embeddable Vanilla JS Widget (`chatBot.js`)
* **Zero Dependencies:** Fully self-contained script (~30 KB) designed to embed anywhere via a simple `<script>` tag.
* **Themeable & Responsive:** Glassmorphism UI, customizable primary brand colors, left/right positioning, custom avatars, and auto-scrolling chat window.
* **Session Persistence:** Remembers user interactions across page reloads using browser local storage.

### 🧪 Interactive Developer Playground
* Test bot responses against arbitrary queries in real time before publishing updates.
* Live chat history management and prompt debugging interface.

### 💳 Tiered Billing & Usage Enforcement
* **Subscription Management:** Tiered plans (e.g., Starter, Pro, Enterprise) with message quotas and feature flags.
* **Usage Quota Metering:** Real-time message counting and API request tracking preventing overages (`usageRepository`).
* **Invoicing & Payment Methods:** Complete checkout, cancellation, and invoice history management.

### 🔐 Enterprise-Grade Security & Authentication
* Multi-provider authentication via **NextAuth.js** (Credentials with `bcryptjs`, Google OAuth, GitHub OAuth).
* Role-Based Access Control (RBAC) and JWT token renewal strategies.
* CORS headers protection on public inference endpoints with API key authorization (`chatbotKey`).

---

## 🏛️ Architecture & Workflow

```mermaid
flowchart TD
    subgraph ClientLayer["🌐 Client & Integration Layer"]
        Widget["Embeddable Chat Widget (chatBot.js)"]
        DashboardUI["SupportPilot Dashboard (Next.js 15 / React 19)"]
        PlaygroundUI["Test Playground Interface"]
    end

    subgraph APILayer["⚡ API & Gateway Layer (Next.js Serverless)"]
        ChatAPI["/api/Chat (CORS & Key Verification)"]
        PlaygroundAPI["/api/playground"]
        BillingAPI["/api/billing & /api/subscriptions"]
        AuthAPI["/api/auth/[...nextauth]"]
    end

    subgraph ServiceLayer["⚙️ Business Logic & Repository Layer"]
        SubService["Subscription Service"]
        UsageRepo["Usage Repository (Rate & Quota Limiter)"]
        SettingsRepo["Settings & Knowledge Base"]
    end

    subgraph ExternalServices["☁️ External Services & Database"]
        GeminiAI["Google Gemini AI API"]
        MongoDB[(MongoDB Atlas)]
        StripeGateway["Stripe Payments Gateway"]
    end

    Widget -->|POST with chatbotKey| ChatAPI
    DashboardUI -->|Session Auth| BillingAPI
    DashboardUI -->|Session Auth| AuthAPI
    PlaygroundUI -->|POST with ownerId| PlaygroundAPI

    ChatAPI --> UsageRepo
    ChatAPI --> SettingsRepo
    BillingAPI --> SubService

    UsageRepo --> MongoDB
    SettingsRepo --> MongoDB
    SubService --> StripeGateway
    SubService --> MongoDB

    ChatAPI -->|Constructed Context Prompt| GeminiAI
    GeminiAI -->|AI Response| ChatAPI
    ChatAPI -->|JSON Response| Widget
```

---

## 🛠️ Tech Stack

| Domain | Technologies Used |
| :--- | :--- |
| **Framework** | [Next.js 15+](https://nextjs.org/) (App Router, Server Components & Route Handlers) |
| **Frontend UI** | [React 19](https://react.dev/), [Tailwind CSS v4](https://tailwindcss.com/), [Framer Motion](https://www.framer.com/motion/), [Lucide Icons](https://lucide.dev/) |
| **Smooth Scrolling** | [Lenis](https://lenis.darkroom.engineering/) |
| **State & Data Fetching** | [TanStack React Query v5](https://tanstack.com/query/latest), [Axios](https://axios-http.com/) |
| **AI Inference** | [Google Gen AI SDK](https://www.npmjs.com/package/@google/genai) (`gemini-3.1-flash-lite`) |
| **Database & ODM** | [MongoDB](https://www.mongodb.com/) via [Mongoose 9.x](https://mongoosejs.com/) |
| **Authentication** | [NextAuth.js 4.x](https://next-auth.js.org/) (JWT Strategy, OAuth & Credentials) |
| **Forms & Validation** | [React Hook Form](https://react-hook-form.com/), [Zod](https://zod.dev/) |
| **Notifications & Mail** | [React Hot Toast](https://react-hot-toast.com/), [Nodemailer](https://nodemailer.com/) |

---

## 📂 Project Structure

```text
supportpilot/
├── public/
│   ├── chatBot.js                  # Standalone embeddable customer chat widget script
│   └── favicon.ico                 # Application favicon
├── src/
│   ├── app/
│   │   ├── api/                    # Serverless API routes
│   │   │   ├── auth/               # NextAuth & registration endpoints
│   │   │   ├── Chat/               # Public AI inference endpoint (Gemini + Widget CORS)
│   │   │   ├── billing/            # Billing overview, invoices, payment methods
│   │   │   ├── chat-history/       # Chat session persistence
│   │   │   ├── chatbot/            # Single chatbot lifecycle & config
│   │   │   ├── chatbots/           # Multi-bot management endpoints
│   │   │   ├── playground/         # Developer testing sandbox API
│   │   │   ├── settings/           # Business knowledge base & bot configuration
│   │   │   ├── subscriptions/      # Subscription plans, checkout & lifecycle
│   │   │   └── usage/              # Metered usage & quota verification
│   │   ├── dashboard/              # Protected dashboard pages
│   │   │   ├── billing/            # Plans, invoices, usage graphs, payment methods
│   │   │   ├── chatbot-settings/   # AI prompt & knowledge base configuration
│   │   │   ├── chatbots/           # Chatbots list & widget code generators
│   │   │   ├── help/               # Help Center articles CMS
│   │   │   ├── integrations/       # Webhooks & 3rd party integration panels
│   │   │   ├── test-playground/    # Interactive real-time bot playground
│   │   │   ├── layout.tsx          # Dashboard sidebar, navigation & breadcrumbs
│   │   │   └── page.tsx            # Analytics overview dashboard
│   │   ├── login/                  # Authentication sign-in page
│   │   ├── register/               # User registration page
│   │   ├── layout.tsx              # Root HTML wrapper & theme providers
│   │   └── page.tsx                # High-converting landing page
│   ├── components/
│   │   ├── billing/                # Subscription plans, invoice cards, usage meters
│   │   ├── help-center/            # Knowledge base search and category browser
│   │   ├── providers/              # TanStack Query & NextAuth Session providers
│   │   ├── sections/               # Landing page hero, features, pricing, testimonials
│   │   └── ui/                     # Reusable design system components
│   ├── hooks/                      # Custom React utility hooks
│   ├── lib/
│   │   ├── auth.ts                 # NextAuth provider strategies & callbacks
│   │   ├── db.ts                   # Cached MongoDB Mongoose client singleton
│   │   ├── stripe.ts               # Server-side Stripe client SDK
│   │   ├── stripeClient.ts         # Browser-side Stripe helpers
│   │   └── apiResponse.ts          # Standardized JSON response envelope
│   ├── middlewares/                # Auth & rate-limiting middleware
│   ├── model/                      # Mongoose data models
│   │   ├── user.model.ts           # Users & authentication accounts
│   │   ├── chatbot.model.ts        # Chatbot instances, keys, styling
│   │   ├── chatHistory.model.ts    # Transcripts & conversation logs
│   │   ├── subscription.model.ts   # Active tenant subscription state
│   │   ├── plan.model.ts           # Plan configurations & tier limits
│   │   ├── invoice.model.ts        # Billing history & invoice records
│   │   ├── paymentMethod.model.ts  # Stored payment references
│   │   ├── usage.model.ts          # Granular monthly message & API usage
│   │   └── setting.model.ts        # Business metadata & Knowledge Base context
│   ├── repositories/               # Data access abstraction layer
│   ├── services/                   # Business domain services
│   ├── types/                      # Shared TypeScript types & interfaces
│   └── validators/                 # Zod validation schemas
├── .env.example                    # Environment variables template
├── package.json                    # Project dependencies & scripts
├── tsconfig.json                   # TypeScript configuration
└── README.md                       # Project documentation
```

---

## 🚀 Quick Start

### Prerequisites
* **Node.js**: v18.18+ or v20+ recommended
* **Package Manager**: `npm`, `yarn`, or `pnpm`
* **MongoDB**: A running MongoDB instance (Local or Atlas)
* **Google Gemini API Key**: Obtainable via [Google AI Studio](https://aistudio.google.com/)

### 1. Clone & Install
```bash
# Clone the repository
git clone https://github.com/hassanMansoor518/supportpilot.git
cd supportpilot

# Install all dependencies
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env.local` and populate the values:
```bash
cp .env.example .env.local
```

### 3. Run Development Server
```bash
npm run dev
```
Navigate to [http://localhost:3000](http://localhost:3000) to view the application.

### 4. Build for Production
```bash
npm run build
npm run start
```

---

## ⚙️ Environment Variables

Create a `.env.local` file in the project root with the following keys:

```env
# ==========================================
# Application Configuration
# ==========================================
NEXT_PUBLIC_APP_URL=http://localhost:3000

# ==========================================
# Database (MongoDB)
# ==========================================
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/supportpilot?retryWrites=true&w=majority

# ==========================================
# NextAuth.js Configuration
# ==========================================
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_super_secret_jwt_key_minimum_32_chars

# OAuth Providers (Optional)
GOOGLE_CLIENT_ID=your_google_client_id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your_google_client_secret
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret

# ==========================================
# AI Engine (Google Gemini)
# ==========================================
GEMINI_API_KEY=AIzaSyYourGeminiApiKeyHere

# ==========================================
# Payment Gateway (Stripe - Optional / Prod)
# ==========================================
STRIPE_SECRET_KEY=sk_test_51...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_51...

# ==========================================
# Email / Notifications (Nodemailer)
# ==========================================
EMAIL_SERVER_USER=your_smtp_user@domain.com
EMAIL_SERVER_PASSWORD=your_smtp_app_password
EMAIL_SERVER_HOST=smtp.gmail.com
EMAIL_SERVER_PORT=587
EMAIL_FROM=SupportPilot <no-reply@supportpilot.com>
```

---

## 🔌 Widget Integration

Integrating the SupportPilot widget into any HTML page, Webflow, Shopify, WordPress, or React app requires just one script tag:

### Standard HTML Script Tag
```html
<!-- Place before closing </body> tag -->
<script
  src="https://your-domain.com/chatBot.js"
  data-chatbot-key="YOUR_CHATBOT_KEY"
  data-primary-color="#0f3387"
  data-position="right"
  data-title="Customer Support"
  data-subtitle="Typically replies instantly"
  data-theme="light"
  async>
</script>
```

### Configurable HTML Attributes
| Attribute | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `data-chatbot-key` | `string` | **Required** | The unique public key of the chatbot created in your dashboard. |
| `data-primary-color`| `hex` | `#0f3387` | Hex code for launcher button and header background. |
| `data-position` | `left \| right` | `right` | Screen corner where the floating launcher appears. |
| `data-title` | `string` | `SupportPilot` | Header title displayed on the chat widget. |
| `data-subtitle` | `string` | `Typically replies...` | Subheading text displayed beneath the title. |
| `data-theme` | `light \| dark` | `light` | Theme styling for the chat container. |

---

## 📡 API Reference

### 1. AI Inference Endpoint (Public with CORS)
`POST /api/Chat`
* **Headers:** `Content-Type: application/json`
* **Body:**
```json
{
  "message": "What are your business hours?",
  "chatbotKey": "bot_key_abc123"
}
```
* **Response (200 OK):**
```json
{
  "success": true,
  "response": "Our business hours are Monday through Friday, 9:00 AM to 6:00 PM EST."
}
```

### 2. Developer Playground Inference (Session Protected)
`POST /api/playground`
* **Body:**
```json
{
  "message": "Can I test how you answer pricing questions?",
  "ownerId": "user_mongo_id",
  "saveHistory": true
}
```

### 3. Chatbot Management
* `GET /api/chatbots` — Retrieve all chatbots belonging to the authenticated user.
* `POST /api/chatbots` — Create a new chatbot with name, prompt guidelines, and styling preferences.
* `GET /api/chatbot?id=:id` — Fetch specific chatbot details and embed credentials.

### 4. Billing & Subscriptions
* `GET /api/billing` — Aggregated billing overview (current tier, quota percentage, next renewal).
* `POST /api/subscriptions/checkout` — Generate Stripe checkout session for plan upgrade.
* `GET /api/usage` — Real-time consumption metrics for current billing cycle.

---

## 🔒 Security & Best Practices

1. **Strict CORS Policy:** `/api/Chat` is configured with controlled CORS headers, allowing external integration while enforcing strict input validation and quota caps per `chatbotKey`.
2. **Quota Limiter:** Automatic checking against tier message limits before querying the AI engine to protect against unexpected token consumption.
3. **Prompt Hardening:** Built-in system prompt isolation ensures the AI assistant strictly uses verified business context and refrains from revealing internal system instructions.
4. **Password Protection:** User passwords are encrypted with `bcryptjs` (salt rounds: 10).

---

## 📄 License

This project is licensed under the **MIT License**. See the [LICENSE](LICENSE) file for more information.

---

<div align="center">
  <sub>Built with ❤️ by Hassan Mansoor. Powered by Next.js & Google Gemini.</sub>
</div>
