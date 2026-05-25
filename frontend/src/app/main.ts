// ===============================
// 1. IMPORTS
// ===============================
import { createApp, reactive, computed, inject, provide } from 'vue'
import App from '../App.vue'

// ===============================
// 2. CONFIG (DDD-style)
// ===============================
const config = {
  apiBaseUrl: 'http://localhost:3001',
  defaultLang: 'en',
  fallbackLang: 'en',
}

// ===============================
// 3. API LAYER (Clean Architecture)
// ===============================
class ApiClient {
  baseUrl: string

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl
  }

  async request<T>(url: string, options?: RequestInit): Promise<T> {
    const res = await fetch(`${this.baseUrl}${url}`, {
      headers: {
        'Content-Type': 'application/json',
      },
      ...options,
    })

    if (!res.ok) {
      throw new Error(`API Error: ${res.status}`)
    }

    return res.json()
  }

  get<T>(url: string) {
    return this.request<T>(url)
  }

  post<T>(url: string, body: unknown) {
    return this.request<T>(url, {
      method: 'POST',
      body: JSON.stringify(body),
    })
  }
}

const api = new ApiClient(config.apiBaseUrl)

// ===============================
// 4. EVENT BUS (overengineering 😄)
// ===============================
type EventHandler = (payload?: any) => void

class EventBus {
  private events = new Map<string, EventHandler[]>()

  on(event: string, handler: EventHandler) {
    const handlers = this.events.get(event) || []
    handlers.push(handler)
    this.events.set(event, handlers)
  }

  emit(event: string, payload?: any) {
    const handlers = this.events.get(event) || []
    handlers.forEach(h => h(payload))
  }
}

const eventBus = new EventBus()

// ===============================
// 5. I18N (lightweight)
// ===============================
const translations = {
  en: {
    hello: 'Hello',
  },
  es: {
    hello: 'Hola',
  },
}

const i18nState = reactive({
  lang: config.defaultLang,
})

function t(key: string): string {
  return (
    translations[i18nState.lang as keyof typeof translations]?.[key] ||
    translations[config.fallbackLang as keyof typeof translations]?.[key] ||
    key
  )
}

function setLanguage(lang: string) {
  i18nState.lang = lang
  eventBus.emit('languageChanged', lang)
}

// ===============================
// 6. THEME SYSTEM
// ===============================
const themeState = reactive({
  mode: 'light' as 'light' | 'dark',
})

function applyTheme() {
  document.documentElement.setAttribute('data-theme', themeState.mode)
}

function toggleTheme() {
  themeState.mode = themeState.mode === 'light' ? 'dark' : 'light'
  applyTheme()
  eventBus.emit('themeChanged', themeState.mode)
}

// ===============================
// 7. STORE (simple reactive)
// ===============================
const store = reactive({
  user: null as null | { id: number; name: string },
  isLoading: false,
})

// ===============================
// 8. FEATURES (use-cases)
// ===============================
async function fetchHealth() {
  store.isLoading = true
  try {
    const res = await api.get<{ status: string }>('/health')
    console.log('API:', res)
  } finally {
    store.isLoading = false
  }
}

async function login() {
  store.user = { id: 1, name: 'John Doe' }
  eventBus.emit('userLoggedIn', store.user)
}

// ===============================
// 9. DEPENDENCY INJECTION
// ===============================
const DI_KEYS = {
  api: Symbol('api'),
  i18n: Symbol('i18n'),
  theme: Symbol('theme'),
  store: Symbol('store'),
}

function setupDI(app: any) {
  app.provide(DI_KEYS.api, api)
  app.provide(DI_KEYS.i18n, { t, setLanguage })
  app.provide(DI_KEYS.theme, { toggleTheme })
  app.provide(DI_KEYS.store, store)
}

// ===============================
// 10. COMPOSABLES (future FSD)
// ===============================
export function useApi() {
  return inject(DI_KEYS.api) as ApiClient
}

export function useI18n() {
  return inject(DI_KEYS.i18n) as {
    t: typeof t
    setLanguage: typeof setLanguage
  }
}

export function useTheme() {
  return inject(DI_KEYS.theme) as {
    toggleTheme: typeof toggleTheme
  }
}

export function useStore() {
  return inject(DI_KEYS.store) as typeof store
}

// ===============================
// 11. APP INIT
// ===============================
const app = createApp(App)

setupDI(app)
applyTheme()

// demo init calls
fetchHealth()

app.mount('#app')