import { useState } from 'react'
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import AuthModal from './components/AuthModal'
import TodoScreen from './screens/TodoScreen'

const DEV_MODE = true

type Screen = 'landing' | 'app'

export default function App() {
  const [screen, setScreen] = useState<Screen>('landing')
  const [showAuth, setShowAuth] = useState(false)

  if (screen === 'app') {
    return <TodoScreen onSignOut={() => setScreen('landing')} userEmail="daniel.fin@outlook.com" />
  }

  return (
    <View style={styles.page}>
      {/* Nav */}
      <View style={styles.nav}>
        <Text style={styles.logo}>punchr</Text>
        <TouchableOpacity style={styles.navBtn}>
          <Text style={styles.navBtnText}>Sign in</Text>
        </TouchableOpacity>
      </View>

      {/* Hero */}
      <View style={styles.hero}>
        <Text style={styles.tag}>TO-DO LIST, REIMAGINED</Text>
        <Text style={styles.headline}>Get it done.{'\n'}Stay on track.</Text>
        <Text style={styles.sub}>
          The cleanest way to capture tasks, stay focused, and actually finish what you start.
        </Text>
        <View style={styles.actions}>
          <TouchableOpacity style={styles.primaryBtn} onPress={() => setShowAuth(true)}>
            <Text style={styles.primaryBtnText}>Get started free</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.ghostBtn}>
            <Text style={styles.ghostBtnText}>See how it works</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Features */}
      <View style={styles.features}>
        {FEATURES.map((f) => (
          <View key={f.title} style={styles.card}>
            <Text style={styles.cardIcon}>{f.icon}</Text>
            <Text style={styles.cardTitle}>{f.title}</Text>
            <Text style={styles.cardDesc}>{f.desc}</Text>
          </View>
        ))}
      </View>

      <AuthModal
        visible={showAuth}
        onClose={() => setShowAuth(false)}
        onSubmit={() => {
          setShowAuth(false)
          setScreen('app')
        }}
      />

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2025 punchr. All rights reserved.</Text>
      </View>

      {/* Dev mode shortcut */}
      {DEV_MODE && (
        <TouchableOpacity style={styles.devBtn} onPress={() => setScreen('app')}>
          <Text style={styles.devBtnText}>⚙ DEV: Skip to app</Text>
        </TouchableOpacity>
      )}
    </View>
  )
}

const FEATURES = [
  { icon: '✏️', title: 'Capture anything', desc: 'Add tasks instantly. No friction between the thought and the list.' },
  { icon: '✅', title: 'Satisfying done', desc: 'Check things off and feel the progress. Your list, always up to date.' },
  { icon: '🎯', title: 'Stay focused', desc: 'Prioritise what matters today and ignore everything else.' },
]

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#0a0a0a',
    minHeight: '100vh' as any,
  },

  // Nav
  nav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingVertical: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a1a',
  },
  logo: {
    fontSize: 22,
    fontWeight: '700',
    color: '#ffffff',
    letterSpacing: -0.5,
  },
  navBtn: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#333',
  },
  navBtnText: {
    color: '#ccc',
    fontSize: 14,
    fontWeight: '500',
  },

  // Hero
  hero: {
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 100,
    paddingBottom: 80,
  },
  tag: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 2,
    color: '#666',
    marginBottom: 20,
  },
  headline: {
    fontSize: 64,
    fontWeight: '800',
    color: '#ffffff',
    textAlign: 'center',
    lineHeight: 72,
    letterSpacing: -2,
    marginBottom: 24,
  },
  sub: {
    fontSize: 18,
    color: '#888',
    textAlign: 'center',
    maxWidth: 440,
    lineHeight: 28,
    marginBottom: 40,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
  },
  primaryBtn: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 10,
  },
  primaryBtnText: {
    color: '#0a0a0a',
    fontSize: 15,
    fontWeight: '700',
  },
  ghostBtn: {
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#333',
  },
  ghostBtnText: {
    color: '#aaa',
    fontSize: 15,
    fontWeight: '500',
  },

  // Features
  features: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 16,
    paddingHorizontal: 40,
    paddingBottom: 80,
  },
  card: {
    backgroundColor: '#111',
    borderWidth: 1,
    borderColor: '#1e1e1e',
    borderRadius: 14,
    padding: 28,
    width: 280,
  },
  cardIcon: {
    fontSize: 28,
    marginBottom: 14,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 8,
  },
  cardDesc: {
    fontSize: 14,
    color: '#666',
    lineHeight: 22,
  },

  // Footer
  footer: {
    alignItems: 'center',
    paddingVertical: 32,
    borderTopWidth: 1,
    borderTopColor: '#1a1a1a',
  },
  footerText: {
    color: '#444',
    fontSize: 13,
  },

  // Dev button
  devBtn: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: '#1a0a2e',
    borderWidth: 1,
    borderColor: '#6c3db5',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  devBtnText: {
    color: '#a78bfa',
    fontSize: 12,
    fontWeight: '600',
  },
})
