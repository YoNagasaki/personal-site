import watchRecords from './anime.json' with { type: 'json' }
import bilibiliFollows from './anime-bilibili.json' with { type: 'json' }
import recommendations from './anime-recommendations.json' with { type: 'json' }

export const recommendationStatus = '推荐'
export const uncategorizedStatus = '未分类'

const matchingFollows = new Map(
  bilibiliFollows.filter((item) => item.localId).map((item) => [item.localId, item])
)
const verifiedLocalScores = { frieren: 9.9, haikyuu: 9.9 }

export const animeEntries = [
  ...watchRecords.map((item) => {
    const follow = matchingFollows.get(item.id)
    return {
      ...item,
      subtitle: `${item.year} 年`,
      status: follow?.status ?? item.status,
      rating: follow ? follow.rating : verifiedLocalScores[item.id] ?? null,
      detailUrl: follow?.detailUrl ?? item.detailUrl
    }
  }),
  ...bilibiliFollows.filter((item) => !item.localId).map((item) => ({
    ...item,
    subtitle: `${item.year} 年`,
    coverReferrerPolicy: 'no-referrer'
  })),
  ...recommendations.map((item) => ({
    ...item,
    status: recommendationStatus,
    subtitle: '稀饭动漫 · 轮播推荐'
  }))
]
