import { useState } from 'react'
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native'

export type AuthField = {
  key: string
  label: string
  placeholder: string
  secureTextEntry?: boolean
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters'
}

export type AuthModalProps = {
  visible: boolean
  onClose: () => void
  onSubmit: (values: Record<string, string>) => void
  title?: string
  subtitle?: string
  submitLabel?: string
  fields?: AuthField[]
}

const DEFAULT_FIELDS: AuthField[] = [
  { key: 'username', label: 'Username', placeholder: 'yourname', autoCapitalize: 'none' },
  { key: 'email', label: 'Email', placeholder: 'you@example.com', autoCapitalize: 'none' },
  { key: 'password', label: 'Password', placeholder: '••••••••', secureTextEntry: true },
]

export default function AuthModal({
  visible,
  onClose,
  onSubmit,
  title = 'Create your account',
  subtitle = 'Start getting things done in seconds. Free forever.',
  submitLabel = 'Continue',
  fields = DEFAULT_FIELDS,
}: AuthModalProps) {
  const [values, setValues] = useState<Record<string, string>>({})

  const handleChange = (key: string, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }))
  }

  const handleSubmit = () => {
    onSubmit(values)
  }

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <TouchableOpacity style={StyleSheet.absoluteFill} onPress={onClose} />

        <View style={styles.card}>
          {/* Close */}
          <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
            <Text style={styles.closeBtnText}>✕</Text>
          </TouchableOpacity>

          {/* Header */}
          <Text style={styles.title}>{title}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}

          {/* Fields */}
          <View style={styles.fields}>
            {fields.map((field) => (
              <View key={field.key} style={styles.fieldGroup}>
                <Text style={styles.label}>{field.label}</Text>
                <TextInput
                  style={styles.input}
                  placeholder={field.placeholder}
                  placeholderTextColor="#555"
                  secureTextEntry={field.secureTextEntry}
                  autoCapitalize={field.autoCapitalize ?? 'sentences'}
                  value={values[field.key] ?? ''}
                  onChangeText={(v) => handleChange(field.key, v)}
                />
              </View>
            ))}
          </View>

          {/* Submit */}
          <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
            <Text style={styles.submitBtnText}>{submitLabel}</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  )
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    backgroundColor: '#111',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#222',
    padding: 32,
    width: '100%',
    maxWidth: 420,
  },
  closeBtn: {
    position: 'absolute',
    top: 16,
    right: 16,
    padding: 8,
  },
  closeBtnText: {
    color: '#555',
    fontSize: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 28,
    lineHeight: 20,
  },
  fields: {
    gap: 16,
    marginBottom: 24,
  },
  fieldGroup: {
    gap: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#aaa',
  },
  input: {
    backgroundColor: '#1a1a1a',
    borderWidth: 1,
    borderColor: '#2a2a2a',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#fff',
    outlineStyle: 'none',
  } as any,
  submitBtn: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  submitBtnText: {
    color: '#0a0a0a',
    fontSize: 15,
    fontWeight: '700',
  },
})
