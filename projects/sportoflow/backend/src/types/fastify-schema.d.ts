declare module 'fastify/types/schema' {
  interface FastifySchema {
    tags?: string[];
    summary?: string;
    description?: string;
    security?: unknown;
  }
}

declare module 'fastify' {
  interface FastifySchema {
    tags?: string[];
    summary?: string;
    description?: string;
    security?: unknown;
  }
}

export {};
