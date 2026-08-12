# Nuxtly: Short Links + MCP

Aplicacion Nuxt para gestionar short links y servidores MCP desde una sola interfaz.

## Stack

- Nuxt 4 + Vue 3
- Nuxt UI v4
- SQLite (better-sqlite3)
- MCP Toolkit (@nuxtjs/mcp-toolkit)
- pnpm

## Requisitos

- Node.js 20+
- pnpm 10+

## Instalacion

```bash
pnpm install
```

## Desarrollo

```bash
pnpm dev
```

App local por defecto: `http://127.0.0.1:3000`

## Comandos utiles

```bash
pnpm typecheck
pnpm build
pnpm preview
```

## Variables de entorno

Este proyecto usa una API key local para desbloquear el panel de short links y MCP servers.

- `SHORTLINKS_DEFAULT_API_KEY`: clave por defecto para desarrollo local.

Ejemplo:

```bash
SHORTLINKS_DEFAULT_API_KEY=tu-clave-local
```

## Estructura principal

- `app/components/short-links/`: UI de short links
- `app/components/mcp-servers/`: UI de MCP servers
- `server/api/short-links/`: endpoints REST de enlaces
- `server/api/mcp-servers/`: endpoints REST de servidores MCP
- `server/mcp/tools/short-links/`: herramientas MCP para enlaces
- `server/utils/`: acceso a SQLite y logica de dominio

## Notas de publicacion

- El estado local de herramientas y runtime no se versiona (`.cursor`, `data/*.db*`, etc.).
- El repo usa `pnpm` como gestor unico.
- CI valida `typecheck` y `build` en cada push/PR a `main`.

## Flujo recomendado de PR

1. Crea una rama feature desde `main`.
2. Ejecuta `corepack pnpm typecheck` y `corepack pnpm build` antes de subir.
3. Abre un Pull Request hacia `main` y espera checks en verde.
