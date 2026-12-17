<script setup lang="ts">
import { BookOpen, Github, MessageCircle, Moon, Sun } from 'lucide-vue-next'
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
      <a href="#top" class="brand" aria-label="龙吟工作室首页顶部">
        <img
          :src="STUDIO_PROFILE.avatar"
          alt="龙吟工作室头像"
          class="brand-avatar"
          width="36"
          height="36"
        />
        <span class="brand-text">
          <span class="brand-title">{{ STUDIO_PROFILE.brandZh }}</span>
          <span class="brand-sub">{{ STUDIO_PROFILE.brandEn }}</span>
        </span>
      </a>

      <nav class="main-nav" aria-label="主导航">
        <a href="#projects" class="nav-link">开源项目</a>
        <a href="#stack" class="nav-link">技术栈</a>
        <a href="#legacy" class="nav-link">站点生态</a>
      </nav>

      <div class="header-actions">
        <a
          :href="STUDIO_PROFILE.blogUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="action-pill"
          title="访问技术博客"
        >
          <BookOpen :size="15" aria-hidden="true" />
          <span class="action-label">博客</span>
        </a>

        <a
          :href="STUDIO_PROFILE.githubUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="action-pill"
          aria-label="GitHub 主页"
          title="GitHub: LongYinStudio"
        >
          <Github :size="15" aria-hidden="true" />
          <span class="action-label">GitHub</span>
        </a>

        <button
          type="button"
          class="action-pill action-primary"
          @click="emit('openContact')"
        >
          <MessageCircle :size="15" aria-hidden="true" />
          <span>联系我</span>
        </button>

        <button
          type="button"
          class="theme-toggle"
          :aria-label="effectiveScheme === 'dark' ? '切换到浅色模式' : '切换到深色模式'"
          :title="
            isPinned
              ? `当前已固定为${effectiveScheme === 'dark' ? '深色' : '浅色'}模式（点击切换/恢复跟随系统）`
              : `跟随系统（当前${effectiveScheme === 'dark' ? '深色' : '浅色'}，点击切换）`
          "
          @click="toggleTheme"
        >
          <Sun v-if="effectiveScheme === 'dark'" :size="16" aria-hidden="true" />
          <Moon v-else :size="16" aria-hidden="true" />
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  inset-block-start: 0;
  z-index: 40;
  border-block-end: 1px solid var(--border-subtle);
  background: color-mix(in oklab, var(--bg-canvas) 82%, transparent);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
}

.header-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem 1.25rem;
  padding-block: 0.75rem;
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  min-inline-size: 0;
}

.brand-avatar {
  inline-size: 36px;
  block-size: 36px;
  border-radius: 50%;
  object-fit: cover;
  border: 1px solid var(--border-strong);
  flex-shrink: 0;
}

.brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.2;
}

.brand-title {
  font-weight: 700;
  font-size: 0.95rem;
  letter-spacing: -0.01em;
}

.brand-sub {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--text-muted);
}

.main-nav {
  display: none;
  align-items: center;
  gap: 0.25rem;
}

@media (min-width: 768px) {
  .main-nav {
    display: flex;
  }
}

.nav-link {
  padding: 0.4rem 0.75rem;
  border-radius: var(--radius-sm);
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--text-secondary);
  transition: color 0.16s ease, background-color 0.16s ease;
}

.nav-link:hover {
  color: var(--text-primary);
  background: var(--accent-soft);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.action-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.42rem 0.78rem;
  border-radius: 999px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  color: var(--text-secondary);
  font-size: 0.82rem;
  font-weight: 500;
  transition:
    color 0.16s ease,
    border-color 0.16s ease,
    background-color 0.16s ease,
    transform 0.16s ease;
}

.action-pill:hover {
  color: var(--text-primary);
  border-color: var(--border-strong);
}

.action-primary {
  border-color: color-mix(in oklab, var(--accent) 45%, transparent);
  background: var(--accent-soft);
  color: var(--accent);
}

.action-primary:hover {
  background: var(--accent);
  color: var(--accent-contrast);
  border-color: var(--accent);
}

.action-label {
  display: none;
}

@media (min-width: 520px) {
  .action-label {
    display: inline;
  }
}

.theme-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  inline-size: 34px;
  block-size: 34px;
  border-radius: 999px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  color: var(--text-secondary);
  transition: color 0.16s ease, border-color 0.16s ease, background-color 0.16s ease;
}

.theme-toggle:hover {
  color: var(--accent);
  border-color: var(--border-strong);
}
</style>
