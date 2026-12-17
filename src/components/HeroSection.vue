<script setup lang="ts">
import { ref } from 'vue'
import { ArrowDownRight, BookOpen, Github, Sparkles, Terminal } from 'lucide-vue-next'
import { STUDIO_PROFILE } from '@/data/studio'

const emit = defineEmits<{
  openContact: []
}>()

type TabId = 'neofetch' | 'whoami' | 'links'
const activeTab = ref<TabId>('neofetch')
</script>

<template>
  <section id="top" class="hero">
    <div class="hero-ambient" aria-hidden="true">
      <img :src="STUDIO_PROFILE.heroBg" alt="" class="hero-bg-img" />
      <div class="hero-grid-overlay" />
    </div>

    <div class="container hero-layout">
      <div class="hero-copy reveal">
        <div class="status-badge">
          <span class="status-dot" aria-hidden="true" />
          <Terminal :size="13" aria-hidden="true" />
          <code>{{ STUDIO_PROFILE.bioCommand }}</code>
          <span class="status-divider" aria-hidden="true">·</span>
          <span>Full-Stack Studio</span>
        </div>

        <h1 class="hero-title">
          <span class="title-main">{{ STUDIO_PROFILE.brandZh }}</span>
          <span class="title-accent">{{ STUDIO_PROFILE.headline }}</span>
        </h1>

        <p class="hero-motto">
          <Sparkles :size="15" aria-hidden="true" />
          <span>{{ STUDIO_PROFILE.motto }} · Keep Learning &amp; Coding</span>
        </p>

        <p class="hero-summary">{{ STUDIO_PROFILE.summary }}</p>

        <div class="hero-ctas">
          <a href="#projects" class="btn btn-primary">
            <span>浏览开源项目</span>
            <ArrowDownRight :size="16" aria-hidden="true" />
          </a>
          <a
            :href="STUDIO_PROFILE.blogUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-secondary"
          >
            <BookOpen :size="16" aria-hidden="true" />
            <span>访问技术博客</span>
          </a>
          <a
            :href="STUDIO_PROFILE.githubUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-ghost"
          >
            <Github :size="16" aria-hidden="true" />
            <span>GitHub</span>
          </a>
        </div>
      </div>

      <aside class="terminal-card reveal" aria-label="开发者终端名片">
        <div class="terminal-chrome">
          <div class="traffic-lights" aria-hidden="true">
            <span class="dot red" />
            <span class="dot yellow" />
            <span class="dot green" />
          </div>
          <div class="terminal-tabs" role="tablist" aria-label="终端信息视图">
            <button
              type="button"
              role="tab"
              :aria-selected="activeTab === 'neofetch'"
              class="term-tab"
              :class="{ active: activeTab === 'neofetch' }"
              @click="activeTab = 'neofetch'"
            >
              neofetch
            </button>
            <button
              type="button"
              role="tab"
              :aria-selected="activeTab === 'whoami'"
              class="term-tab"
              :class="{ active: activeTab === 'whoami' }"
              @click="activeTab = 'whoami'"
            >
              init.lua
            </button>
            <button
              type="button"
              role="tab"
              :aria-selected="activeTab === 'links'"
              class="term-tab"
              :class="{ active: activeTab === 'links' }"
              @click="activeTab = 'links'"
            >
              links.json
            </button>
          </div>
        </div>

        <div class="terminal-body">
          <div v-if="activeTab === 'neofetch'" class="term-pane" role="tabpanel">
            <div class="fetch-header">
              <img
                :src="STUDIO_PROFILE.avatar"
                alt="LongYinStudio 头像"
                class="fetch-avatar"
                width="64"
                height="64"
              />
              <div>
                <div class="fetch-user">
                  <span class="c-accent">longyinstudio</span>@<span class="c-emerald">archlinux</span>
                </div>
                <div class="fetch-sep">────────────────────────</div>
                <div class="fetch-tagline">{{ STUDIO_PROFILE.motto }}</div>
              </div>
            </div>

            <dl class="fetch-specs">
              <div class="spec-row">
                <dt>OS / WM</dt>
                <dd>Arch Linux · Hyprland / KDE</dd>
              </div>
              <div class="spec-row">
                <dt>Editor</dt>
                <dd>Neovim (<code>:s/IDE/neovim/g</code>)</dd>
              </div>
              <div class="spec-row">
                <dt>Focus</dt>
                <dd>Vue 3 · TypeScript · Tauri · Java · Rust</dd>
              </div>
              <div class="spec-row">
                <dt>Projects</dt>
                <dd>DevCrate, suda.nvim, video-downloader</dd>
              </div>
              <div class="spec-row">
                <dt>Since</dt>
                <dd>2019 — 2026 · 蜀ICP备20023129号</dd>
              </div>
            </dl>
          </div>

          <pre v-else-if="activeTab === 'whoami'" class="code-pane" role="tabpanel"><code><span class="c-muted">-- ~/.config/nvim/lua/studio.lua</span>
