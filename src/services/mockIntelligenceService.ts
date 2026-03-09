export interface Vulnerability {
  id: string;
  title: string;
  severity: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW" | "INFO";
  cvss: number;
  cve: string;
  description: string;
  remediation: string;
  references: string[];
  exploitSteps?: string[];
}

export interface AssessmentResult {
  target: string;
  timestamp: string;
  duration: string;
  riskScore: number;
  riskDistribution: { name: string; value: number; color: string }[];
  vulnerabilities: Vulnerability[];
  networkNodes: { id: string; label: string; type: string; x: number; y: number }[];
  networkEdges: { id: string; source: string; target: string; label?: string }[];
  stats: { subdomains: number; openPorts: number; services: number; endpoints: number };
}

export const terminalMessages = [
  "[SYS] Initializing Aegis Intelligence Engine v4.2.1...",
  "[SYS] Loading exploit database — 14,832 signatures",
  "[SYS] Threat intelligence feeds synchronized",
  "[NET] Resolving target vector...",
  "[NET] Target resolved → 104.26.10.78",
  "[NET] Reverse DNS lookup → ec2-104-26-10-78.compute-1.amazonaws.com",
  "[NET] ASN: AS13335 — Cloudflare, Inc.",
  "[NET] Geolocation: San Francisco, US",
  "[RECON] Enumerating subdomains... 47 discovered",
  "[RECON] Crawling sitemap.xml — 312 endpoints indexed",
  "[RECON] Scraping robots.txt — 8 disallowed paths found",
  "[RECON] WHOIS lookup complete — registrant data collected",
  "[SCAN] Initiating port sweep (1-65535)...",
  "[SCAN] Open ports detected: 22, 80, 443, 3306, 8080, 8443",
  "[SCAN] UDP scan — 53 (DNS), 161 (SNMP) open",
  "[SCAN] Running protocol detection on open ports...",
  "[ENUM] Service fingerprinting in progress...",
  "[ENUM] Apache/2.4.54 (Ubuntu) — port 80",
  "[ENUM] OpenSSH 8.9p1 — port 22",
  "[ENUM] MySQL 8.0.32 — port 3306",
  "[ENUM] Node.js Express 4.18 — port 8080",
  "[ENUM] nginx/1.24.0 reverse proxy — port 8443",
  "[VULN] Running CVE correlation engine...",
  "[VULN] 23 potential vectors identified",
  "[VULN] Apache CVE-2023-25690 — HTTP request smuggling",
  "[VULN] MySQL CVE-2023-21977 — privilege escalation",
  "[VULN] Checking for misconfigurations...",
  "[VULN] Default credentials detected on /admin panel",
  "[EXPL] Testing exploit chains...",
  "[EXPL] SQL Injection vector confirmed — /api/users?id=",
  "[EXPL] Authentication bypass via crafted JWT token",
  "[EXPL] Path traversal — /api/files?name=../../etc/passwd",
  "[INTEL] Cross-referencing threat intelligence feeds...",
  "[INTEL] 3 CRITICAL findings flagged",
  "[INTEL] Target appears in 2 known breach databases",
  "[INTEL] Dark web mentions: 4 references in last 90 days",
  "[SYS] Compiling attack surface map...",
  "[SYS] Generating assessment report...",
  "[SYS] Assessment complete. Rendering dashboard.",
];

