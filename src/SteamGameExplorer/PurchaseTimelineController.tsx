import React from 'react'
import { gameDataStore } from './dataStore/gameDataStore'
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from 'recharts';
import { FullGameNodeData } from './SteamGameExplorerController';

type PurchaseGenreData = Record<string, string | number>

export const mapToPurchaseGenreData = (gameNodeData: FullGameNodeData[]) => {
  const histogram = new Map<string, Record<string, number>>()
  const genres = new Set<string>()

  gameNodeData.forEach(game => {
    if (!(game.purchaseDate instanceof Date) || Number.isNaN(game.purchaseDate.getTime())) return

    const purchaseDate = [
      game.purchaseDate.getFullYear(),
      String(game.purchaseDate.getMonth() + 1).padStart(2, '0'),
      String(game.purchaseDate.getDate()).padStart(2, '0')
    ].join('-')

    if (!histogram.has(purchaseDate)) histogram.set(purchaseDate, {})

    const uniqueGenres = new Set(
      game.genre
        .split('|')
        .map(genre => genre.trim())
        .filter(Boolean)
    )

    uniqueGenres.forEach(genre => {
      genres.add(genre)
      const totals = histogram.get(purchaseDate)!
      totals[genre] = (totals[genre] ?? 0) + 1
    })
  })

  const data: PurchaseGenreData[] = Array.from(histogram.entries())
    .sort(([dateA], [dateB]) => dateA.localeCompare(dateB))
    .map(([purchaseDate, totals]) => ({
      purchaseDate,
      ...Object.fromEntries(Array.from(genres).map(genre => [genre, totals[genre] ?? 0]))
    }))

  return { data, genres: Array.from(genres).sort() }
}

const PurchaseTimelineController: React.FC = () => {
  const gameNodeData: FullGameNodeData[] = gameDataStore((state: any) => state.gameNodeData)
  const { data, genres } = mapToPurchaseGenreData(gameNodeData)

  return (
    <BarChart
      style={{ width: '100%', height: '100%' }}
      data={data}
      margin={{ top: 20, right: 20, left: 0, bottom: 20 }}
    >
      <CartesianGrid />
      <XAxis dataKey="purchaseDate" />
      <YAxis allowDecimals={false} />
      <Tooltip />
      <Legend />
      {genres.map((genre, index) => (
        <Bar
          key={genre}
          dataKey={genre}
          name={genre}
          stackId="genres"
          fill={`hsl(${(index * 137.508) % 360} 55% 55%)`}
        />
      ))}
    </BarChart>
  )
}

export default PurchaseTimelineController