export const profile = {
  name: "Vivek Prajapati",
  role: "DevOps Engineer",
  tagline: "I ship infrastructure that scales, heals, and never sleeps.",
  location: "Pune / Pimpri-Chinchwad, India",
  email: "vivekprajapati000111@gmail.com",
  phone: "+91 84839 07851",
  linkedin: "https://www.linkedin.com/in/vivekprajapati-a94429256",
  summary:
    "DevOps Engineer with a cybersecurity foundation, focused on designing secure, scalable cloud environments on AWS. I automate everything that can be automated — from CI/CD pipelines to infrastructure provisioning — so teams ship faster with confidence. Fluent in containerization, GitOps, and observability, I turn manual, fragile deployments into reliable, self-documenting systems.",
} as const

export const stats = [
  { value: "99.9", suffix: "%", label: "Uptime targeted" },
  { value: "15", suffix: "+", label: "Tools mastered" },
  { value: "100", suffix: "%", label: "Infra as code" },
  { value: "24/7", suffix: "", label: "Monitoring" },
] as const

export const marqueeTech = [
  "AWS",
  "Docker",
  "Kubernetes",
  "Terraform",
  "Jenkins",
  "GitHub Actions",
  "GitLab CI",
  "Ansible",
  "Prometheus",
  "Grafana",
  "Datadog",
  "Loki",
  "Helm",
  "Linux",
  "GitOps",
  "DevSecOps",
] as const

export type SkillGroup = {
  title: string
  tag: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Cloud & Compute",
    tag: "aws",
    items: ["AWS", "EC2 / VPC", "CloudWatch", "High Availability", "IAM Security"],
  },
  {
    title: "Containers & Orchestration",
    tag: "k8s",
    items: ["Docker", "Kubernetes", "Minikube", "Helm", "GitOps"],
  },
  {
    title: "Infrastructure as Code",
    tag: "iac",
    items: ["Terraform", "Ansible", "Provisioning", "Immutable Infra"],
  },
  {
    title: "CI/CD Automation",
    tag: "cicd",
    items: ["Jenkins", "GitHub Actions", "GitLab CI", "GitHub Webhooks"],
  },
  {
    title: "Observability",
    tag: "monitor",
    items: ["Prometheus", "Grafana", "Datadog", "Loki", "CloudWatch"],
  },
  {
    title: "Security & Systems",
    tag: "sec",
    items: ["DevSecOps", "Linux Admin", "Cybersecurity", "Log Analysis"],
  },
]

export const experience = [
  {
    company: "Miraaz Technology Pvt. Ltd.",
    role: "DevOps Engineer",
    period: "Dec 2025 — May 2026",
    location: "Pune, India",
    highlights: [
      "Designed and deployed AWS infrastructure ensuring high availability and security.",
      "Built CI/CD pipelines with Jenkins to automate build and deployment processes.",
      "Integrated GitHub webhooks for continuous integration workflows.",
      "Containerized applications with Docker and deployed on Kubernetes (Minikube).",
      "Automated infrastructure provisioning end-to-end using Terraform.",
      "Monitored applications and infrastructure with CloudWatch and Prometheus.",
      "Performed Linux system administration — user management and log analysis.",
    ],
  },
] as const

export const pipelineStages = [
  { key: "commit", label: "Commit", sub: "git push", tool: "GitHub" },
  { key: "build", label: "Build", sub: "docker build", tool: "Jenkins" },
  { key: "test", label: "Test & Scan", sub: "DevSecOps", tool: "Trivy" },
  { key: "provision", label: "Provision", sub: "terraform apply", tool: "Terraform" },
  { key: "deploy", label: "Deploy", sub: "kubectl rollout", tool: "Kubernetes" },
  { key: "observe", label: "Observe", sub: "scrape metrics", tool: "Prometheus" },
] as const

export const education = [
  {
    school: "Savitribai Phule Pune University",
    degree: "Bachelor's Degree — Cyber & Digital Science",
    detail: "Affiliated university",
  },
  {
    school: "KTHM College, Nashik",
    degree: "B.Sc. Cyber & Digital Science",
    detail: "Cybersecurity · Computer Science · 2022 – 2025",
  },
  {
    school: "KTHM College, Nashik",
    degree: "Cyber / Computer Forensics & Counterterrorism",
    detail: "Computer & Information Sciences",
  },
] as const
