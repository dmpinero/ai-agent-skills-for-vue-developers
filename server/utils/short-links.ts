import Database from 'better-sqlite3'
import { randomBytes, randomUUID } from 'node:crypto'
import { mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { createError, getHeader } from 'h3'
import type { H3Event } from 'h3'

export interface ShortLink {
  id: string
  code: string
  title: string | null
  originalUrl: string
  description: string | null
  clickCount: number
  lastClickedAt: string | null
  createdAt: string
  updatedAt: string
  deletedAt: string | null
  ownerId: string
  ownerName: string
  ownerEmail: string
}

export interface ShortLinkInput {
  code?: string
  title?: string | null
  originalUrl: string
  description?: string | null
}

export interface ShortLinkPatchInput {
  code?: string
  title?: string | null
  originalUrl?: string
  description?: string | null
  deletedAt?: string | null
}

interface ApiKeyRecord {
  id: string
  userId: string
  name: string
  keyValue: string
}

interface UserRecord {
  id: string
  name: string
  email: string
}

const localApiKeys = [
  { name: 'Primary local key', value: 'dmpinero' },
  { name: 'Legacy development key', value: 'dev-local-shortlinks-key' },
]

const dbPath = join(process.cwd(), 'data', 'short-links.db')
let database: Database.Database | null = null
let initialized = false

function now() {
  return new Date().toISOString()
}

function normalizeCode(value: string) {
  return value.trim().toLowerCase()
}

function mapShortLink(row: Record<string, unknown>): ShortLink {
  return {
    id: String(row.id),
    code: String(row.code),
    title: row.title === null ? null : String(row.title),
    originalUrl: String(row.original_url),
    description: row.description === null ? null : String(row.description),
    clickCount: Number(row.click_count ?? 0),
    lastClickedAt: row.last_clicked_at === null ? null : String(row.last_clicked_at),
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
    deletedAt: row.deleted_at === null ? null : String(row.deleted_at),
    ownerId: String(row.owner_id),
    ownerName: String(row.owner_name),
    ownerEmail: String(row.owner_email),
  }
}

function ensureDatabase() {
  if (!database) {
    mkdirSync(dirname(dbPath), { recursive: true })
    database = new Database(dbPath)
    database.pragma('journal_mode = WAL')
  }

  if (!initialized) {
    database.exec(`
      create table if not exists users (
        id text primary key,
        name text not null,
        email text not null unique,
        created_at text not null
      );

      create table if not exists api_keys (
        id text primary key,
        user_id text not null references users(id) on delete cascade,
        name text not null,
        key_value text not null unique,
        created_at text not null
      );

      create table if not exists short_links (
        id text primary key,
        code text not null unique,
        title text,
        original_url text not null,
        description text,
        click_count integer not null default 0,
        last_clicked_at text,
        created_at text not null,
        updated_at text not null,
        deleted_at text,
        owner_id text not null references users(id) on delete cascade
      );

      create index if not exists idx_short_links_owner_id on short_links(owner_id);
      create index if not exists idx_short_links_code on short_links(code);
    `)

    const userCount = database.prepare('select count(*) as count from users').get() as { count: number }

    if (userCount.count === 0) {
      const userId = randomUUID()

      database.prepare(
        'insert into users (id, name, email, created_at) values (?, ?, ?, ?)'
      ).run(userId, 'Local Admin', 'admin@shortlinks.local', now())

      for (const apiKey of localApiKeys) {
        database.prepare(
          'insert into api_keys (id, user_id, name, key_value, created_at) values (?, ?, ?, ?, ?)'
        ).run(randomUUID(), userId, apiKey.name, apiKey.value, now())
      }
    } else {
      const primaryUser = database.prepare('select id from users order by created_at asc limit 1').get() as { id: string } | undefined

      if (primaryUser) {
        for (const apiKey of localApiKeys) {
          const existingKey = database.prepare('select 1 from api_keys where key_value = ?').get(apiKey.value)

          if (!existingKey) {
            database.prepare(
              'insert into api_keys (id, user_id, name, key_value, created_at) values (?, ?, ?, ?, ?)'
            ).run(randomUUID(), primaryUser.id, apiKey.name, apiKey.value, now())
          }
        }
      }
    }

    initialized = true
  }

  return database
}

function ensureValidUrl(originalUrl: string) {
  let parsed: URL

  try {
    parsed = new URL(originalUrl)
  } catch {
    throw createError({ statusCode: 400, statusMessage: 'Invalid URL.' })
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw createError({ statusCode: 400, statusMessage: 'Only http and https URLs are allowed.' })
  }

  return parsed.toString()
}

function getPrimaryUserId(db: Database.Database) {
  const row = db.prepare('select id from users order by created_at asc limit 1').get() as { id: string } | undefined

  if (!row) {
    throw createError({ statusCode: 500, statusMessage: 'No owner available.' })
  }

  return row.id
}

function generateUniqueCode(db: Database.Database) {
  for (let index = 0; index < 10; index += 1) {
    const candidate = generateShortCode()
    const existing = db.prepare('select 1 from short_links where code = ?').get(candidate)

    if (!existing) {
      return candidate
    }
  }

  throw createError({ statusCode: 500, statusMessage: 'Could not generate a unique short code.' })
}

export function getDatabase() {
  return ensureDatabase()
}

export function getDefaultApiKey() {
  ensureDatabase()
  return process.env.SHORTLINKS_DEFAULT_API_KEY ?? 'dmpinero'
}

export function generateShortCode(length = 7) {
  const alphabet = 'abcdefghijkmnpqrstuvwxyz23456789'
  const bytes = randomBytes(length)
  let code = ''

  for (let index = 0; index < length; index += 1) {
    code += alphabet[bytes[index]! % alphabet.length]
  }

  return code
}

export function resolveApiKey(event: H3Event) {
  const header = getHeader(event, 'x-api-key') ?? getHeader(event, 'authorization')

  if (!header) {
    throw createError({ statusCode: 401, statusMessage: 'Missing API key.' })
  }

  return header.startsWith('Bearer ') ? header.slice(7).trim() : header.trim()
}

export function requireAuthenticatedUser(event: H3Event) {
  const db = ensureDatabase()
  const apiKey = resolveApiKey(event)

  const apiKeyRow = db.prepare(
    `select api_keys.id, api_keys.user_id as userId, api_keys.name, api_keys.key_value as keyValue
     from api_keys
     where api_keys.key_value = ?`
  ).get(apiKey) as ApiKeyRecord | undefined

  if (!apiKeyRow) {
    throw createError({ statusCode: 401, statusMessage: 'Invalid API key.' })
  }

  const user = db.prepare(
    'select id, name, email from users where id = ?'
  ).get(apiKeyRow.userId) as UserRecord | undefined

  if (!user) {
    throw createError({ statusCode: 401, statusMessage: 'Unknown user.' })
  }

  return {
    apiKey: apiKeyRow.keyValue,
    user,
  }
}

export function listShortLinks(ownerId?: string, includeArchived = false) {
  const db = ensureDatabase()

  const rows = db.prepare(
    `select
      short_links.*,
      users.name as owner_name,
      users.email as owner_email
     from short_links
     inner join users on users.id = short_links.owner_id
     where (? = 1 or short_links.deleted_at is null) and (? is null or short_links.owner_id = ?)
     order by datetime(short_links.created_at) desc, short_links.code asc`
  ).all(includeArchived ? 1 : 0, ownerId ?? null, ownerId ?? null) as Record<string, unknown>[]

  return rows.map(mapShortLink)
}

export function getShortLinkByCode(code: string, ownerId?: string) {
  const db = ensureDatabase()
  const normalizedCode = normalizeCode(code)

  const row = db.prepare(
    `select
      short_links.*,
      users.name as owner_name,
      users.email as owner_email
     from short_links
     inner join users on users.id = short_links.owner_id
     where short_links.code = ? and (? is null or short_links.owner_id = ?)`
  ).get(normalizedCode, ownerId ?? null, ownerId ?? null) as Record<string, unknown> | undefined

  return row ? mapShortLink(row) : null
}

export function resolveShortLink(code: string) {
  const db = ensureDatabase()
  const normalizedCode = normalizeCode(code)

  const row = db.prepare(
    `select
      short_links.*,
      users.name as owner_name,
      users.email as owner_email
     from short_links
     inner join users on users.id = short_links.owner_id
     where short_links.code = ? and short_links.deleted_at is null`
  ).get(normalizedCode) as Record<string, unknown> | undefined

  return row ? mapShortLink(row) : null
}

export function recordShortLinkHit(code: string) {
  const db = ensureDatabase()
  const normalizedCode = normalizeCode(code)
  const timestamp = now()

  const result = db.prepare(
    `update short_links
     set click_count = click_count + 1,
         last_clicked_at = ?,
         updated_at = ?
     where code = ? and deleted_at is null`
  ).run(timestamp, timestamp, normalizedCode)

  return result.changes > 0
}

export function createShortLink(input: ShortLinkInput, ownerId?: string) {
  const db = ensureDatabase()
  const userId = ownerId ?? getPrimaryUserId(db)
  const originalUrl = ensureValidUrl(input.originalUrl)
  const code = normalizeCode(input.code ?? generateUniqueCode(db))
  const timestamp = now()

  db.prepare(
    `insert into short_links (
      id, code, title, original_url, description, click_count, last_clicked_at, created_at, updated_at, deleted_at, owner_id
    ) values (?, ?, ?, ?, ?, 0, null, ?, ?, null, ?)`
  ).run(
    randomUUID(),
    code,
    input.title?.trim() || null,
    originalUrl,
    input.description?.trim() || null,
    timestamp,
    timestamp,
    userId,
  )

  return getShortLinkByCode(code, userId)!
}

export function updateShortLink(code: string, input: ShortLinkPatchInput, ownerId?: string) {
  const db = ensureDatabase()
  const current = getShortLinkByCode(code, ownerId)

  if (!current) {
    throw createError({ statusCode: 404, statusMessage: 'Short link not found.' })
  }

  const nextCode = input.code ? normalizeCode(input.code) : current.code
  const nextUrl = input.originalUrl ? ensureValidUrl(input.originalUrl) : current.originalUrl
  const timestamp = now()

  db.prepare(
    `update short_links
     set code = ?, title = ?, original_url = ?, description = ?, deleted_at = ?, updated_at = ?
     where id = ?`
  ).run(
    nextCode,
    input.title !== undefined ? input.title?.trim() || null : current.title,
    nextUrl,
    input.description !== undefined ? input.description?.trim() || null : current.description,
    input.deletedAt === undefined ? current.deletedAt : input.deletedAt,
    timestamp,
    current.id,
  )

  return getShortLinkByCode(nextCode, ownerId)!
}

export function deleteShortLink(code: string, ownerId?: string) {
  const db = ensureDatabase()
  const current = getShortLinkByCode(code, ownerId)

  if (!current) {
    throw createError({ statusCode: 404, statusMessage: 'Short link not found.' })
  }

  const timestamp = now()

  db.prepare(
    'update short_links set deleted_at = ?, updated_at = ? where id = ?'
  ).run(timestamp, timestamp, current.id)

  return getShortLinkByCode(code, ownerId)!
}
