import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

const root = process.cwd()
const steamId = '76561199369015313'
const envPath = path.join(root, '.env.local')
const gamesPath = path.join(root, 'src/data/games.json')

function parseEnvValue(value = '') {
  const trimmed = value.trim()
  if ((trimmed.startsWith('"') && trimmed.endsWith('"')) || (trimmed.startsWith("'") && trimmed.endsWith("'"))) {
    return trimmed.slice(1, -1)
  }
  return trimmed.replace(/\s+#.*$/, '').trim()
}

async function getApiKey() {
  if (process.env.STEAM_WEB_API_KEY?.trim()) return process.env.STEAM_WEB_API_KEY.trim()
  try {
    const envText = await readFile(envPath, 'utf8')
    const line = envText.split(/\r?\n/).find((item) => /^\s*(?:export\s+)?STEAM_WEB_API_KEY\s*=/.test(item))
    return line ? parseEnvValue(line.slice(line.indexOf('=') + 1)) : ''
  } catch {
    return ''
  }
}

const apiKey = await getApiKey()
if (!apiKey) {
  console.error('缺少 Steam Web API Key。请在项目根目录 .env.local 中设置 STEAM_WEB_API_KEY，然后重试。')
  process.exit(1)
}

const endpoint = new URL('https://api.steampowered.com/IPlayerService/GetOwnedGames/v1/')
endpoint.searchParams.set('key', apiKey)
endpoint.searchParams.set('steamid', steamId)
endpoint.searchParams.set('include_appinfo', 'true')
endpoint.searchParams.set('include_played_free_games', 'true')

console.log('正在读取 Steam 游戏库…')
let payload
try {
  const response = await fetch(endpoint, { signal: AbortSignal.timeout(30000) })
  if (!response.ok) throw new Error(`Steam API 返回 HTTP ${response.status}`)
  payload = await response.json()
} catch (error) {
  console.error(`读取 Steam 游戏库失败：${error.message}`)
  console.error('请检查网络、API Key 是否有效，以及 Steam 游戏详情是否设为公开。')
  process.exit(1)
}

const library = payload?.response?.games
if (!Array.isArray(library)) {
  console.error('Steam 没有返回游戏列表。请确认 Steam 个人资料中的「游戏详情」设为公开。')
  process.exit(1)
}
if (library.length === 0) {
  console.error('Steam 返回了空游戏列表，未修改本地数据。请检查游戏详情隐私设置或确认该账号有可见游戏。')
  process.exit(1)
}

let existing
try {
  existing = JSON.parse(await readFile(gamesPath, 'utf8'))
  if (!Array.isArray(existing)) throw new Error('games.json 不是数组')
} catch (error) {
  console.error(`读取现有游戏记录失败：${error.message}`)
  process.exit(1)
}

const curatedByAppId = new Map(
  existing.filter((game) => Number.isFinite(Number(game.steamAppId))).map((game) => [Number(game.steamAppId), game])
)
const importedAppIds = new Set()
const imported = library
  .filter((game) => Number.isFinite(Number(game.appid)))
  .map((game) => {
    const appId = Number(game.appid)
    importedAppIds.add(appId)
    const curated = curatedByAppId.get(appId)
    const minutes = Math.max(0, Number(game.playtime_forever) || 0)
    const cover = `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/${appId}/library_600x900.jpg`
    return {
      ...(curated || {}),
      id: curated?.id || `steam-${appId}`,
      steamAppId: appId,
      title: curated?.title || game.name || `Steam 游戏 ${appId}`,
      platform: curated?.platform || 'Steam · PC',
      hours: Math.round(minutes / 60),
      steamPlaytimeMinutes: minutes,
      status: curated?.status || 'Steam 库',
      rating: curated?.rating ?? null,
      tags: curated?.tags || [],
      comment: curated?.comment || '',
      accent: curated?.accent || 'linear-gradient(135deg,#334155,#8b5cf6)',
      cover: curated?.cover || cover
    }
  })

// Keep existing personal records, including games not present in the current Steam API result.
const importedCuratedIds = new Set(imported.map((game) => game.id))
const preserved = existing.filter((game) => !importedCuratedIds.has(game.id))
const merged = [...imported, ...preserved].sort((a, b) => (b.steamPlaytimeMinutes ?? b.hours * 60) - (a.steamPlaytimeMinutes ?? a.hours * 60))

try {
  await writeFile(gamesPath, `${JSON.stringify(merged, null, 2)}\n`, 'utf8')
} catch (error) {
  console.error(`保存游戏记录失败：${error.message}`)
  process.exit(1)
}

const newCount = imported.filter((game) => !curatedByAppId.has(game.steamAppId)).length
console.log(`同步完成：读取 ${imported.length} 款游戏，新加入 ${newCount} 款，保留并更新已有个人记录 ${imported.length - newCount} 款。`)
console.log('游玩时间按 Steam 返回的分钟数取整为小时，更新已写入 src/data/games.json。')

