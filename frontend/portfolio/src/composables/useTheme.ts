import { ref } from 'vue'

// The initial class is set by an inline script in index.html (no flash on load).
const isDark = ref(!document.documentElement.classList.contains('light-mode'))

function toggle() {
  isDark.value = !isDark.value
  localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
  document.documentElement.classList.toggle('light-mode', !isDark.value)
}

export function useTheme() {
  return { isDark, toggle }
}
