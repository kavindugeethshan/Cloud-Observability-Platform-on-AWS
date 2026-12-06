# Cloud Observability Platform on AWS

[![AWS](https://img.shields.io/badge/AWS-EC2%20%7C%20ap--south--1-FF9900?style=flat&logo=amazonaws&logoColor=white)](https://aws.amazon.com/)
[![OS](https://img.shields.io/badge/OS-Amazon%20Linux%202023-232F3E?style=flat&logo=linux&logoColor=white)](https://aws.amazon.com/linux/amazon-linux-2023/)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=flat&logo=docker&logoColor=white)](https://www.docker.com/)
[![Prometheus](https://img.shields.io/badge/Metrics-Prometheus%20%2B%20Node%20Exporter-E6522C?style=flat&logo=prometheus&logoColor=white)](https://prometheus.io/)
[![Grafana](https://img.shields.io/badge/Dashboards%20%26%20Alerts-Grafana-F46800?style=flat&logo=grafana&logoColor=white)](https://grafana.com/)
[![Loki](https://img.shields.io/badge/Logs-Grafana%20Loki%20%2B%20Alloy-F46800?style=flat&logo=grafana&logoColor=white)](https://grafana.com/oss/loki/)
[![Slack](https://img.shields.io/badge/Alerting-Slack%20Webhook-4A154B?style=flat&logo=slack&logoColor=white)](https://slack.com/)

A containerized **Cloud Observability Platform on AWS** that combines static web hosting with full-stack infrastructure metrics, centralized log aggregation, real-time visualization dashboards, threshold-based alerting, and Slack incident notifications.

**Repository:** [https://github.com/kavindugeethshan/Cloud-Observability-Platform-on-AWS](https://github.com/kavindugeethshan/Cloud-Observability-Platform-on-AWS)

---

## Table of Contents

- [1. Project Overview](#1-project-overview)
- [2. Technology Stack](#2-technology-stack)
- [3. AWS Infrastructure Setup](#3-aws-infrastructure-setup)
- [4. EC2 Deployment Process](#4-ec2-deployment-process)
- [5. Docker Services and Architecture](#5-docker-services-and-architecture)
- [6. Prometheus Configuration](#6-prometheus-configuration)
- [7. Node Exporter Host Monitoring](#7-node-exporter-host-monitoring)
- [8. Grafana Setup and Data Sources](#8-grafana-setup-and-data-sources)
- [9. Grafana Dashboard Configuration](#9-grafana-dashboard-configuration)
- [10. Grafana Alloy and Loki Log Collection](#10-grafana-alloy-and-loki-log-collection)
- [11. Grafana Alerting and Slack Integration](#11-grafana-alerting-and-slack-integration)
- [12. CPU Alert Testing](#12-cpu-alert-testing)
- [13. Troubleshooting and Lessons Learned](#13-troubleshooting-and-lessons-learned)
- [14. AWS Cost Management and Cleanup](#14-aws-cost-management-and-cleanup)
- [15. Project Status](#15-project-status)
- [16. Future Improvements](#16-future-improvements)

---

## 1. Project Overview

The **Cloud Observability Platform on AWS** deploys a static web application (`AWSFlow` built with Next.js and served via Nginx) alongside a self-hosted observability stack running on an Amazon EC2 instance with Docker Compose.

### Why Cloud Observability Matters
In cloud environments, running an application is only half the operational responsibility. Without visibility into host utilization, application logs, and resource saturation, performance degradation and outages go undetected until users are impacted. Observability provides actionable telemetry so DevOps engineers can detect anomalies early, correlate symptoms across metrics and logs, and respond quickly.

### How Metrics, Logs, Dashboards, and Alerts Work Together
1. **Metrics (`Node Exporter` -> `Prometheus`):** System-level telemetry (CPU, memory, disk usage, and network I/O) is exposed by Node Exporter and scraped by Prometheus every 15 seconds.
2. **Logs (`Host Logs` -> `Grafana Alloy` -> `Loki`):** Host log files are tailed by Grafana Alloy, labeled (`job="system"`), and shipped to Loki for centralized indexing and querying.
3. **Visualization (`Grafana`):** Grafana connects to both Prometheus and Loki over the internal Docker network, displaying real-time infrastructure health alongside log streams in a single pane of glass.
4. **Alerting (`Grafana Alerting` -> `Slack`):** Alert rules continuously evaluate PromQL thresholds against Prometheus metrics and push notifications to Slack via an Incoming Webhook when thresholds are breached.

### Repository Layout

```text
Cloud-Observability-Platform-on-AWS/
├── alloy/
│   └── config.alloy              # Grafana Alloy pipeline (file match -> Loki push)
├── grafana/                      # Reserved directory for Grafana assets
├── logs/
│   └── app.log                   # Host log file mounted into Alloy (/var/log/app)
├── loki/
│   └── loki-config.yml           # Loki TSDB & local filesystem storage configuration
├── nginx/
│   ├── Dockerfile                # Builds Nginx image with static website export
│   └── nginx.conf                # Nginx HTTP server block (port 80)
├── prometheus/
│   └── prometheus.yml            # Prometheus global settings and scrape targets
├── website/
│   └── AWS-flow-react-website/   # Next.js static frontend ("AWSFlow")
├── .dockerignore
├── .gitignore
├── docker-compose.yml            # Multi-container stack definition
└── README.md
```

---

## 2. Technology Stack

| Technology | Role in Platform |
| :--- | :--- |
| **AWS EC2** | Virtual compute instance (`t3.medium`) hosting the containerized workload and observability stack. |
| **Amazon Linux 2023** | Lightweight, security-focused AWS Linux distribution used as the EC2 host OS. |
| **Docker** | Container runtime isolating the web server and each observability component. |
| **Docker Compose** | Orchestrates multi-container startup, port mappings, volume mounts, and internal service discovery. |
| **Nginx** | High-performance web server (`nginx:alpine`) serving the static Next.js export (`AWSFlow`) on port `80`. |
| **Prometheus** | Time-series metrics database scraping Prometheus self-metrics and Node Exporter targets every `15s`. |
| **Node Exporter** | Exposes Linux host hardware and OS metrics (CPU, memory, filesystem, network) on port `9100`. |
| **Grafana** | Unified observability UI for querying Prometheus/Loki, building dashboards, and evaluating alert rules. |
| **Grafana Loki** | Log aggregation system configured with TSDB v13 indexing and local filesystem storage. |
| **Grafana Alloy** | Telemetry collector watching `/var/log/app/*.log` and forwarding labeled logs to Loki. |
| **Slack Webhook Integration** | Delivers real-time Grafana alert notifications directly to a DevOps Slack channel. |
| **Git & GitHub** | Version control and remote repository hosting for deployment and documentation. |

---

## 3. AWS Infrastructure Setup

### Compute & Storage Specifications

| Parameter | Value |
| :--- | :--- |
| **AWS Region** | `ap-south-1` (Mumbai) |
| **Availability Zone** | `ap-south-1b` |
| **Instance Type** | `t3.medium` |
| **vCPUs** | 2 |
| **RAM** | 4 GiB |
| **Operating System** | Amazon Linux 2023 |
| **Root Storage** | 20 GB `gp3` EBS volume |
| **Deployment Method** | SSH + Docker / Docker Compose |

### EC2 Security Group Configuration

Access to the instance was governed at the EC2 Security Group layer to separate public web traffic from administrative and internal observability endpoints:

| Port | Service | Access Policy | Notes |
| :---: | :--- | :--- | :--- |
| `22` | SSH | **My IP only** | Restricted administrative access using `.pem` key pair |
| `80` | Nginx / Web | **Public HTTP** (`0.0.0.0/0`) | Serves the `AWSFlow` static web application |
| `3000` | Grafana | **Restricted to My IP** | Web UI for dashboards, Explore, and Alerting |
| `9090` | Prometheus | **Do not expose publicly** | Internal scraping / restricted troubleshooting only |
| `3100` | Loki | **Internal Docker network** | Accessed by Alloy and Grafana via `http://loki:3100` |
| `9100` | Node Exporter | **Internal / restricted** | Scraped by Prometheus via `node-exporter:9100` |
| `12345` | Grafana Alloy | **Internal / restricted** | Alloy HTTP UI / diagnostics port |

> **Security Note:** Never commit or publish SSH private keys (`.pem`, `.key`), `.env` secrets, Grafana passwords, or Slack Incoming Webhook URLs. Both `.gitignore` and `.dockerignore` explicitly exclude private keys and environment files. Additionally, `docker-compose.yml` publishes container ports on the host interface by default, so enforcing strict EC2 Security Group rules (and optionally binding internal ports to `127.0.0.1` in production) is essential.

---

## 4. EC2 Deployment Process

The platform was deployed on Amazon Linux 2023 using the following end-to-end workflow:

### Step-by-Step Deployment

1. **Launch an EC2 instance** (`t3.medium`, Amazon Linux 2023, 20 GB `gp3`) in `ap-south-1b`.
2. **Configure the Security Group** following the port matrix in [Section 3](#3-aws-infrastructure-setup).
3. **Connect using SSH** from your local workstation:
   ```bash
   chmod 400 ~/.ssh/YOUR_KEY.pem
   ssh -i ~/.ssh/YOUR_KEY.pem ec2-user@YOUR_EC2_PUBLIC_IP
   ```
4. **Update Amazon Linux packages:**
   ```bash
   sudo dnf update -y
   ```
5. **Install Git and Docker:**
   ```bash
   sudo dnf install -y git docker
   ```
6. **Install and configure Docker Compose (v2 CLI plugin):**
   ```bash
   sudo mkdir -p /usr/local/lib/docker/cli-plugins
   sudo curl -SL https://github.com/docker/compose/releases/latest/download/docker-compose-linux-x86_64 \
     -o /usr/local/lib/docker/cli-plugins/docker-compose
   sudo chmod +x /usr/local/lib/docker/cli-plugins/docker-compose
   docker compose version
   ```
7. **Start and enable Docker, and grant `ec2-user` Docker access:**
   ```bash
   sudo systemctl enable --now docker
   sudo usermod -aG docker ec2-user
   newgrp docker
   ```
8. **Clone the GitHub repository:**
   ```bash
   git clone https://github.com/kavindugeethshan/Cloud-Observability-Platform-on-AWS.git
   ```
9. **Navigate to the project directory:**
   ```bash
   cd Cloud-Observability-Platform-on-AWS
   ```
   > **Build Context Note:** `nginx/Dockerfile` copies static files from `website/AWS-flow-react-website/out/`. Because `**/out/` is excluded in `.gitignore`, ensure the static `out/` export exists in `website/AWS-flow-react-website/out/` before building the Nginx image on a fresh clone.
10. **Validate the Docker Compose configuration:**
    ```bash
    docker compose config -q
    ```
11. **Start all services in detached mode:**
    ```bash
    docker compose up -d --build
    ```
12. **Verify running containers:**
    ```bash
    docker compose ps
    ```

---

## 5. Docker Services and Architecture

Docker Compose creates a default bridge network for the stack, allowing containers to resolve each other by their Compose service names (`nginx`, `prometheus`, `node-exporter`, `loki`, `alloy`, `grafana`) without hardcoding container IP addresses.

### Architecture & Telemetry Flows

```mermaid
flowchart TB
    USER["User / Browser (HTTP :80)"] -->|Public HTTP| NGINX
    ADMIN["DevOps Engineer (Restricted IP :3000)"] -->|HTTPS / HTTP UI| GRAFANA

    subgraph EC2["AWS EC2 Instance (t3.medium - Amazon Linux 2023)"]
        HOSTFS["Host Root Filesystem (/)"]
        HOSTLOGS["Host Log Directory (./logs)"]

        subgraph COMPOSE["Docker Compose Stack (Default Bridge Network)"]
            NGINX["nginx (:80)\nStatic Next.js Site"]
            NE["node-exporter (:9100)\nHost System Metrics"]
            PROM["prometheus (:9090)\nScrape Interval: 15s"]
            ALLOY["alloy (:12345)\nLog Collector"]
            LOKI["loki (:3100)\nLog Storage (loki-data)"]
            GRAFANA["grafana (:3000)\nDashboards & Alerting (grafana-data)"]
        end
    end

    SLACK["Slack Channel\n(Incoming Webhook)"]

    %% Metrics Flow
    HOSTFS -->|Read-only host mount /host| NE
    NE -->|Scrape :9100| PROM
    PROM -->|PromQL http://prometheus:9090| GRAFANA

    %% Log Flow
    HOSTLOGS -->|Mounted :ro to /var/log/app| ALLOY
    ALLOY -->|Push http://loki:3100/loki/api/v1/push| LOKI
    LOKI -->|LogQL http://loki:3100| GRAFANA

    %% Alert Flow
    GRAFANA -->|Alert Rule Evaluation -> Contact Point| SLACK
```

### Container Breakdown

| Service Name | Image / Build | Host -> Container Port | Persistent Volumes / Mounts | Purpose |
| :--- | :--- | :---: | :--- | :--- |
| `nginx` | Build from `nginx/Dockerfile` (`nginx:alpine`) | `80:80` | Static files baked into image | Serves the `AWSFlow` static website using `nginx/nginx.conf` |
| `prometheus` | `prom/prometheus:latest` | `9090:9090` | `./prometheus/prometheus.yml:/etc/prometheus/prometheus.yml:ro` | Scrapes and stores time-series metrics |
| `node-exporter` | `prom/node-exporter:latest` | `9100:9100` | Host `/` mounted at `/host:ro,rslave` on EC2 *(see [Section 7](#7-node-exporter-host-monitoring))* | Collects EC2 CPU, RAM, disk, and network metrics |
| `loki` | `grafana/loki:latest` | `3100:3100` | `./loki/loki-config.yml` (`:ro`), `loki-data:/loki` | Indexes and stores ingested log streams |
| `alloy` | `grafana/alloy:latest` | `12345:12345` | `./alloy/config.alloy` (`:ro`), `./logs:/var/log/app:ro` | Discovers and tails `*.log` files and pushes to Loki |
| `grafana` | `grafana/grafana:latest` | `3000:3000` | `grafana-data:/var/lib/grafana` | Visualizes metrics/logs and runs alert evaluations |

---

## 6. Prometheus Configuration

Prometheus acts as the central metrics store. It pulls metrics over HTTP from configured targets every **15 seconds** (`scrape_interval: 15s`).

### Actual Repository Configuration (`prometheus/prometheus.yml`)

```yaml
# Global Prometheus settings
global:
  # Collect metrics every 15 seconds
  scrape_interval: 15s

# Configure metric collection targets
scrape_configs:

  # Monitor Prometheus itself
  - job_name: "prometheus"

    # Prometheus exposes its own metrics on port 9090
    static_configs:
      - targets: ["localhost:9090"]

    # Monitor Node Exporter system metrics
  - job_name: "node-exporter"

    # Collect metrics from the Node Exporter container
    static_configs:
      - targets: ["node-exporter:9100"]
```

### How Targets and Data Sources Work
- **`prometheus` job:** Scrapes `localhost:9090` inside the Prometheus container to monitor Prometheus health and ingestion performance.
- **`node-exporter` job:** Scrapes `node-exporter:9100` using Docker's internal DNS resolution to gather EC2 host telemetry.
- **Verifying Targets:** Because port `9090` should not be exposed publicly, verify targets via an SSH tunnel (`ssh -i ~/.ssh/YOUR_KEY.pem -L 9090:localhost:9090 ec2-user@YOUR_EC2_PUBLIC_IP`) and open `http://localhost:9090/targets`, or verify directly inside the network:
  ```bash
  docker compose exec prometheus wget -qO- http://localhost:9090/api/v1/targets
  ```
  Both `prometheus` and `node-exporter` should show state `UP`.
- **Grafana Connection:** Grafana queries Prometheus internally at `http://prometheus:9090`.

---

## 7. Node Exporter Host Monitoring

### Why Mounting Host `/` Is Necessary
Because `node-exporter` runs inside an isolated Docker container, it only inspects the container's virtual filesystem overlay by default. Without access to the EC2 host filesystem, disk metrics such as `node_filesystem_size_bytes` and `node_filesystem_avail_bytes` report container-scoped mounts instead of the actual Amazon Linux 2023 root volume (`/`).

### Troubleshooting Walkthrough
1. **Symptom:** Initial Grafana Disk Usage queries returned no data for `mountpoint="/"`, and only container-internal filesystem mounts appeared in Prometheus.
2. **Root Cause:** The `node-exporter` service in `docker-compose.yml` did not mount the host root filesystem (`/`) or pass `--path.rootfs=/host`.
3. **Fix Applied on EC2:** The host root filesystem was mounted read-only into `/host` with `rslave` propagation, and `--path.rootfs=/host` was added to the container command:
   ```yaml
   node-exporter:
     image: prom/node-exporter:latest
     command:
       - '--path.rootfs=/host'
     volumes:
       - '/:/host:ro,rslave'
     ports:
       - "9100:9100"
     restart: unless-stopped
   ```
4. **Recreate & Verify:**
   ```bash
   docker compose up -d --force-recreate node-exporter
   ```
   After recreating the container, querying `node_filesystem_size_bytes` in Prometheus confirmed that the host root mountpoint `/` (`20 GB gp3` EBS root volume) became available.

> **Repository Sync Note:** The committed `docker-compose.yml` in this repository currently contains the base `node-exporter` block without `--path.rootfs=/host` and `/:/host:ro,rslave`. Ensure those two sections are present in `docker-compose.yml` when deploying to an EC2 host to collect host-level disk metrics.

---

## 8. Grafana Setup and Data Sources

### Accessing Grafana & Initial Setup
1. Ensure port `3000` is restricted to **My IP only** in the EC2 Security Group.
2. Open `http://<EC2_PUBLIC_IP>:3000` in your browser.
3. Sign in with the initial default admin login (`admin` / `admin`) and immediately set a strong new administrator password when prompted (never store or commit credentials in Git).

### Why Docker Service Names Are Used Instead of `localhost`
Inside the Grafana container, `localhost` refers to the **Grafana container itself**, not the EC2 host or sibling containers. Because all services share the Docker Compose bridge network, Grafana reaches Prometheus and Loki using their service names:

| Data Source | Connection URL | Verification |
| :--- | :--- | :--- |
| **Prometheus** | `http://prometheus:9090` | **Connections -> Data sources -> Add data source -> Prometheus** -> Enter URL -> Click **Save & test** (`Successfully queried the Prometheus API.`) |
| **Loki** | `http://loki:3100` | **Connections -> Data sources -> Add data source -> Loki** -> Enter URL -> Click **Save & test** (`Data source successfully connected.`) |

---

## 9. Grafana Dashboard Configuration

> **Provisioning Note:** All dashboards and panels were created **manually in the Grafana UI** and persisted in the `grafana-data` Docker volume. They are not automatically provisioned via YAML/JSON files in the `grafana/` directory.

The following six panels were configured to monitor host resources and application/system logs:

### 1. Server CPU Usage
- **PromQL Query:**
  ```promql
  100 * (1 - avg by (instance) (rate(node_cpu_seconds_total{mode="idle"}[5m])))
  ```
- **Purpose:** Calculates the percentage of non-idle CPU time across all cores over a 5-minute rate window.
- **Grafana Visualization & Unit:** Time series / Gauge — **Percent (`0-100`)**.

### 2. Server RAM Usage
- **PromQL Query:**
  ```promql
  100 * (1 - (node_memory_MemAvailable_bytes / node_memory_MemTotal_bytes))
  ```
- **Purpose:** Tracks real memory utilization based on `MemAvailable` rather than raw free memory (which excludes reclaimable Linux page cache).
- **Grafana Visualization & Unit:** Time series / Gauge — **Percent (`0-100`)**.

### 3. Server Disk Usage
- **PromQL Query:**
  ```promql
  100 * (1 - (node_filesystem_avail_bytes{mountpoint="/", fstype!="tmpfs"} / node_filesystem_size_bytes{mountpoint="/", fstype!="tmpfs"}))
  ```
- **Purpose:** Monitors percentage disk utilization of the EC2 root volume (`/`), excluding `tmpfs` pseudo-filesystems. Requires the host rootfs mount described in [Section 7](#7-node-exporter-host-monitoring).
- **Grafana Visualization & Unit:** Gauge / Stat / Time series — **Percent (`0-100`)**.

### 4. Network Receive / Download
- **PromQL Query:**
  ```promql
  rate(node_network_receive_bytes_total{device!="lo"}[5m]) * 8
  ```
- **Purpose:** Measures inbound network throughput across non-loopback interfaces, converting bytes/sec into bits/sec (`* 8`).
- **Grafana Visualization & Unit:** Time series — **bits/sec (`bps`)**.

### 5. Network Transmit / Upload
- **PromQL Query:**
  ```promql
  rate(node_network_transmit_bytes_total{device!="lo"}[5m]) * 8
  ```
- **Purpose:** Measures outbound network throughput across non-loopback interfaces in bits/sec.
- **Grafana Visualization & Unit:** Time series — **bits/sec (`bps`)**.

### 6. System Logs
- **LogQL Query:**
  ```logql
  {job="system"}
  ```
- **Purpose:** Streams centralized logs collected by Grafana Alloy from `./logs/*.log` and stored in Loki.
- **Grafana Visualization & Unit:** **Logs** panel (displays timestamped log lines).

---

## 10. Grafana Alloy and Loki Log Collection

### Log Pipeline Overview
- **Host log directory:** `./logs`
- **Container log directory:** `/var/log/app` (mounted read-only into `alloy` via `./logs:/var/log/app:ro`)
- **Job label:** `system`
- **Loki push endpoint:** `http://loki:3100/loki/api/v1/push`

### Actual Alloy Configuration (`alloy/config.alloy`)

```hcl
// Discover log files inside the container
local.file_match "system_logs" {
  path_targets = [
    {
      __path__ = "/var/log/app/*.log",
      job      = "system",
    },
  ]
}

// Read discovered log files
loki.source.file "system_logs" {
  targets    = local.file_match.system_logs.targets
  forward_to = [loki.write.local_loki.receiver]
}

// Send collected logs to Loki
loki.write "local_loki" {
  endpoint {
    url = "http://loki:3100/loki/api/v1/push"
  }
}
```

### Actual Loki Storage Configuration (`loki/loki-config.yml`)

```yaml
auth_enabled: false

server:
  http_listen_port: 3100
  grpc_listen_port: 9096

common:
  path_prefix: /loki
  replication_factor: 1
  ring:
    kvstore:
      store: inmemory
  storage:
    filesystem:
      chunks_directory: /loki/chunks
      rules_directory: /loki/rules

schema_config:
  configs:
    - from: "2024-01-01"
      store: tsdb
      object_store: filesystem
      schema: v13
      index:
        prefix: index_
        period: 24h

storage_config:
  tsdb_shipper:
    active_index_directory: /loki/tsdb-index
    cache_location: /loki/tsdb-cache

analytics:
  reporting_enabled: false
```

### Troubleshooting & Log Verification
1. **Issue Encountered:** Log lines written to `/var/log/app` directly on the EC2 host did not appear in Loki or Grafana.
2. **Root Cause:** `docker-compose.yml` maps the project-relative `./logs` directory on the host to `/var/log/app` inside the `alloy` container (`./logs:/var/log/app:ro`), not `/var/log/app` on the host.
3. **Resolution & Verification:**
   - Write a test log entry to the correct host directory (`./logs`):
     ```bash
     echo "INFO: Test log $(date)" >> ./logs/live-test.log
     ```
   - Verify the file is visible inside the `alloy` container:
     ```bash
     docker compose exec alloy ls -la /var/log/app
     docker compose exec alloy tail -n 5 /var/log/app/live-test.log
     ```
   - Verify in Grafana: Open **Explore** (or the **System Logs** dashboard panel), select the **Loki** data source, run `{job="system"}`, and confirm the new timestamped log line appears.

---

## 11. Grafana Alerting and Slack Integration

### Implemented Alert Rule: `High CPU Usage`

| Setting | Configured Value |
| :--- | :--- |
| **Alert Rule Name** | `High CPU Usage` |
| **Folder** | `Cloud-Observability` |
| **Evaluation Group** | `cloud-observability-alerts` |
| **Evaluation Interval** | `1m` |
| **Data Source** | Prometheus |
| **PromQL Query** | `100 * (1 - avg by (instance) (rate(node_cpu_seconds_total{mode="idle"}[5m])))` |
| **Condition / Threshold** | Above `80` (CPU usage > 80%) |
| **Pending Period** | `1m` |
| **Contact Point** | Slack contact point created in Grafana |

> **Scope Clarification:** A RAM usage alert was discussed during design, **but is not implemented**. Only the `High CPU Usage` alert rule was configured and tested.

### Step-by-Step Setup

1. **Create a Slack Incoming Webhook Securely:**
   - In Slack API settings, create a Slack App for your workspace and enable **Incoming Webhooks**.
   - Add a new webhook targeting your dedicated alerts channel (e.g., `#aws-alerts`) and copy the generated webhook URL privately. Never paste webhook URLs into Git files.
2. **Create a Grafana Slack Contact Point:**
   - In Grafana, navigate to **Alerting -> Contact points -> Add contact point**.
   - Select **Slack** as the integration type and paste the webhook URL into the **Webhook URL** field.
3. **Test the Contact Point:**
   - Click **Test** in the contact point configuration and verify a test alert message arrives in the Slack channel.
   - Save the contact point.
4. **Configure and Save the Alert Rule:**
   - Go to **Alerting -> Alert rules -> New alert rule**.
   - Set rule name `High CPU Usage`, enter the CPU PromQL query, configure the threshold expression (`> 80`), set Folder `Cloud-Observability`, Evaluation group `cloud-observability-alerts` (`1m` interval), and Pending period `1m`.
   - Under **Notifications**, select the Slack contact point and save the rule.
5. **Verify Status:**
   - Confirm the rule transitions to `Normal` under **Alerting -> Alert rules** during normal idle load, and transitions `Normal -> Pending -> Firing` when CPU exceeds 80% for 1 minute, sending a notification to Slack.

---

## 12. CPU Alert Testing

To validate the entire alerting pipeline end-to-end (Node Exporter -> Prometheus -> Grafana Alerting -> Slack), controlled CPU load was generated on the EC2 instance using `stress-ng`.

### Install and Run `stress-ng`

```bash
sudo dnf install -y stress-ng
stress-ng --cpu 2 --cpu-load 90 --timeout 3m
```

### What Happens During the Test
- **`--cpu 2`:** Spawns 2 CPU worker processes matching the `t3.medium` instance's 2 vCPUs.
- **`--cpu-load 90`:** Drives target CPU utilization to approximately 90%, exceeding the 80% alert threshold.
- **`--timeout 3m`:** Automatically terminates the stress workers after 3 minutes so the instance recovers safely.
- **Observed Pipeline Result:**
  1. Grafana's **Server CPU Usage** panel spiked above 80%.
  2. The `High CPU Usage` alert rule transitioned from **Normal** -> **Pending** (1 minute pending period) -> **Firing**.
  3. The **Slack notification was received** in the configured channel.
  4. After 3 minutes, `stress-ng` stopped automatically and CPU usage returned to normal.

> **Production Warning:** Never run `stress-ng` or synthetic load tests arbitrarily on production infrastructure. Performing load tests on live production workloads can degrade user traffic, trigger autoscaling costs, or cause service outages.

---

## 13. Troubleshooting and Lessons Learned

| # | Issue | Symptom | Root Cause | Troubleshooting Steps | Solution | Verification |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **Docker Compose YAML duplicate service issue** | `docker compose` rejected the Compose file or behaved unexpectedly on startup | A service key/block was duplicated or misaligned inside `docker-compose.yml` during incremental edits | Inspected `docker-compose.yml` service indentation and keys under `services:` | Removed/consolidated the duplicate service definition so each service key appears once under `services:` | Re-ran Compose validation with zero errors |
| 2 | **Docker Compose validation** | Risk of syntax or indentation errors breaking multi-container deployments | Manual YAML edits before starting containers | Ran syntax validation prior to bringing up containers | Executed `docker compose config -q` before every `docker compose up -d` | Command exited with status `0` and no output |
| 3 | **Node Exporter missing host filesystem metrics** | Disk usage dashboard showed no metrics for host `/` | Containerized `node-exporter` only inspects container filesystem mounts by default | Checked `node_filesystem_size_bytes` labels in Prometheus UI | Identified missing host root mount and `--path.rootfs` flag | Confirmed container mounts were isolated from host EBS volume |
| 4 | **Fixing host root filesystem mounting** | Host EBS volume `/` absent from Prometheus metrics | Missing `--path.rootfs=/host` and `/:/host:ro,rslave` volume mount | Reviewed Node Exporter container configuration and documentation | Added `--path.rootfs=/host` and `- '/:/host:ro,rslave'` on EC2 and recreated `node-exporter` | Queried `node_filesystem_size_bytes` in Prometheus and verified `/` appeared |
| 5 | **Alloy not collecting logs from expected directory** | Grafana Loki query `{job="system"}` returned no log lines | Test logs were initially written to `/var/log/app` on the EC2 host instead of `./logs` | Checked container mounts (`docker compose exec alloy ls /var/log/app`) and Alloy logs | Traced the bind mount in `docker-compose.yml` (`./logs:/var/log/app:ro`) | Confirmed container `/var/log/app` reflects host `./logs` |
| 6 | **Correcting host log directory mapping** | Host logs outside `./logs` were invisible to Alloy | Host path mismatch (`/var/log/app` vs `./logs`) | Verified `alloy/config.alloy` (`__path__ = "/var/log/app/*.log"`) | Wrote logs to `./logs/live-test.log` on the host | Verified log file inside `alloy` container and observed `{job="system"}` output in Grafana |
| 7 | **Grafana datasource connection verification** | Need to ensure Grafana queries Prometheus and Loki reliably | Using `localhost` inside Grafana fails because containers have isolated network namespaces | Checked container networking and Compose service names | Configured `http://prometheus:9090` and `http://loki:3100` | Clicked **Save & test** in Grafana and confirmed green success responses |
| 8 | **Slack contact point setup and testing** | Need verified delivery from Grafana to Slack before relying on alerts | Unverified webhook or formatting issues can silently drop alerts | Created Incoming Webhook in Slack and configured Grafana Slack contact point | Used Grafana's built-in **Test** button on the Slack contact point | Received test alert message in Slack channel |
| 9 | **Grafana alert rule configuration** | Alert rule must avoid false positives while catching sustained spikes | Incorrect PromQL expression or missing pending window causes noisy or silent alerts | Tested PromQL output in Grafana Explore and checked evaluation group timing | Configured `High CPU Usage` (`> 80%`, `1m` eval, `1m` pending) linked to Slack contact point | Verified `Normal -> Pending -> Firing` and Slack delivery using `stress-ng` |

---

## 14. AWS Cost Management and Cleanup

After completing deployment, dashboard validation, and CPU alert testing, AWS resources were cleaned up to avoid unnecessary charges.

### Cleaned-Up EC2 Resource Details

| Resource Attribute | Verified Value |
| :--- | :--- |
| **Instance Name** | `cloud-observability-server` |
| **Instance ID** | `i-039c34fd9b27eb363` |
| **Instance Type** | `t3.medium` |
| **Region** | `ap-south-1` (Mumbai) |
| **Final Instance Status** | **Terminated** |

### Cleanup Verification Checklist (`ap-south-1`)
- **EC2 Instance (`i-039c34fd9b27eb363`):** Terminated.
- **EBS Volumes:** No volumes found in the checked region (`ap-south-1`).
- **EBS Snapshots:** No snapshots found in the checked region (`ap-south-1`).
- **Elastic IPs:** No Elastic IP addresses found in the checked region (`ap-south-1`).

### Observed AWS Billing Snapshot
- **Billing Period:** December 1–31, 2026
- **Estimated Grand Total:** `USD 0.00`
- **Bill Status:** `Pending`

> **Billing Disclaimer:** The `USD 0.00` figure was the **displayed estimate at the time of checking** while the bill status was `Pending`, and is **not a guarantee of a final zero bill**. Additionally, cleanup checks above apply to the checked resources in `ap-south-1` and do not imply that every resource across all other AWS regions or services was deleted.

### AWS Cost Hygiene Best Practices
- **Stop vs. Terminate:** **Stopping** an EC2 instance halts compute billing, **but EBS storage volumes and allocated Elastic IPs continue to incur charges**. **Terminating** an instance permanently deletes the instance and its `DeleteOnTermination` root EBS volume.
- **Public IPv4 Charges:** AWS charges for public IPv4 addresses (both in-use and idle Elastic IPs). Always release unused Elastic IPs after terminating instances.
- **Snapshots & AMIs:** Manually created EBS snapshots and custom AMIs persist independently of EC2 instances and incur ongoing S3-backed storage fees.
- **Multi-Region & Service Audits:** Always inspect **AWS Billing and Cost Management / Cost Explorer** and check other AWS regions (for example via EC2 Global View) to confirm no unintended resources remain running.

---

## 15. Project Status

| Feature | Status | Notes |
| :--- | :--- | :--- |
| AWS EC2 deployment | **Completed** | Deployed on `t3.medium` in `ap-south-1b` (Amazon Linux 2023) |
| Docker Compose deployment | **Completed** | Validated with `docker compose config -q` and `docker compose up -d` |
| Nginx | **Working** | Serves `AWSFlow` static site on port `80` |
| Prometheus | **Working** | Scrapes `prometheus` and `node-exporter` every `15s` |
| Node Exporter | **Working** | Host rootfs fix (`--path.rootfs=/host`) verified on EC2 |
| Grafana | **Working** | Accessible on restricted port `3000` with `grafana-data` persistence |
| Loki | **Working** | TSDB v13 + filesystem storage on port `3100` (`loki-data` persistence) |
| Grafana Alloy | **Working** | Tails `./logs` (`/var/log/app/*.log`) and pushes to Loki |
| CPU dashboard | **Working** | PromQL panel configured manually in Grafana |
| RAM dashboard | **Working** | PromQL panel configured manually in Grafana |
| Disk dashboard | **Working** | PromQL panel (`/` root mountpoint) configured manually in Grafana |
| Network dashboard | **Working** | Receive and Transmit (`bps`) panels configured manually in Grafana |
| Log dashboard | **Working** | Loki `{job="system"}` panel configured manually in Grafana |
| Slack contact point | **Tested successfully** | Verified using Grafana Contact Point test delivery |
| CPU alert | **Tested successfully** | `High CPU Usage` (`> 80%`) verified end-to-end with `stress-ng` |
| RAM alert | **Not implemented** | Discussed for future enhancement; not created in Grafana |
| AWS EC2 cleanup | **Completed for the checked resources** | `i-039c34fd9b27eb363` terminated; no volumes/snapshots/EIPs found in `ap-south-1` |

---

## 16. Future Improvements

The following enhancements are planned next steps and **are not yet implemented**:

- **RAM Usage Alerts:** Add a Grafana alert rule for sustained high memory utilization (e.g., `> 85%`) routed to Slack.
- **Disk Usage Alerts:** Alert when root volume (`/`) utilization crosses warning/critical thresholds (e.g., `80%` / `90%`).
- **Network Traffic Alerts:** Detect abnormal inbound/outbound bandwidth spikes.
- **Persistent Grafana Dashboard Provisioning:** Export dashboard JSON models and data source YAML configs into `grafana/provisioning/` so dashboards recreate automatically from Git.
- **Grafana Dashboard Backups:** Automated backup strategy for `grafana-data` and `loki-data` volumes.
- **Secure HTTPS with Custom Domain & TLS:** Configure an Application Load Balancer or Nginx + Certbot (Let's Encrypt) for encrypted HTTPS access.
- **Improved IAM Least-Privilege Policies:** Attach scoped IAM instance profiles (e.g., for CloudWatch integration without static credentials).
- **Docker Container Resource Limits:** Add `deploy.resources.limits` (CPU/memory caps) in `docker-compose.yml` to prevent runaway containers from starving the host.
- **Automated Deployment via CI/CD:** Automate Docker builds, config validation (`docker compose config -q`), and deployment using GitHub Actions.
- **Infrastructure as Code (Terraform):** Provision VPC, Security Groups, EC2, and IAM roles reproducibly with Terraform.
- **Additional Monitoring & Alerting:** Integrate AWS CloudWatch data source, Nginx metrics/access logs, and an AI-powered log/alert root-cause analysis layer (e.g., Grafana Webhook -> Node.js -> local LLM / Slack).
- **Backup and Recovery Testing:** Periodically test restoring Loki/Grafana volumes and redeploying from scratch on a clean EC2 instance.
