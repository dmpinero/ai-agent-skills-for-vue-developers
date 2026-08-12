import { randomUUID } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { createError } from 'h3'
import type { H3Event } from 'h3'
import { getDatabase, requireAuthenticatedUser } from './short-links'

export interface McpServerRecord {
  id: string
  name: string
  url: string
  description: string | null
  createdAt: string
  updatedAt: string
  ownerId: string
  ownerName: string
  ownerEmail: string
}

export interface McpServerInput {
  name: string
  url: string
  description?: string | null
}

export interface McpServerPatchInput {
  name?: string
  url?: string
  description?: string | null
}

interface UserRecord {
  id: string
  name: string
  email: string
}

interface CursorMcpConfig {
  mcpServers: Record<string, { url: string }>
}

const dbPathLabel = 'mcp_servers'
const cursorMcpConfigPath = join(process.cwd(), '.cursor', 'mcp.json')
let initialized = false

function now() {
  return new Date().toISOString()
}

function normalizeName(value: string) {
  return value.trim().toLowerCase()
}

function ensureDatabase() {
  const db = getDatabase()

  if (!initialized) {
    db.exec(`
      create table if not exists mcp_servers (
        id text primary key,
        name text not null,
        url text not null,
        description text,
        created_at text not null,
        updated_at text not null,
        owner_id text not null references users(id) on delete cascade
      );

      create index if not exists idx_${dbPathLabel}_owner_id on mcp_servers(owner_id);
      create unique index if not exists idx_${dbPathLabel}_owner_name on mcp_servers(owner_id, lower(trim(name)));
    `)

    const serverCount = db.prepare('select count(*) as count from mcp_servers').get() as { count: number }

    if (serverCount.count === 0) {
      const primaryUser = db.prepare('select id from users order by created_at asc limit 1').get() as { id: string } | undefined

      if (primaryUser) {
        db.prepare(
          'insert into mcp_servers (id, name, url, description, created_at, updated_at, owner_id) values (?, ?, ?, ?, ?, ?, ?)'
        ).run(
          randomUUID(),
          'nuxtly-local-mcp',
          'http://127.0.0.1:3001/mcp',
          'Local MCP endpoint exposed by this app.',
          now(),
          now(),
          primaryUser.id,
        )
      }
    }

    initialized = true
  }

  return db
}

function ensureCursorMcpConfigDirectory() {
  mkdirSync(dirname(cursorMcpConfigPath), { recursive: true })
}

function readCursorMcpConfig() {
  if (!existsSync(cursorMcpConfigPath)) {
    return { mcpServers: {} } satisfies CursorMcpConfig
  }

  try {
    const content = readFileSync(cursorMcpConfigPath, 'utf8')
    const parsed = JSON.parse(content) as Partial<CursorMcpConfig>

    return {
      mcpServers: parsed.mcpServers && typeof parsed.mcpServers === 'object' ? parsed.mcpServers : {},
    }
  } catch {
    return { mcpServers: {} }
  }
}

function writeCursorMcpConfig(config: CursorMcpConfig) {
  ensureCursorMcpConfigDirectory()
  writeFileSync(cursorMcpConfigPath, `${JSON.stringify(config, null, 2)}\n`, 'utf8')
}

function buildCursorMcpConfig(server: Pick<McpServerRecord, 'name' | 'url'>) {
  return {
    mcpServers: {
      [server.name]: {
        url: server.url,
      },
    },
  } satisfies CursorMcpConfig
}

function getServerCursorConfigText(server: Pick<McpServerRecord, 'name' | 'url'>) {
  return `${JSON.stringify(buildCursorMcpConfig(server), null, 2)}\n`
}

function upsertCursorMcpServer(server: Pick<McpServerRecord, 'name' | 'url'>) {
  const config = readCursorMcpConfig()
  config.mcpServers[server.name] = { url: server.url }
  writeCursorMcpConfig(config)

  return config
}

function removeCursorMcpServer(serverName: string) {
  const config = readCursorMcpConfig()

  if (serverName in config.mcpServers) {
    delete config.mcpServers[serverName]
    writeCursorMcpConfig(config)
  }

  return config
}

function validateUrl(url: string) {
  let parsed: URL

  try {
    parsed = new URL(url)
  } catch {
    throw createError({ statusCode: 400, statusMessage: 'Invalid MCP server URL.' })
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw createError({ statusCode: 400, statusMessage: 'Only http and https URLs are allowed.' })
  }

  return parsed.toString()
}

function validateName(name: string) {
  const normalized = name.trim()

  if (!normalized) {
    throw createError({ statusCode: 400, statusMessage: 'Server name is required.' })
  }

  if (normalized.length < 2 || normalized.length > 120) {
    throw createError({ statusCode: 400, statusMessage: 'Server name must be between 2 and 120 characters.' })
  }

  return normalized
}

function mapMcpServer(row: Record<string, unknown>): McpServerRecord {
  return {
    id: String(row.id),
    name: String(row.name),
    url: String(row.url),
    description: row.description === null ? null : String(row.description),
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
    ownerId: String(row.owner_id),
    ownerName: String(row.owner_name),
    ownerEmail: String(row.owner_email),
  }
}

