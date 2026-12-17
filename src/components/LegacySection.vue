<script setup lang="ts">
import { ArrowUpRight, History, MessageSquareHeart } from 'lucide-vue-next'
import { LEGACY_PORTALS } from '@/data/studio'

const emit = defineEmits<{
  openContact: []
}>()
</script>

<template>
  <section id="legacy" class="section">
    <div class="container">
      <div class="section-header">
        <span class="section-eyebrow">ECOSYSTEM &amp; LINKS</span>
        <h2 class="section-title">站点生态与常用入口</h2>
        <p class="section-desc">
          记录技术沉淀、视频分享与日常交流的常用阵地。
        </p>
      </div>

      <div class="portal-grid">
        <a
          v-for="portal in LEGACY_PORTALS"
          :key="portal.id"
          :href="portal.href"
          target="_blank"
          rel="noopener noreferrer"
          class="portal-card"
        >
          <div class="portal-top">
            <span class="portal-badge">{{ portal.badge }}</span>
            <ArrowUpRight :size="16" class="portal-arrow" aria-hidden="true" />
          </div>
          <h3 class="portal-title">{{ portal.title }}</h3>
          <p class="portal-desc">{{ portal.description }}</p>
        </a>

        <button type="button" class="portal-card portal-button" @click="emit('openContact')">
          <div class="portal-top">
            <span class="portal-badge">Direct Contact</span>
            <MessageSquareHeart :size="16" class="portal-arrow" aria-hidden="true" />
          </div>
          <h3 class="portal-title">QQ / 微信联系名片</h3>
          <p class="portal-desc">
            保留旧版「QQ 联系」入口，支持一键复制 QQ（1606776851）与微信号交流合作。
          </p>
        </button>

        <div class="portal-card portal-note-card">
          <div class="portal-top">
            <span class="portal-badge">2019 → 2026</span>
            <History :size="16" class="portal-arrow" aria-hidden="true" />
          </div>
          <h3 class="portal-title">关于此次重构</h3>
          <p class="portal-desc">
            告别早期 jQuery + HTML5 UP Dimension 静态页面，采用 Vue 3 + TypeScript + pnpm 全新重写，全面适配深浅色模式与现代交互体验。
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section {
  padding-block: clamp(2.5rem, 6vw, 4.5rem);
}

.section-header {
  margin-block-end: 1.75rem;
}

.section-eyebrow {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  color: var(--accent);
  margin-block-end: 0.35rem;
}

.section-title {
  margin: 0;
  font-size: clamp(1.5rem, 3vw, 2.05rem);
  font-weight: 750;
  letter-spacing: -0.02em;
}

.section-desc {
  margin: 0.35rem 0 0;
  color: var(--text-secondary);
  font-size: 0.95rem;
}

.portal-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.15rem;
}

@media (min-width: 720px) {
  .portal-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.portal-card {
  display: flex;
  flex-direction: column;
  text-align: start;
  padding: 1.25rem 1.3rem;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  box-shadow: var(--shadow-card);
  transition:
    transform 0.2s cubic-bezier(0.16, 1, 0.3, 1),
    border-color 0.2s ease;
}

a.portal-card:hover,
button.portal-card:hover {
  transform: translateY(-2px);
  border-color: color-mix(in oklab, var(--accent) 50%, var(--border-strong));
}

.portal-button {
  inline-size: 100%;
}

.portal-note-card {
  background: linear-gradient(
    145deg,
    var(--bg-surface),
    color-mix(in oklab, var(--accent-soft) 55%, var(--bg-surface))
  );
}

.portal-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-block-end: 0.75rem;
}

.portal-badge {
  padding: 0.18rem 0.58rem;
  border-radius: 6px;
  background: var(--bg-code);
  border: 1px solid var(--border-subtle);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--accent);
}

.portal-arrow {
  color: var(--text-muted);
}

.portal-title {
  margin: 0 0 0.4rem;
  font-size: 1.02rem;
  font-weight: 700;
}

.portal-desc {
  margin: 0;
  font-size: 0.87rem;
  color: var(--text-secondary);
  line-height: 1.55;
}
</style>
