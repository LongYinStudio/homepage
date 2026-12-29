<script setup lang="ts">
import { STACK_ROWS } from '@/data/studio'
</script>

<template>
  <section id="stack" class="section">
    <div class="container">
      <h2 class="section-title">环境与技术栈</h2>

      <dl class="stack-list">
        <div v-for="row in STACK_ROWS" :key="row.id" class="stack-row">
          <dt class="stack-label">{{ row.label }}</dt>
          <dd class="stack-items">
            <template v-for="(item, idx) in row.items" :key="item">
              <span class="stack-item">{{ item }}</span>
              <span v-if="idx < row.items.length - 1" class="stack-sep" aria-hidden="true">/</span>
            </template>
          </dd>
        </div>
      </dl>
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

.stack-list {
  margin: 0;
  border-block-start: 1px solid var(--border-subtle);
}

.stack-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.25rem 1.5rem;
  padding-block: 0.85rem;
  border-block-end: 1px solid var(--border-subtle);
}

@media (min-width: 600px) {
  .stack-row {
    grid-template-columns: 120px 1fr;
    align-items: baseline;
  }
}

.stack-label {
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--text-muted);
}

.stack-items {
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.25rem 0.5rem;
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--text-primary);
}

.stack-sep {
  color: var(--text-muted);
  opacity: 0.45;
  user-select: none;
}
</style>