<span class="c-accent">local</span> studio = {
  name = <span class="c-emerald">"龙吟工作室 / LongYinStudio"</span>,
  developer = <span class="c-emerald">"敬培全"</span>,
  role = <span class="c-emerald">"Full-Stack Developer"</span>,
  editor = <span class="c-emerald">"Neovim"</span>,
  stack = { <span class="c-emerald">"Vue3"</span>, <span class="c-emerald">"Tauri"</span>, <span class="c-emerald">"Java"</span>, <span class="c-emerald">"Rust"</span> },
  keep_learning = <span class="c-amber">true</span>,
}

<span class="c-accent">return</span> studio</code></pre>

          <div v-else class="links-pane" role="tabpanel">
            <pre class="code-pane"><code>{
  <span class="c-accent">"github"</span>: <span class="c-emerald">"github.com/LongYinStudio"</span>,
  <span class="c-accent">"blog"</span>:   <span class="c-emerald">"blog.longyinstudio.cn"</span>,
  <span class="c-accent">"qq"</span>:     <span class="c-amber">"1606776851"</span>,
  <span class="c-accent">"wechat"</span>: <span class="c-emerald">"JAVA1606776851"</span>
}</code></pre>
            <button type="button" class="term-contact-btn" @click="emit('openContact')">
              打开完整联系方式名片 →
            </button>
          </div>
        </div>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  overflow: clip;
  padding-block: clamp(3rem, 7vw, 5.5rem) clamp(2.5rem, 6vw, 4.5rem);
}

.hero-ambient {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
}