function getMcpServerById(db: ReturnType<typeof getDatabase>, id: string, ownerId?: string) {
  const row = db.prepare(
    `select
      mcp_servers.*,
      users.name as owner_name,
      users.email as owner_email
     from mcp_servers
     inner join users on users.id = mcp_servers.owner_id
     where mcp_servers.id = ? and (? is null or mcp_servers.owner_id = ?)`
  ).get(id, ownerId ?? null, ownerId ?? null) as Record<string, unknown> | undefined

  return row ? mapMcpServer(row) : null
}

export function getOwnedMcpServerById(id: string, ownerId?: string) {
  const db = ensureDatabase()
  return getMcpServerById(db, id, ownerId)
}

function assertUniqueServerName(db: ReturnType<typeof getDatabase>, ownerId: string, name: string, id?: string) {
  const existing = db.prepare(
    `select id
     from mcp_servers
     where owner_id = ? and lower(trim(name)) = ? and (? is null or id <> ?)`
  ).get(ownerId, normalizeName(name), id ?? null, id ?? null) as { id: string } | undefined

  if (existing) {
    throw createError({ statusCode: 409, statusMessage: 'An MCP server with that name already exists.' })
  }
}

export function requireAuthenticatedMcpUser(event: H3Event) {
  return requireAuthenticatedUser(event)
}

export function listMcpServers(ownerId?: string) {
  const db = ensureDatabase()

  const rows = db.prepare(
    `select
      mcp_servers.*,
      users.name as owner_name,
      users.email as owner_email
     from mcp_servers
     inner join users on users.id = mcp_servers.owner_id
     where (? is null or mcp_servers.owner_id = ?)
     order by datetime(mcp_servers.created_at) desc, mcp_servers.name asc`
  ).all(ownerId ?? null, ownerId ?? null) as Record<string, unknown>[]

  return rows.map(mapMcpServer)
}

export function createMcpServer(input: McpServerInput, ownerId: string) {
  const db = ensureDatabase()
  const name = validateName(input.name)
  const url = validateUrl(input.url)
  const description = input.description?.trim() || null

  assertUniqueServerName(db, ownerId, name)

  const id = randomUUID()
  const timestamp = now()

  db.prepare(
    'insert into mcp_servers (id, name, url, description, created_at, updated_at, owner_id) values (?, ?, ?, ?, ?, ?, ?)'
  ).run(id, name, url, description, timestamp, timestamp, ownerId)

  const created = getMcpServerById(db, id, ownerId)

  if (!created) {
    throw createError({ statusCode: 500, statusMessage: 'Could not create MCP server.' })
  }

  upsertCursorMcpServer(created)

  return created
}

export function updateMcpServer(id: string, ownerId: string, input: McpServerPatchInput) {
  const db = ensureDatabase()
  const current = getMcpServerById(db, id, ownerId)

  if (!current) {
    throw createError({ statusCode: 404, statusMessage: 'MCP server not found.' })
  }

  const nextName = input.name === undefined ? current.name : validateName(input.name)
  const nextUrl = input.url === undefined ? current.url : validateUrl(input.url)
  const nextDescription = input.description === undefined ? current.description : (input.description?.trim() || null)

  assertUniqueServerName(db, ownerId, nextName, id)

  const updatedAt = now()

  db.prepare(
    `update mcp_servers
     set name = ?, url = ?, description = ?, updated_at = ?
     where id = ? and owner_id = ?`
  ).run(nextName, nextUrl, nextDescription, updatedAt, id, ownerId)

  const updated = getMcpServerById(db, id, ownerId)

  if (!updated) {
    throw createError({ statusCode: 500, statusMessage: 'Could not update MCP server.' })
  }

  if (current.name !== updated.name) {
    removeCursorMcpServer(current.name)
  }

  upsertCursorMcpServer(updated)

  return updated
}

export function deleteMcpServer(id: string, ownerId: string) {
  const db = ensureDatabase()
  const current = getMcpServerById(db, id, ownerId)

  if (!current) {
    throw createError({ statusCode: 404, statusMessage: 'MCP server not found.' })
  }

  db.prepare('delete from mcp_servers where id = ? and owner_id = ?').run(id, ownerId)
  removeCursorMcpServer(current.name)

  return current
}

export function getMcpServerCursorConfigText(id: string, ownerId: string) {
  const server = getMcpServerById(ensureDatabase(), id, ownerId)

  if (!server) {
    throw createError({ statusCode: 404, statusMessage: 'MCP server not found.' })
  }

  return getServerCursorConfigText(server)
}

export function getCurrentCursorMcpConfigText() {
  const config = readCursorMcpConfig()

  return `${JSON.stringify(config, null, 2)}\n`
}

export function exportMcpServerToCursorConfig(id: string, ownerId: string) {
  const server = getMcpServerById(ensureDatabase(), id, ownerId)

  if (!server) {
    throw createError({ statusCode: 404, statusMessage: 'MCP server not found.' })
  }

  return upsertCursorMcpServer(server)
}
