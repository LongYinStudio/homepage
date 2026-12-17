import { computed, onMounted, onUnmounted, ref } from 'vue'

export type ColorScheme = 'light' | 'dark'
export type StoredScheme = ColorScheme | null

const STORAGE_KEY = 'color-scheme'

function readStoredScheme(): StoredScheme {
  try {
    const val = localStorage.getItem(STORAGE_KEY)
    return val === 'light' || val === 'dark' ? val : null
  } catch {
    return null
  }
}

function syncMetaTag(stored: StoredScheme) {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]')
  if (meta) {
    meta.content = stored ?? 'light dark'
  }
}

export function useTheme() {
  const storedScheme = ref<StoredScheme>(readStoredScheme())
  const mediaQuery =
    typeof window !== 'undefined' ? window.matchMedia('(prefers-color-scheme: dark)') : null
  const systemScheme = ref<ColorScheme>(mediaQuery?.matches ? 'dark' : 'light')

  const effectiveScheme = computed<ColorScheme>(() => storedScheme.value ?? systemScheme.value)
  const isPinned = computed(() => storedScheme.value !== null)

  function onSystemChange(e: MediaQueryListEvent) {
    systemScheme.value = e.matches ? 'dark' : 'light'
  }

  function onStorageChange(e: StorageEvent) {
    if (e.key === STORAGE_KEY) {
      storedScheme.value = readStoredScheme()
      syncMetaTag(storedScheme.value)
    }
  }

  function toggleTheme() {
    const target: ColorScheme = effectiveScheme.value === 'dark' ? 'light' : 'dark'
    if (target === systemScheme.value) {
      storedScheme.value = null
      try {
        localStorage.removeItem(STORAGE_KEY)
      } catch {
        // Ignore storage errors in restricted contexts
      }
    } else {
      storedScheme.value = target
      try {
        localStorage.setItem(STORAGE_KEY, target)
      } catch {
        // Ignore storage errors in restricted contexts
      }
    }
    syncMetaTag(storedScheme.value)
  }

  function resetToSystem() {
    storedScheme.value = null
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      // Ignore storage errors
    }
    syncMetaTag(null)
  }

  onMounted(() => {
    syncMetaTag(storedScheme.value)
    mediaQuery?.addEventListener('change', onSystemChange)
    window.addEventListener('storage', onStorageChange)
  })

  onUnmounted(() => {
    mediaQuery?.removeEventListener('change', onSystemChange)
    window.removeEventListener('storage', onStorageChange)
  })

  return {
    effectiveScheme,
    systemScheme,
    isPinned,
    toggleTheme,
    resetToSystem
  }
}
