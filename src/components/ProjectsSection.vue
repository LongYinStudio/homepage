<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowUpRight } from 'lucide-vue-next'
import { PROJECTS, STUDIO_PROFILE, type ProjectItem } from '@/data/studio'

type FilterKey = 'all' | ProjectItem['category']

const filters: { key: FilterKey; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'desktop', label: '桌面工具' },
  { key: 'neovim', label: 'Neovim / 终端' },
  { key: 'web', label: 'Web' }
]

const activeFilter = ref<FilterKey>('all')

const featuredProjects = computed(() => PROJECTS.filter((p) => p.featured))
const otherProjects = computed(() => PROJECTS.filter((p) => !p.featured))
const filteredProjects = computed(() =>
  activeFilter.value === 'all'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === activeFilter.value)
)
</script>

<template>
  <section id="projects" class="section">
    <div class="container">
      <div class="section-head">
        <h2 class="section-title">开源项目</h2>
        <a
          :href="`${STUDIO_PROFILE.githubUrl}?tab=repositories`"
          target="_blank"
          rel="noopener noreferrer"
          class="more-link"
        >
          <span>GitHub 全部仓库</span>
          <ArrowUpRight :size="14" aria-hidden="true" />
        </a>
      </div>

      <div class="filter-tabs" role="group" aria-label="项目分类">
        <button
          v-for="item in filters"
          :key="item.key"
          type="button"
          class="filter-tab"
          :class="{ active: activeFilter === item.key }"
          :aria-pressed="activeFilter === item.key"
          @click="activeFilter = item.key"
        >
          {{ item.label }}
        </button>
      </div>

      <template v-if="activeFilter === 'all'">
        <div class="featured-grid">
          <article v-for="project in featuredProjects" :key="project.id" class="featured-item">
            <div class="featured-top">
              <h3 class="project-name">
                <a
                  :href="project.repoUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="project-link"
                >
                  <span>{{ project.name }}</span>
                  <ArrowUpRight :size="14" class="arrow" aria-hidden="true" />
                </a>
              </h3>
              <span class="project-lang">{{ project.language }}</span>
            </div>
            <p class="project-summary">{{ project.summary }}</p>
            <p class="project-stack">{{ project.stack }}</p>
          </article>
        </div>

        <h3 class="sub-heading">更多仓库</h3>
        <ul class="project-list">
          <li v-for="project in otherProjects" :key="project.id" class="project-row">
            <div class="row-main">
              <div class="row-title-line">
                <a
                  :href="project.repoUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="row-name"
                >
                  {{ project.name }}
                </a>
                <a
                  v-if="project.homepageUrl"
                  :href="project.homepageUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="row-site"
                >
                  访问站点 ↗
                </a>
              </div>
              <p class="row-summary">{{ project.summary }}</p>
            </div>
            <div class="row-meta">
              <span class="row-stack">{{ project.stack }}</span>
              <a
                :href="project.repoUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="row-arrow"
                :aria-label="`查看 ${project.name} 仓库`"
              >
                <ArrowUpRight :size="15" aria-hidden="true" />
              </a>
            </div>
          </li>
        </ul>
      </template>

      <ul v-else class="project-list">
        <li v-for="project in filteredProjects" :key="project.id" class="project-row">
          <div class="row-main">
            <div class="row-title-line">
              <a
                :href="project.repoUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="row-name"
              >
                {{ project.name }}
              </a>
              <a
                v-if="project.homepageUrl"
                :href="project.homepageUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="row-site"
              >
                访问站点 ↗
              </a>
            </div>
            <p class="row-summary">{{ project.summary }}</p>
          </div>
          <div class="row-meta">
            <span class="row-stack">{{ project.stack }}</span>
            <a
              :href="project.repoUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="row-arrow"
              :aria-label="`查看 ${project.name} 仓库`"
            >
              <ArrowUpRight :size="15" aria-hidden="true" />
            </a>
          </div>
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

.section-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  margin-block-end: 1rem;
}

.section-title {
  margin: 0;
  font-size: 1.15rem;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.more-link {
  display: inline-flex;
  align-items: center;
  gap: 0.2rem;
  font-size: 0.85rem;
  color: var(--text-muted);
  transition: color 0.15s ease;
}

.more-link:hover {
  color: var(--accent);
}

.filter-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 1.25rem;
  border-block-end: 1px solid var(--border-subtle);
  margin-block-end: 1.5rem;
}

.filter-tab {
  position: relative;
  padding: 0.45rem 0;
  border: 0;
  border-block-end: 2px solid transparent;
  margin-block-end: -1px;
  background: transparent;
  font-size: 0.88rem;
  color: var(--text-muted);
  transition:
    color 0.15s ease,
    border-color 0.15s ease;
}

.filter-tab:hover {
  color: var(--text-primary);
}

.filter-tab.active {
  color: var(--text-primary);
  font-weight: 600;
  border-block-end-color: var(--accent);
}

.featured-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.9rem;
  margin-block-end: 2rem;
}

@media (min-width: 640px) {
  .featured-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.featured-item {
  display: flex;
  flex-direction: column;
  padding: 1.1rem 1.15rem;
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  background: var(--bg-canvas);
  transition:
    border-color 0.15s ease,
    background-color 0.15s ease;
}

.featured-item:hover {
  border-color: var(--border-strong);
  background: var(--bg-subtle);
}

.featured-top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.75rem;
  margin-block-end: 0.45rem;
}

.project-name {
  margin: 0;
  font-family: var(--font-mono);
  font-size: 0.95rem;
  font-weight: 600;
  min-inline-size: 0;
  overflow-wrap: anywhere;
}

.project-link {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  transition: color 0.15s ease;
}

.project-link:hover {
  color: var(--accent);
}

.project-link .arrow {
  color: var(--text-muted);
  flex-shrink: 0;
}

.project-link:hover .arrow {
  color: var(--accent);
}

.project-lang {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  color: var(--text-muted);
  flex-shrink: 0;
}

.project-summary {
  margin: 0 0 0.75rem;
  font-size: 0.88rem;
  line-height: 1.65;
  color: var(--text-secondary);
  flex: 1;
}

.project-stack {
  margin: 0;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--text-muted);
}

.sub-heading {
  margin: 0 0 0.5rem;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-muted);
}

.project-list {
  margin: 0;
  padding: 0;
  list-style: none;
  border-block-start: 1px solid var(--border-subtle);
}

.project-row {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding-block: 0.9rem;
  border-block-end: 1px solid var(--border-subtle);
}

@media (min-width: 640px) {
  .project-row {
    flex-direction: row;
    align-items: baseline;
    justify-content: space-between;
    gap: 1.25rem;
  }
}

.row-main {
  min-inline-size: 0;
}

.row-title-line {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.6rem;
}

.row-name {
  font-family: var(--font-mono);
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--text-primary);
  overflow-wrap: anywhere;
  transition: color 0.15s ease;
}

.row-name:hover {
  color: var(--accent);
}

.row-site {
  font-size: 0.78rem;
  color: var(--accent);
}

.row-site:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.row-summary {
  margin: 0.2rem 0 0;
  font-size: 0.87rem;
  line-height: 1.6;
  color: var(--text-secondary);
}

.row-meta {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  flex-shrink: 0;
}

.row-stack {
  font-family: var(--font-mono);
  font-size: 0.76rem;
  color: var(--text-muted);
}

.row-arrow {
  display: inline-flex;
  align-items: center;
  color: var(--text-muted);
  transition: color 0.15s ease;
}

.row-arrow:hover {
  color: var(--accent);
}
</style>