export function generateMockAssessment(target: string): AssessmentResult {
  return {
    target,
    timestamp: new Date().toISOString(),
    duration: "00:04:32",
    riskScore: 87,
    riskDistribution: [
      { name: "Critical", value: 3, color: "#ef4444" },
      { name: "High", value: 7, color: "#f97316" },
      { name: "Medium", value: 13, color: "#eab308" },
      { name: "Low", value: 8, color: "#22c55e" },
      { name: "Info", value: 5, color: "#3b82f6" },
    ],
    stats: { subdomains: 47, openPorts: 6, services: 12, endpoints: 234 },
    vulnerabilities: [
      {
        id: "AEGIS-001",
        title: "SQL Injection — Authentication Bypass",
        severity: "CRITICAL",
        cvss: 9.8,
        cve: "CVE-2024-21762",
        description: "Unsanitized user input in authentication endpoint allows arbitrary SQL execution. Attacker can bypass authentication and extract full database contents.",
        remediation: "Implement parameterized queries. Apply input validation using allowlists. Deploy WAF rules for SQL injection patterns.",
        references: ["https://nvd.nist.gov/vuln/detail/CVE-2024-21762", "https://owasp.org/www-community/attacks/SQL_Injection"],
        exploitSteps: [
          "$ curl -X POST https://target/api/auth -d 'user=admin\\'--&pass=x'",
          "→ HTTP 200 — Authentication bypassed",
          "$ sqlmap -u 'https://target/api/users?id=1' --dbs",
          "→ available databases [3]: production, staging, analytics",
          "$ sqlmap -u 'https://target/api/users?id=1' -D production --tables",
          "→ 42 tables dumped including: users, sessions, api_keys",
        ],
      },
      {
        id: "AEGIS-002",
        title: "Remote Code Execution — Deserialization",
        severity: "CRITICAL",
        cvss: 9.6,
        cve: "CVE-2024-23897",
        description: "Unsafe deserialization of user-controlled data in the application layer allows remote code execution with application privileges.",
        remediation: "Disable Java object deserialization. Implement type-safe deserialization. Upgrade to patched framework version.",
        references: ["https://nvd.nist.gov/vuln/detail/CVE-2024-23897"],
        exploitSteps: [
          "$ python3 ysoserial.py CommonsCollections5 'id' | base64",
          "$ curl -X POST https://target/api/import -H 'Content-Type: application/x-java-serialized-object' --data-binary @payload.bin",
          "→ uid=33(www-data) gid=33(www-data)",
        ],
      },
      {
        id: "AEGIS-003",
        title: "Server-Side Request Forgery (SSRF)",
        severity: "CRITICAL",
        cvss: 9.1,
        cve: "CVE-2024-27198",
        description: "Application fetches user-supplied URLs without validation, allowing access to internal services and cloud metadata endpoints.",
        remediation: "Implement URL allowlisting. Block requests to private IP ranges. Disable unnecessary URL schemes.",
        references: ["https://nvd.nist.gov/vuln/detail/CVE-2024-27198"],
      },
      {
        id: "AEGIS-004",
        title: "Cross-Site Scripting (Stored XSS)",
        severity: "HIGH",
        cvss: 8.1,
        cve: "CVE-2024-29201",
        description: "User-generated content rendered without sanitization enables persistent XSS in comment functionality.",
        remediation: "Implement Content Security Policy headers. Sanitize all user input on output. Use framework-native XSS protections.",
        references: ["https://nvd.nist.gov/vuln/detail/CVE-2024-29201"],
      },
      {
        id: "AEGIS-005",
        title: "Broken Access Control — IDOR",
        severity: "HIGH",
        cvss: 7.5,
        cve: "CVE-2024-30088",
        description: "Sequential user IDs in API endpoints allow horizontal privilege escalation. Any authenticated user can access other users' data.",
        remediation: "Implement UUID-based resource identifiers. Add authorization checks at the service layer. Enable audit logging.",
        references: ["https://nvd.nist.gov/vuln/detail/CVE-2024-30088"],
      },
      {
        id: "AEGIS-006",
        title: "TLS 1.0/1.1 Supported",
        severity: "MEDIUM",
        cvss: 5.3,
        cve: "N/A",
        description: "Server supports deprecated TLS versions vulnerable to POODLE and BEAST attacks.",
        remediation: "Disable TLS 1.0 and 1.1. Configure TLS 1.3 as preferred. Update cipher suite configuration.",
        references: ["https://tools.ietf.org/html/rfc8996"],
      },
      {
        id: "AEGIS-007",
        title: "Missing Security Headers",
        severity: "MEDIUM",
        cvss: 4.3,
        cve: "N/A",
        description: "Application missing X-Frame-Options, X-Content-Type-Options, and Strict-Transport-Security headers.",
        remediation: "Add security headers via reverse proxy or application configuration. Implement HSTS with minimum 1-year max-age.",
        references: ["https://owasp.org/www-project-secure-headers/"],
      },
      {
        id: "AEGIS-008",
        title: "Information Disclosure — Stack Trace",
        severity: "LOW",
        cvss: 3.1,
        cve: "N/A",
        description: "Application returns full stack traces in error responses, revealing internal architecture and library versions.",
        remediation: "Implement custom error pages. Disable debug mode in production. Log errors server-side only.",
        references: [],
      },
    ],
    networkNodes: [
      { id: "cdn", label: "CDN / WAF", type: "gateway", x: 100, y: 250 },
      { id: "lb", label: "Load Balancer", type: "gateway", x: 300, y: 250 },
      { id: "web1", label: "Web Server 01", type: "server", x: 500, y: 150 },
      { id: "web2", label: "Web Server 02", type: "server", x: 500, y: 350 },
      { id: "app", label: "App Server", type: "server", x: 700, y: 250 },
      { id: "db", label: "PostgreSQL", type: "database", x: 900, y: 200 },
      { id: "cache", label: "Redis Cache", type: "database", x: 900, y: 300 },
    ],
    networkEdges: [
      { id: "e1", source: "cdn", target: "lb", label: "HTTPS" },
      { id: "e2", source: "lb", target: "web1", label: "HTTP/2" },
      { id: "e3", source: "lb", target: "web2", label: "HTTP/2" },
      { id: "e4", source: "web1", target: "app", label: "gRPC" },
      { id: "e5", source: "web2", target: "app", label: "gRPC" },
      { id: "e6", source: "app", target: "db", label: "TCP:5432" },
      { id: "e7", source: "app", target: "cache", label: "TCP:6379" },
    ],
  };
}
