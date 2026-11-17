// 一次性脚本：抓取示例数据用的番剧 / 游戏封面
// 用法：node scripts/fetch-covers.mjs
import { mkdir, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'

const OUT_DIR = path.resolve('public/covers')

const animeList = [
  { file: 'anime-frieren.jpg', search: 'Sousou no Frieren' },
  { file: 'anime-aot.jpg', search: 'Shingeki no Kyojin: The Final Season' },
  { file: 'anime-bocchi.jpg', search: 'Bocchi the Rock!' },
  { file: 'anime-oshinoko.jpg', search: 'Oshi no Ko' },
  { file: 'anime-cyberpunk.jpg', search: 'Cyberpunk: Edgerunners' },
  { file: 'anime-dungeon.jpg', search: 'Dungeon Meshi' },
  { file: 'anime-haikyuu.jpg', search: 'Haikyuu!!' },
  { file: 'anime-summertime.jpg', search: 'Summertime Render' }
]

const gameList = [
  { file: 'game-hollow-knight.jpg', search: 'Hollow Knight' },
  { file: 'game-stardew.jpg', search: 'Stardew Valley' },
  { file: 'game-elden-ring.jpg', search: 'ELDEN RING' },
  { file: 'game-it-takes-two.jpg', search: 'It Takes Two' },
  { file: 'game-civilization-6.jpg', search: 'Sid Meier Civilization VI' },
  { file: 'game-black-myth-wukong.jpg', search: 'Black Myth Wukong' },
  { file: 'game-sekiro.jpg', search: 'Sekiro Shadows Die Twice' },
  { file: 'game-cyberpunk-2077.jpg', search: 'Cyberpunk 2077' }
]

const ANILIST_ENDPOINT = 'https://graphql.anilist.co'
const ANILIST_QUERY = `query ($search: String) {
  Media(search: $search, type: ANIME) {
    id
    title { romaji native }
    coverImage { extraLarge large }
  }
}`

async function fetchJson(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    signal: AbortSignal.timeout(20000)
  })
  if (!response.ok) throw new Error(`HTTP ${response.status} ${url}`)
  return response.json()
}

async function download(url, file) {
  const response = await fetch(url, { signal: AbortSignal.timeout(30000) })
  if (!response.ok) throw new Error(`HTTP ${response.status} ${url}`)
  const buffer = Buffer.from(await response.arrayBuffer())
  if (buffer.length < 2000) throw new Error(`文件过小，可能是占位图：${url}`)
  await writeFile(path.join(OUT_DIR, file), buffer)
  return buffer.length
}

async function findAnimeCover(search) {
  const data = await fetchJson(ANILIST_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ query: ANILIST_QUERY, variables: { search } })
  })
  if (data.errors) throw new Error(data.errors[0]?.message || 'AniList 查询失败')
  const cover = data.data?.Media?.coverImage
  return cover?.extraLarge || cover?.large
}

async function findSteamApp(search) {
  const data = await fetchJson(
    `https://store.steampowered.com/api/storesearch/?term=${encodeURIComponent(search)}&l=english&cc=US`
  )
  const item = data.items?.[0]
  if (!item) throw new Error('Steam 没有搜索结果')
  return { id: item.id, name: item.name }
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true })

  for (const item of animeList) {
    const target = path.join(OUT_DIR, item.file)
    if (existsSync(target)) {
      console.log(`skip ${item.file}`)
      continue
    }
    try {
      const url = await findAnimeCover(item.search)
      const size = await download(url, item.file)
      console.log(`ok   ${item.file}  ${Math.round(size / 1024)} KB`)
    } catch (error) {
      console.log(`fail ${item.file}  ${error.message}`)
    }
    await new Promise((resolve) => setTimeout(resolve, 600))
  }

  for (const item of gameList) {
    const target = path.join(OUT_DIR, item.file)
    if (existsSync(target)) {
      console.log(`skip ${item.file}`)
      continue
    }
    try {
      const app = await findSteamApp(item.search)
      const candidates = [
        `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/${app.id}/library_600x900.jpg`,
        `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/${app.id}/header.jpg`
      ]
      let size = 0
      for (const url of candidates) {
        try {
          size = await download(url, item.file)
          break
        } catch (error) {
          if (url === candidates[candidates.length - 1]) throw error
        }
      }
      console.log(`ok   ${item.file}  ${Math.round(size / 1024)} KB  (${app.name})`)
    } catch (error) {
      console.log(`fail ${item.file}  ${error.message}`)
    }
    await new Promise((resolve) => setTimeout(resolve, 400))
  }
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
