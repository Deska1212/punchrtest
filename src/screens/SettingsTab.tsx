import { View, Text, TouchableOpacity } from 'react-native'
import type { Theme, ColorTokens } from '../theme'

type Props = {
  theme: Theme
  onThemeChange: (t: Theme) => void
  userEmail: string
  onSignOut: () => void
  c: ColorTokens
}

export default function SettingsTab({ theme, onThemeChange, userEmail, onSignOut, c }: Props) {
  return (
    <View style={{ maxWidth: 560, width: '100%', alignSelf: 'center', paddingHorizontal: 24, paddingTop: 48, paddingBottom: 80 }}>
      <Text style={{ fontSize: 32, fontWeight: '800', color: c.text, letterSpacing: -1, marginBottom: 32 }}>
        Settings
      </Text>

      {/* Account */}
      <Section label="Account" c={c}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
          <View style={{
            width: 48, height: 48, borderRadius: 24,
            backgroundColor: c.primaryBg,
            alignItems: 'center', justifyContent: 'center',
          }}>
            <Text style={{ fontSize: 18, fontWeight: '700', color: c.primaryText }}>
              {userEmail.charAt(0).toUpperCase()}
            </Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 15, fontWeight: '600', color: c.text }}>{userEmail}</Text>
            <Text style={{ fontSize: 12, color: c.textDim, marginTop: 2 }}>Pro plan · $30 / month</Text>
          </View>
          <View style={{
            paddingHorizontal: 10, paddingVertical: 4,
            backgroundColor: theme === 'dark' ? '#1a2e1a' : '#e8f5e9',
            borderRadius: 6,
          }}>
            <Text style={{ fontSize: 11, fontWeight: '700', color: '#4ade80', letterSpacing: 0.5 }}>ACTIVE</Text>
          </View>
        </View>
      </Section>

      {/* Appearance */}
      <Section label="Appearance" c={c}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View>
            <Text style={{ fontSize: 15, fontWeight: '500', color: c.text }}>Theme</Text>
            <Text style={{ fontSize: 13, color: c.textDim, marginTop: 2 }}>
              {theme === 'dark' ? 'Dark mode is on' : 'Light mode is on'}
            </Text>
          </View>
          {/* Toggle pill */}
          <View style={{
            flexDirection: 'row',
            backgroundColor: c.tabBarBg,
            borderRadius: 10,
            padding: 4,
            borderWidth: 1,
            borderColor: c.tabBarBorder,
            gap: 4,
          }}>
            {(['dark', 'light'] as Theme[]).map((t) => (
              <TouchableOpacity
                key={t}
                onPress={() => onThemeChange(t)}
                style={{
                  paddingHorizontal: 16,
                  paddingVertical: 7,
                  borderRadius: 7,
                  backgroundColor: theme === t ? c.primaryBg : 'transparent',
                }}
              >
                <Text style={{
                  fontSize: 13,
                  fontWeight: '600',
                  color: theme === t ? c.primaryText : c.textDim,
                }}>
                  {t === 'dark' ? 'Dark' : 'Light'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </Section>

      {/* Account actions */}
      <Section label="Account actions" c={c}>
        <TouchableOpacity
          onPress={onSignOut}
          style={{
            paddingHorizontal: 18,
            paddingVertical: 10,
            borderRadius: 8,
            borderWidth: 1,
            borderColor: c.borderStrong,
            alignSelf: 'flex-start',
          }}
        >
          <Text style={{ fontSize: 14, fontWeight: '500', color: c.textSub }}>Sign out</Text>
        </TouchableOpacity>
      </Section>
    </View>
  )
}

function Section({ label, children, c }: { label: string; children: React.ReactNode; c: ColorTokens }) {
  return (
    <View style={{ marginBottom: 28 }}>
      <Text style={{
        fontSize: 11,
        fontWeight: '600',
        color: c.textDim,
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: 12,
      }}>
        {label}
      </Text>
      <View style={{
        backgroundColor: c.surface,
        borderWidth: 1,
        borderColor: c.border,
        borderRadius: 14,
        padding: 20,
      }}>
        {children}
      </View>
    </View>
  )
}
