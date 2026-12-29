<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
import { SOCIAL_LINKS, STUDIO_PROFILE } from '@/data/studio'

const emit = defineEmits<{
  openContact: []
}>()
</script>

<template>
  <section id="links" class="section">
    <div class="container">
      <h2 class="section-title">外链与联系</h2>

      <ul class="link-list">
        <li v-for="item in SOCIAL_LINKS" :key="item.id" class="link-row">
          <a :href="item.href" target="_blank" rel="noopener noreferrer" class="link-anchor">
            <span class="link-label">{{ item.label }}</span>
            <span class="link-note">{{ item.note }}</span>
            <span class="link-handle">
              <span>{{ item.handle }}</span>
              <ArrowUpRight :size="14" aria-hidden="true" />
            </span>
          </a>
        </li>

        <li class="link-row">
          <button type="button" class="link-anchor link-button" @click="emit('openContact')">
            <span class="link-label">QQ / 微信</span>
            <span class="link-note">交流或合作可以直接发消息</span>
            <span class="link-handle">
              <span>{{ STUDIO_PROFILE.qq }}</span>
              <span class="handle-hint">查看名片</span>
            </span>
          </button>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.section {
  padding-block: 0;
}

.section > .container {
  padding-block: clamp(2rem, 4vw, 3rem);
  border-block-start: 1px solid var(--border-subtle);
}

.section-title {
  margin: 0 0 1.25rem;
  font-size: 1.15rem;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.link-list {
  margin: 0;
  padding: 0;
  list-style: none;
  border-block-start: 1px solid var(--border-subtle);
}

.link-row {
  border-block-end: 1px solid var(--border-subtle);
}

.link-anchor {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.2rem 1rem;
  inline-size: 100%;
  padding-block: 0.85rem;
  text-align: start;
  transition: color 0.15s ease;
}

@media (min-width: 600px) {
  .link-anchor {
    grid-template-columns: 120px 1fr auto;
    align-items: baseline;
  }
}

.link-button {
  padding-inline: 0;
  border: 0;
  background: transparent;
}

.link-label {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--text-primary);
}

.link-note {
  font-size: 0.86rem;
  color: var(--text-secondary);
}

.link-handle {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--text-muted);
}

.handle-hint {
  font-family: var(--font-sans);
  color: var(--accent);
}

.link-anchor:hover .link-label,
.link-anchor:hover .link-handle {
  color: var(--accent);
}
</style>
