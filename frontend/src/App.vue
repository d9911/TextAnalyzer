<template>
  <main class="app-shell">
    <section class="card">
      <p class="eyebrow">Frontend scaffold</p>
      <h1>Vue + Vite</h1>
      <p class="lead">
        Это стартовый single-file-friendly каркас. Дальше можно разнести на FSD.
      </p>

      <div class="grid">
        <button class="btn" @click="toggleTheme">Theme: {{ theme }}</button>
        <button class="btn" @click="toggleLang">Lang: {{ lang }}</button>
        <button class="btn ghost" @click="pingApi">Ping API</button>
      </div>

      <pre class="code">{{ status }}</pre>
    </section>
  </main>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'

const theme = ref<'light' | 'dark'>('light')
const lang = ref<'en' | 'es'>('en')
const status = ref('idle')

const apiBaseUrl = 'http://localhost:3000'

const themeLabel = computed(() => theme.value)

function toggleTheme() {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
  document.documentElement.dataset.theme = theme.value
}

function toggleLang() {
  lang.value = lang.value === 'en' ? 'es' : 'en'
}

async function pingApi() {
  status.value = 'loading...'
  try {
    const res = await fetch(`${apiBaseUrl}/health`)
    const data = (await res.json()) as { status: string }
    status.value = JSON.stringify(data, null, 2)
  } catch (error) {
    status.value = error instanceof Error ? error.message : 'Unknown error'
  }
}

// onMounted(() => {
//   document.documentElement.dataset.theme = theme.value
// })
// <!-- </script> -->