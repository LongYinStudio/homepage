<script setup lang="ts">
import { Code2, Cpu, Database, Layers } from 'lucide-vue-next'
import { STACK_GROUPS } from '@/data/studio'

const iconMap = {
  languages: Code2,
  frontend: Layers,
  backend: Database,
  devops: Cpu
} as const
</script>

<template>
  <section id="stack" class="section">
    <div class="container">
      <div class="section-header">
        <span class="section-eyebrow">TECH STACK</span>
        <h2 class="section-title">技术栈与常用工具</h2>
        <p class="section-desc">
          从前端交互、跨平台桌面端到后端服务与 Linux 桌面工作流的全栈实践。
        </p>
      </div>

      <div class="bento-grid">
        <article v-for="group in STACK_GROUPS" :key="group.id" class="bento-card">
          <header class="bento-head">
            <span class="bento-icon" aria-hidden="true">
              <component :is="iconMap[group.id as keyof typeof iconMap] ?? Code2" :size="18" />
            </span>
            <div>
              <h3 class="bento-title">{{ group.title }}</h3>
              <span class="bento-sub">{{ group.subtitle }}</span>
            </div>
          </header>

          <ul class="stack-pills">
            <li v-for="item in group.items" :key="item" class="stack-pill">
              {{ item }}
            </li>
          </ul>
        </article>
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

.bento-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
  gap: 1.15rem;
}

.bento-card {
  padding: 1.3rem;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  box-shadow: var(--shadow-card);
  transition: border-color 0.2s ease;
}

.bento-card:hover {
  border-color: var(--border-strong);
}

.bento-head {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-block-end: 1rem;
}

.bento-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  inline-size: 38px;
  block-size: 38px;
  border-radius: 10px;
  background: var(--accent-soft);
  color: var(--accent);
  flex-shrink: 0;
}

.bento-title {
  margin: 0;
  font-size: 1rem;
  font-weight: 700;
}

.bento-sub {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  color: var(--text-muted);
}

.stack-pills {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  flex-wrap: balance;
  gap: 0.45rem;
}

.stack-pill {
  padding: 0.28rem 0.65rem;
  border-radius: 8px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-code);
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--text-primary);
}
</style>