.hero-bg-img {
  position: absolute;
  inset: 0;
  inline-size: 100%;
  block-size: 100%;
  object-fit: cover;
  opacity: 0.14;
  filter: saturate(1.15) blur(2px);
  mask-image: radial-gradient(ellipse 85% 75% at 50% 30%, #000 15%, transparent 80%);
  -webkit-mask-image: radial-gradient(ellipse 85% 75% at 50% 30%, #000 15%, transparent 80%);
}

:root:has(> head > meta[name='color-scheme'][content='light']) .hero-bg-img {
  opacity: 0.18;
}

.hero-grid-overlay {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(to right, var(--border-subtle) 1px, transparent 1px),
    linear-gradient(to bottom, var(--border-subtle) 1px, transparent 1px);
  background-size: 48px 48px;
  opacity: 0.45;
  mask-image: linear-gradient(to bottom, #000 10%, transparent 85%);
  -webkit-mask-image: linear-gradient(to bottom, #000 10%, transparent 85%);
}

.hero-layout {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.25rem;
  align-items: center;
}

@media (min-width: 960px) {
  .hero-layout {
    grid-template-columns: 1.12fr 0.88fr;
    gap: 2.75rem;
  }
}

.status-badge {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem;
  padding: 0.35rem 0.85rem;
  border-radius: 999px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  font-size: 0.78rem;
  color: var(--text-secondary);
  box-shadow: var(--shadow-card);
}

.status-badge code {
  font-family: var(--font-mono);
  color: var(--accent);
  font-weight: 600;
}

.status-dot {
  inline-size: 7px;
  block-size: 7px;
  border-radius: 50%;
  background: var(--emerald);
  box-shadow: 0 0 0 3px color-mix(in oklab, var(--emerald) 25%, transparent);
}

.status-divider {
  color: var(--text-muted);
}

.hero-title {
  margin-block: 1.25rem 0.85rem;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  font-size: clamp(2rem, 4.4vw, 3.25rem);
  line-height: 1.14;
  letter-spacing: -0.03em;
  font-weight: 800;
}

.title-accent {
  font-size: clamp(1.25rem, 2.4vw, 1.85rem);
  font-weight: 600;
  color: var(--accent);
}

@supports (background-clip: text) or (-webkit-background-clip: text) {
  .title-accent {
    background: linear-gradient(120deg, var(--text-primary) 15%, var(--accent) 85%);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }
}

@media (forced-colors: active) {
  .title-accent {
    background: none;
    color: CanvasText;
  }
}

.hero-motto {
  margin: 0 0 0.75rem;
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--amber);
}

.hero-summary {
  margin: 0 0 1.75rem;
  max-inline-size: 56ch;
  font-size: 1.02rem;
  color: var(--text-secondary);
}

.hero-ctas {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.7rem 1.25rem;
  border-radius: var(--radius-sm);
  font-size: 0.9rem;
  font-weight: 600;
  border: 1px solid transparent;
  transition:
    transform 0.16s ease,
    background-color 0.16s ease,
    border-color 0.16s ease,
    color 0.16s ease;
}

.btn:hover {
  transform: translateY(-1px);
}

.btn-primary {
  background: var(--accent);
  color: var(--accent-contrast);
}

.btn-primary:hover {
  filter: brightness(1.06);
}

.btn-secondary {
  background: var(--bg-elevated);
  border-color: var(--border-strong);
  color: var(--text-primary);
}

.btn-secondary:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.btn-ghost {
  background: transparent;
  border-color: var(--border-subtle);
  color: var(--text-secondary);
}

.btn-ghost:hover {
  color: var(--text-primary);
  border-color: var(--border-strong);
  background: var(--bg-surface);
}

/* Terminal Card */
.terminal-card {
  border-radius: var(--radius-md);
  border: 1px solid var(--border-strong);
  background: var(--bg-surface);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  box-shadow: var(--shadow-card);
  overflow: hidden;
  min-inline-size: 0;
}

.terminal-chrome {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.65rem 1rem;
  border-block-end: 1px solid var(--border-subtle);
  background: var(--bg-code);
}

.traffic-lights {
  display: flex;
  gap: 0.4rem;
}

.dot {
  inline-size: 10px;
  block-size: 10px;
  border-radius: 50%;
}

.dot.red {
  background: #ff5f56;
}
.dot.yellow {
  background: #ffbd2e;
}
.dot.green {
  background: #27c93f;
}

.terminal-tabs {
  display: flex;
  gap: 0.3rem;
}

.term-tab {
  border: 1px solid transparent;
  background: transparent;
  padding: 0.22rem 0.6rem;
  border-radius: 6px;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--text-muted);
  transition: color 0.15s ease, background-color 0.15s ease, border-color 0.15s ease;
}

.term-tab:hover {
  color: var(--text-primary);
}

.term-tab.active {
  background: var(--bg-elevated);
  border-color: var(--border-subtle);
  color: var(--accent);
}

.terminal-body {
  padding: 1.2rem 1.25rem;
  font-family: var(--font-mono);
  font-size: 0.82rem;
}

.fetch-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-block-end: 1rem;
}

.fetch-avatar {
  inline-size: 58px;
  block-size: 58px;
  border-radius: var(--radius-sm);
  object-fit: cover;
  border: 1px solid var(--border-strong);
  flex-shrink: 0;
}

.fetch-user {
  font-weight: 700;
  font-size: 0.9rem;
}

.fetch-sep {
  color: var(--text-muted);
  line-height: 1.1;
  user-select: none;
}

.fetch-tagline {
  font-family: var(--font-sans);
  font-size: 0.78rem;
  color: var(--text-secondary);
}

.fetch-specs {
  margin: 0;
  display: grid;
  gap: 0.45rem;
}

.spec-row {
  display: grid;
  grid-template-columns: 78px 1fr;
  gap: 0.75rem;
  align-items: baseline;
}

.spec-row dt {
  color: var(--accent);
  font-weight: 600;
}

.spec-row dd {
  margin: 0;
  color: var(--text-secondary);
  min-inline-size: 0;
  overflow-wrap: anywhere;
}

.code-pane {
  margin: 0;
  overflow-x: auto;
  line-height: 1.65;
  color: var(--text-primary);
}

.term-contact-btn {
  margin-block-start: 0.9rem;
  inline-size: 100%;
  padding: 0.5rem 0.85rem;
  border-radius: var(--radius-sm);
  border: 1px dashed var(--border-strong);
  background: var(--accent-soft);
  color: var(--accent);
  font-family: var(--font-sans);
  font-size: 0.82rem;
  font-weight: 600;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.term-contact-btn:hover {
  background: var(--accent);
  color: var(--accent-contrast);
}

.c-accent {
  color: var(--accent);
}
.c-emerald {
  color: var(--emerald);
}
.c-amber {
  color: var(--amber);
}
.c-muted {
  color: var(--text-muted);
}
</style>
