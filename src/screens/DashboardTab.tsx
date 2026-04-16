import { View, Text } from 'react-native'
import type { ColorTokens } from '../theme'

type Todo = {
  id: string
  text: string
  completed: boolean
}

type Props = {
  todos: Todo[]
  c: ColorTokens
}

export default function DashboardTab({ todos, c }: Props) {
  const total = todos.length
  const completed = todos.filter((t) => t.completed).length
  const remaining = total - completed
  const pct = total === 0 ? 0 : Math.round((completed / total) * 100)

  const recentCompleted = todos.filter((t) => t.completed).slice(0, 5)
  const recentAdded = todos.slice(0, 5)

  return (
    <View style={{ maxWidth: 700, width: '100%', alignSelf: 'center', paddingHorizontal: 24, paddingTop: 48, paddingBottom: 80 }}>
      <Text style={{ fontSize: 32, fontWeight: '800', color: c.text, letterSpacing: -1, marginBottom: 28 }}>
        Dashboard
      </Text>

      {/* Stat cards */}
      <View style={{ flexDirection: 'row', gap: 12, marginBottom: 28, flexWrap: 'wrap' as any }}>
        <StatCard value={total} label="Total tasks" valueColor={c.text} c={c} />
        <StatCard value={completed} label="Completed" valueColor="#4ade80" c={c} accent="#1a2e1a" />
        <StatCard value={remaining} label="Remaining" valueColor="#f87171" c={c} accent="#2e1a1a" />
      </View>

      {/* Progress */}
      <View style={{ marginBottom: 28 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <Text style={{ fontSize: 14, fontWeight: '600', color: c.textMuted }}>Overall progress</Text>
          <Text style={{ fontSize: 14, fontWeight: '700', color: c.text }}>{pct}%</Text>
        </View>
        <View style={{ height: 6, backgroundColor: c.progressTrack, borderRadius: 99, overflow: 'hidden' }}>
          <View style={{ height: 6, backgroundColor: '#4ade80', borderRadius: 99, width: `${pct}%` as any }} />
        </View>
        {total === 0 && (
          <Text style={{ color: c.textFaint, fontSize: 13, marginTop: 10 }}>
            Add some tasks to see your progress.
          </Text>
        )}
      </View>

      {/* Two-column panels */}
      <View style={{ flexDirection: 'row', gap: 12, flexWrap: 'wrap' as any }}>
        <Panel title="Recently added" c={c}>
          {recentAdded.length === 0 ? (
            <Text style={{ color: c.textFaint, fontSize: 14 }}>No tasks yet.</Text>
          ) : (
            recentAdded.map((t) => (
              <View key={t.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <View style={{ width: 6, height: 6, borderRadius: 99, backgroundColor: t.completed ? '#4ade80' : c.borderStrong }} />
                <Text
                  style={{ flex: 1, fontSize: 14, color: t.completed ? c.textFaint : c.textSub, textDecorationLine: t.completed ? 'line-through' : 'none' }}
                  numberOfLines={1}
                >
                  {t.text}
                </Text>
              </View>
            ))
          )}
        </Panel>

        <Panel title="Completed" c={c}>
          {recentCompleted.length === 0 ? (
            <Text style={{ color: c.textFaint, fontSize: 14 }}>Nothing done yet.</Text>
          ) : (
            recentCompleted.map((t) => (
              <View key={t.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <Text style={{ color: '#4ade80', fontSize: 12, fontWeight: '700', width: 16 }}>✓</Text>
                <Text style={{ flex: 1, fontSize: 14, color: c.textFaint, textDecorationLine: 'line-through' }} numberOfLines={1}>
                  {t.text}
                </Text>
              </View>
            ))
          )}
        </Panel>
      </View>
    </View>
  )
}

function StatCard({
  value,
  label,
  valueColor,
  c,
  accent,
}: {
  value: number
  label: string
  valueColor: string
  c: ColorTokens
  accent?: string
}) {
  return (
    <View style={{
      flex: 1,
      minWidth: 120,
      backgroundColor: c.statCardBg,
      borderWidth: 1,
      borderColor: accent ?? c.statCardBorder,
      borderRadius: 14,
      padding: 20,
    }}>
      <Text style={{ fontSize: 36, fontWeight: '800', color: valueColor, letterSpacing: -1, marginBottom: 4 }}>
        {value}
      </Text>
      <Text style={{ fontSize: 12, color: c.textDim, fontWeight: '500', textTransform: 'uppercase' as any, letterSpacing: 1 }}>
        {label}
      </Text>
    </View>
  )
}

function Panel({ title, children, c }: { title: string; children: React.ReactNode; c: ColorTokens }) {
  return (
    <View style={{
      flex: 1,
      minWidth: 200,
      backgroundColor: c.statCardBg,
      borderWidth: 1,
      borderColor: c.statCardBorder,
      borderRadius: 14,
      padding: 20,
    }}>
      <Text style={{ fontSize: 13, fontWeight: '600', color: c.textDim, textTransform: 'uppercase' as any, letterSpacing: 1, marginBottom: 14 }}>
        {title}
      </Text>
      {children}
    </View>
  )
}
