# Cloud Observability Platform on AWS

An end-to-end Cloud Observability Platform built on AWS featuring metrics collection, centralized log aggregation, AWS CloudWatch integration, Grafana dashboards, real-time Slack alerting, and an AI-powered root-cause analysis layer.

> **Scope Note:** Phases 1–7 form the **MVP** observability platform. **AI-powered analysis is strictly in Phase 8 (Next Level / Stage 2)** after the MVP is complete and verified.

---

## Architecture Graph

### System Architecture (MVP + Next Level AI)

```mermaid
flowchart LR
    subgraph AWS["AWS Cloud"]
        EC2["EC2 Linux Instance & App"]
        NE["Node Exporter"]
        AL["Grafana Alloy"]
        AWSSVC["AWS Services"]
        CW["AWS CloudWatch"]

        EC2 --> NE
        EC2 --> AL
        AWSSVC --> CW
    end

    subgraph OBS["Observability Stack"]
        PROM["Prometheus (Metrics)"]
        LOKI["Grafana Loki (Logs)"]
        GRAF["Grafana (Dashboards & Alerting)"]

        NE -->|Scrape Metrics| PROM
        AL -->|Ship System & App Logs| LOKI
        PROM -->|Data Source| GRAF
        LOKI -->|Data Source| GRAF
        CW -->|Data Source| GRAF
    end

    subgraph ALERT["MVP Alerting"]
        SLACK["Slack -> DevOps Engineer"]
        GRAF -->|Alert Notifications| SLACK
    end

    subgraph AI["Phase 8: Next Level — AI Observability (Not MVP)"]
        HOOK["Grafana Webhook"]
        NODE["Node.js AI Analysis Backend"]
        OLLAMA["Ollama Local LLM (M2 Mac 8GB)"]
        FALLBACK["Online AI API (Fallback Only)"]

        GRAF -->|Alert Payload| HOOK
        HOOK --> NODE
        LOKI -->|Query Context Logs| NODE
        NODE --> OLLAMA
        NODE -.->|If Needed| FALLBACK
        NODE -->|Root-Cause & Fix Suggestions| SLACK
    end
```

### Delivery Roadmap Flow

```mermaid
flowchart TD
    P1["Phase 1: AWS Foundation"] --> P2["Phase 2: Metrics Monitoring"]
    P2 --> P3["Phase 3: Centralized Logging"]
    P3 --> P4["Phase 4: AWS Monitoring"]
    P4 --> P5["Phase 5: Grafana Dashboards"]
    P5 --> P6["Phase 6: Alerting & Slack"]
    P6 --> P7["Phase 7: Testing & Documentation (MVP Complete)"]
    P7 --> P8["Phase 8: AI-Powered Observability (Next Level)"]
```

---

## Final Architecture Summary

### MVP (Phases 1–7)
- **Infrastructure:** AWS EC2 + AWS Services
- **Metrics:** Prometheus (+ Node Exporter)
- **Logs:** Alloy + Loki
- **AWS Data:** CloudWatch
- **Visualization & Alerting:** Grafana — Dashboards & Alerts
- **Notification:** Slack → DevOps Engineer

### Next Level — AI (Phase 8)
- **Pipeline:** Grafana Webhook → Node.js Backend → Ollama AI (with optional Online AI API fallback) → Slack

---

## Project Structure

```text
cloud-observability/
├── website/
├── nginx/
├── prometheus/
├── loki/
├── alloy/
├── grafana/
├── docker-compose.yml
└── README.md
```

---

## Progress Tracker

**Overall Progress:** `0 / 8 Phases Completed`

| Phase | Title | Scope | Status |
| :---: | :--- | :--- | :---: |
| 1 | AWS Foundation | MVP | ⬜ Not Started |
| 2 | Metrics Monitoring | MVP | ⬜ Not Started |
| 3 | Centralized Logging | MVP | ⬜ Not Started |
| 4 | AWS Monitoring | MVP | ⬜ Not Started |
| 5 | Grafana Dashboards | MVP | ⬜ Not Started |
| 6 | Alerting & Slack | MVP | ⬜ Not Started |
| 7 | Testing & Documentation | MVP | ⬜ Not Started |
| 8 | AI-Powered Observability | Next Level (AI) | ⬜ Not Started |

---

## Project Roadmap

### 1. Phase 1 — AWS Foundation
- [ ] AWS account and region setup
- [ ] EC2 Linux instance launch
- [ ] SSH connection
- [ ] Security Groups configuration
- [ ] Basic Linux commands and server setup

### 2. Phase 2 — Metrics Monitoring
- [ ] Prometheus install
- [ ] Node Exporter setup
- [ ] EC2 CPU, RAM, Disk monitoring
- [ ] Verify Prometheus targets

### 3. Phase 3 — Centralized Logging
- [ ] Loki install
- [ ] Alloy install
- [ ] Collect system logs
- [ ] Collect application logs
- [ ] Search logs in Loki

### 4. Phase 4 — AWS Monitoring
- [ ] CloudWatch integration
- [ ] Collect AWS metrics
- [ ] Access CloudWatch logs
- [ ] Grafana CloudWatch data source setup

### 5. Phase 5 — Grafana Dashboards
- [ ] Grafana install
- [ ] Prometheus data source
- [ ] Loki data source
- [ ] CloudWatch data source
- [ ] Server monitoring dashboard
- [ ] Logs dashboard

### 6. Phase 6 — Alerting & Slack
- [ ] CPU / RAM alerts
- [ ] Disk usage alerts
- [ ] Application error alerts
- [ ] Grafana Alerting setup
- [ ] Slack integration
- [ ] End-to-end alert testing

### 7. Phase 7 — Testing & Documentation
- [ ] Test server failures
- [ ] Generate sample application errors
- [ ] Verify metrics, logs, and alerts
- [ ] Architecture diagram
- [ ] Screenshots
- [ ] GitHub README and project documentation
- [ ] AWS resources shutdown / cleanup

### 8. Phase 8 — AI-Powered Observability (Next Level)
> *AI phase — not part of MVP*

- [ ] Node.js AI Analysis Backend
- [ ] Ollama on M2 Mac (8GB RAM)
- [ ] Test a lightweight local model
- [ ] Grafana Webhook integration
- [ ] Loki logs + alert data AI analysis
- [ ] Root-cause analysis
- [ ] Predictable error classification
- [ ] Suggested fixes
- [ ] AI analysis → Slack
- [ ] Online AI API fallback only if needed
