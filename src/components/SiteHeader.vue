<script setup lang="ts">
import { Moon, Sun } from 'lucide-vue-next'
import { STUDIO_PROFILE } from '@/data/studio'
import { useTheme } from '@/composables/useTheme'

const emit = defineEmits<{
  openContact: []
}>()

const { effectiveScheme, isPinned, toggleTheme } = useTheme()
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <a href="#top" class="brand" aria-label="龙吟工作室首页">
        <span class="brand-zh">{{ STUDIO_PROFILE.brandZh }}</span>
        <span class="brand-en">{{ STUDIO_PROFILE.brandEn }}</span>
      </a>

      <div class="header-right">
        <nav class="main-nav" aria-label="主导航">
          <a href="#projects" class="nav-link">项目</a>
          <a href="#stack" class="nav-link">环境与技术栈</a>
          <a
            :href="STUDIO_PROFILE.blogUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="nav-link"
          >
            博客
          </a>
          <button type="button" class="nav-link nav-btn" @click="emit('openContact')">
            联系
          </button>
        </nav>

        <button
          type="button"
          class="theme-toggle"
          :aria-label="effectiveScheme === 'dark' ? '切换到浅色模式' : '切换到深色模式'"
          :title="
            isPinned
              ? `当前固定为${effectiveScheme === 'dark' ? '深色' : '浅色'}（点击切换）`
              : `跟随系统（当前${effectiveScheme === 'dark' ? '深色' : '浅色'}）`
          "
          @click="toggleTheme"
        >
          <Sun v-if="effectiveScheme === 'dark'" :size="15" aria-hidden="true" />
          <Moon v-else :size="15" aria-hidden="true" />
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  padding-block: 1.5rem 1.25rem;
}

.header-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem 1.25rem;
  padding-block-end: 1.15rem;
  border-block-end: 1px solid var(--border-subtle);
}

.brand {
  display: inline-flex;
  align-items: baseline;
  gap: 0.5rem;
}

.brand-zh {
  font-size: 0.96rem;
  font-weight: 600;
  letter-spacing: 0.01em;
}

.brand-en {
  display: none;
  font-family: var(--font-mono);
  font-size: 0.76rem;
  color: var(--text-muted);
}

@media (min-width: 560px) {
  .brand-en {
    display: inline;
  }
}

.header-right {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.main-nav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.25rem 1.1rem;
}

.nav-link {
  font-size: 0.88rem;
  color: var(--text-secondary);
  transition: color 0.15s ease;
}

.nav-link:hover {
  color: var(--text-primary);
}

.nav-btn {
  padding: 0;
  border: 0;
  background: transparent;
}

.theme-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  inline-size: 30px;
  block-size: 30px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-subtle);
  background: transparent;
  color: var(--text-secondary);
  transition:
    color 0.15s ease,
    border-color 0.15s ease,
    background-color 0.15s ease;
}

.theme-toggle:hover {
  color: var(--text-primary);
  border-color: var(--border-strong);
  background: var(--bg-subtle);
}
</style>
