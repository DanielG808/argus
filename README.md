# Argus

Infrastructure Observability & Incident Response Platform

---

## 📖 Overview

Argus is a full-stack infrastructure observability and incident response platform built with modern web technologies.

The platform is designed to simulate and monitor enterprise infrastructure environments through:

- Simulated monitoring agents
- Public uptime monitoring
- Docker service monitoring
- VMware integrations
- Incident management workflows
- Realtime alerting
- Audit logging
- Organization-based multi-tenancy

Argus is intended as a portfolio-grade engineering platform demonstrating:

- Full-stack architecture
- Realtime systems
- Infrastructure monitoring concepts
- SaaS multi-tenancy
- Background job processing
- Enterprise dashboard design
- Incident response workflows

---

# ✨ Features

## Infrastructure Monitoring

- Simulated monitoring agents
- Public URL uptime checks
- Docker container health monitoring
- VMware/vSphere integrations
- Realtime service status updates
- Latency and uptime tracking

## Incident Management

- Automatic incident generation
- Severity classification
- Incident timelines
- Incident assignments
- Kanban workflow board
- Incident acknowledgements
- Resolution tracking

## Alerting

- CPU threshold alerts
- Memory threshold alerts
- Downtime alerts
- Latency alerts
- Alert cooldowns
- Alert history tracking

## Multi-Tenancy

- Organization support
- Member roles
- Organization switching
- Tenant-scoped data isolation

## Observability

- Live metrics streaming
- Service dashboards
- Historical trends
- Audit logs
- Event timelines
- Webhook ingestion

---

# 🏗 Tech Stack

## Frontend

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui
- Zustand

## Backend

- Next.js Route Handlers
- Prisma ORM
- PostgreSQL
- Redis

## Infrastructure

- Docker
- Docker Compose
- VMware/vSphere integrations

## Realtime

- WebSockets or Server-Sent Events

---

# 📂 Project Structure

```txt
argus/
  app/
    dashboard/
    incidents/
    services/
    monitoring/
    alerts/
    settings/

  components/
    dashboard/
    incidents/
    services/
    monitoring/
    charts/
    layout/
    ui/

  lib/
    prisma/
    auth/
    monitoring/
    alerts/
    incidents/
    websocket/

  prisma/
    schema.prisma
    migrations/

  docker/
    compose/

  scripts/
    agents/
    seed/

  public/
```

---

# 🧠 Core Concepts

## Organizations

Argus supports multi-tenant organizations.

Each organization contains its own:

- Services
- Alerts
- Monitoring sources
- Incidents
- Members
- Audit logs

Users may belong to multiple organizations.

---

## Monitoring Sources

Argus supports multiple monitoring sources:

| Source            | Purpose                           |
| ----------------- | --------------------------------- |
| Simulated Agents  | Fake infrastructure metrics       |
| URL Checks        | Public uptime monitoring          |
| Docker Monitoring | Local container health            |
| VMware Collector  | vSphere infrastructure monitoring |
| Webhooks          | External event ingestion          |

---

## Incident Lifecycle

```txt
Monitoring Event
      ↓
Alert Rule Evaluation
      ↓
Incident Creation
      ↓
Workflow Board
      ↓
Resolution
```

---

# 📊 Planned Dashboards

- System Health Dashboard
- Incident Dashboard
- Service Metrics Dashboard
- Alert Management Dashboard
- Timeline & Audit Dashboard
- Integrations Dashboard

---

# 🔥 Realtime Features

- Live metric updates
- Live incident feed
- Realtime alerts
- Live service status changes
- Live workflow board updates

---

# 🔐 Authentication & Authorization

Argus supports:

- Authentication
- Protected routes
- Organization membership
- Role-based access control

Roles include:

- Owner
- Admin
- Member

---

# 🐳 Local Development

## Requirements

- Node.js
- Docker
- PostgreSQL
- Redis

---

## Start Development Environment

```bash
docker compose up -d
```

---

## Install Dependencies

```bash
npm install
```

---

## Run Prisma Migrations

```bash
npx prisma migrate dev
```

---

## Start Development Server

```bash
npm run dev
```

---

# 🚀 Future Enhancements

- Notification providers
- Slack integration
- Discord integration
- Email alerting
- Metrics retention policies
- Advanced analytics
- AI-assisted incident summaries
- Mobile-responsive monitoring views
- SSO support
- Kubernetes integrations

---

# 🎯 Portfolio Goals

Argus is designed to demonstrate competency in:

- Full-stack application architecture
- Modern React/Next.js development
- Infrastructure monitoring concepts
- Realtime systems
- SaaS application design
- Multi-tenant architecture
- Enterprise UI/UX patterns
- Database design
- Background processing
- Observability platforms

---

# 📄 License

MIT
