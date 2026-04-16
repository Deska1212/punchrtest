import { useRef, useState } from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
} from 'react-native'
import DashboardTab from './DashboardTab'
import SettingsTab from './SettingsTab'
import { colors } from '../theme'
import type { Theme, ColorTokens } from '../theme'

type Tab = 'tasks' | 'dashboard' | 'settings'
type Filter = 'all' | 'active' | 'completed'

export type Todo = {
  id: string
  text: string
  completed: boolean
}

type Props = {
  onSignOut: () => void
  userEmail?: string
}

export default function TodoScreen({ onSignOut, userEmail = 'user@example.com' }: Props) {
  const [tab, setTab] = useState<Tab>('tasks')
  const [todos, setTodos] = useState<Todo[]>([])
  const [input, setInput] = useState('')
  const [filter, setFilter] = useState<Filter>('all')
  const [theme, setTheme] = useState<Theme>('dark')
  const inputRef = useRef<TextInput>(null)

  const c: ColorTokens = colors[theme]

  const addTodo = () => {
    const text = input.trim()
    if (!text) return
    setTodos((prev) => [
      { id: Date.now().toString(), text, completed: false },
      ...prev,
    ])
    setInput('')
    setTimeout(() => inputRef.current?.focus(), 0)
  }

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    )
  }

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id))
  }

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((t) => !t.completed))
  }

  const filtered = todos.filter((t) => {
    if (filter === 'active') return !t.completed
    if (filter === 'completed') return t.completed
    return true
  })

  const remaining = todos.filter((t) => !t.completed).length

  const TABS: { key: Tab; label: string }[] = [
    { key: 'tasks', label: 'Tasks' },
    { key: 'dashboard', label: 'Dashboard' },
    { key: 'settings', label: 'Settings' },
  ]

  return (
    <View style={{ flex: 1, backgroundColor: c.bg, minHeight: '100vh' as any }}>
      {/* Header */}
      <View style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 40,
        paddingVertical: 20,
        borderBottomWidth: 1,
        borderBottomColor: c.headerBorder,
      }}>
        <Text style={{ fontSize: 22, fontWeight: '700', color: c.text, letterSpacing: -0.5 }}>
          punchr
        </Text>

        <View style={{
          flexDirection: 'row',
          gap: 4,
          backgroundColor: c.tabBarBg,
          borderRadius: 10,
          padding: 4,
          borderWidth: 1,
          borderColor: c.tabBarBorder,
        }}>
          {TABS.map((t) => (
            <TouchableOpacity
              key={t.key}
              style={{
                paddingHorizontal: 16,
                paddingVertical: 7,
                borderRadius: 7,
                backgroundColor: tab === t.key ? c.primaryBg : 'transparent',
              }}
              onPress={() => setTab(t.key)}
            >
              <Text style={{
                fontSize: 13,
                fontWeight: '600',
                color: tab === t.key ? c.primaryText : c.textDim,
              }}>
                {t.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ width: 80 }} />
      </View>

      {/* Tab content */}
      {tab === 'dashboard' ? (
        <DashboardTab todos={todos} c={c} />
      ) : tab === 'settings' ? (
        <SettingsTab
          theme={theme}
          onThemeChange={setTheme}
          userEmail={userEmail}
          onSignOut={onSignOut}
          c={c}
        />
      ) : (
        <View style={{
          maxWidth: 600,
          width: '100%',
          alignSelf: 'center',
          paddingHorizontal: 24,
          paddingTop: 48,
          paddingBottom: 80,
        }}>
          <Text style={{ fontSize: 32, fontWeight: '800', color: c.text, letterSpacing: -1, marginBottom: 28 }}>
            My tasks
          </Text>

          {/* Input */}
          <View style={{ flexDirection: 'row', gap: 10, marginBottom: 20 }}>
            <TextInput
              ref={inputRef}
              style={{
                flex: 1,
                backgroundColor: c.surface,
                borderWidth: 1,
                borderColor: c.borderMid,
                borderRadius: 10,
                paddingHorizontal: 16,
                paddingVertical: 14,
                fontSize: 15,
                color: c.text,
                outlineStyle: 'none',
              } as any}
              placeholder="Add a new task..."
              placeholderTextColor={c.placeholder}
              value={input}
              onChangeText={setInput}
              onSubmitEditing={addTodo}
              blurOnSubmit={false}
              returnKeyType="done"
            />
            <TouchableOpacity
              style={{
                backgroundColor: c.primaryBg,
                borderRadius: 10,
                width: 48,
                alignItems: 'center',
                justifyContent: 'center',
              }}
              onPress={addTodo}
            >
              <Text style={{ color: c.primaryText, fontSize: 24, fontWeight: '300', lineHeight: 28 }}>+</Text>
            </TouchableOpacity>
          </View>

          {/* Filters */}
          <View style={{ flexDirection: 'row', gap: 8, marginBottom: 24 }}>
            {(['all', 'active', 'completed'] as Filter[]).map((f) => (
              <TouchableOpacity
                key={f}
                style={{
                  paddingHorizontal: 14,
                  paddingVertical: 6,
                  borderRadius: 6,
                  borderWidth: 1,
                  borderColor: filter === f ? c.filterActiveBorder : 'transparent',
                  backgroundColor: filter === f ? c.filterActiveBg : 'transparent',
                }}
                onPress={() => setFilter(f)}
              >
                <Text style={{
                  color: filter === f ? c.text : c.textDim,
                  fontSize: 13,
                  fontWeight: '500',
                }}>
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* List */}
          {filtered.length === 0 ? (
            <View style={{ paddingVertical: 48, alignItems: 'center' }}>
              <Text style={{ color: c.textFaint, fontSize: 15 }}>
                {filter === 'completed' ? 'Nothing completed yet.' : 'No tasks. Add one above.'}
              </Text>
            </View>
          ) : (
            <FlatList
              data={filtered}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
              renderItem={({ item }) => (
                <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 14, gap: 14 }}>
                  <TouchableOpacity
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: 6,
                      borderWidth: 2,
                      borderColor: item.completed ? c.primaryBg : c.checkboxBorder,
                      backgroundColor: item.completed ? c.primaryBg : 'transparent',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                    onPress={() => toggleTodo(item.id)}
                  >
                    {item.completed && (
                      <Text style={{ color: c.primaryText, fontSize: 13, fontWeight: '700' }}>✓</Text>
                    )}
                  </TouchableOpacity>
                  <Text style={{
                    flex: 1,
                    fontSize: 15,
                    color: item.completed ? c.textFaint : c.textSub,
                    textDecorationLine: item.completed ? 'line-through' : 'none',
                  }}>
                    {item.text}
                  </Text>
                  <TouchableOpacity style={{ padding: 4 }} onPress={() => deleteTodo(item.id)}>
                    <Text style={{ color: c.textFaint, fontSize: 13 }}>✕</Text>
                  </TouchableOpacity>
                </View>
              )}
              ItemSeparatorComponent={() => (
                <View style={{ height: 1, backgroundColor: c.separator }} />
              )}
            />
          )}

          {/* Footer */}
          {todos.length > 0 && (
            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingTop: 16,
              borderTopWidth: 1,
              borderTopColor: c.separator,
              marginTop: 4,
            }}>
              <Text style={{ color: c.textFaint, fontSize: 13 }}>
                {remaining} item{remaining !== 1 ? 's' : ''} left
              </Text>
              {todos.some((t) => t.completed) && (
                <TouchableOpacity onPress={clearCompleted}>
                  <Text style={{ color: c.textDim, fontSize: 13 }}>Clear completed</Text>
                </TouchableOpacity>
              )}
            </View>
          )}
        </View>
      )}
    </View>
  )
}
