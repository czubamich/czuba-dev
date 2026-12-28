export const stack = {
  backend: ['C#', '.NET', 'ASP.NET Core', 'EF Core', 'gRPC', 'SignalR', 'RabbitMQ', 'Pub/Sub', 'xUnit', 'Testcontainers'],
  data: ['PostgreSQL', 'SQL Server', 'Redis', 'MongoDB', 'Elasticsearch'],
  cloud: ['GCP', 'Azure', 'Kubernetes', 'Docker', 'Terraform', 'GitHub Actions', 'OpenTelemetry'],
  frontend: ['React', 'TypeScript', 'Blazor'],
  ai: ['Claude', 'OpenAI', 'Gemini', 'RAG', 'MCP', 'Semantic Kernel', 'Google ADK'],
} as const;

export type StackGroup = keyof typeof stack;
