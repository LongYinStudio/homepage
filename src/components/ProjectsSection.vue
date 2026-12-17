<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowUpRight, FolderGit2, Globe } from 'lucide-vue-next'
import { PROJECTS, STUDIO_PROFILE, type ProjectItem } from '@/data/studio'

type FilterKey = 'all' | ProjectItem['category']

const filters: { key: FilterKey; label: string }[] = [
  { key: 'all', label: '全部项目' },
  { key: 'desktop', label: '桌面与工具' },
  { key: 'neovim', label: 'Neovim / 终端' },
  { key: 'web', label: 'Web 与全栈' }
]

const activeFilter = ref<FilterKey>('all')

const filteredProjects = computed(() =>
  activeFilter.value === 'all'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === activeFilter.value)
)
</script>

<template>
  <section id="projects" class="section">
    <div class="container">
      <div class="section-header">
        <div>
          <span class="section-eyebrow">OPEN SOURCE</span>
          <h2 class="section-title">开源作品与实验室</h2>
          <p class="section-desc">
            精选自 GitHub 仓库的实用工具、跨平台桌面应用与 Neovim 生态插件。
          </p>
        </div>

        <a
          :href="`${STUDIO_PROFILE.githubUrl}?tab=repositories`"
          target="_blank"
          rel="noopener noreferrer"
          class="more-link"
        >
          <FolderGit2 :size="16" aria-hidden="true" />
          <span>查看全部 30+ 仓库</span>
          <ArrowUpRight :size="15" aria-hidden="true" />
        </a>
      </div>

      <div class="filter-bar" role="group" aria-label="项目分类筛选">
        <button
          v-for="item in filters"
          :key="item.key"
          type="button"
          class="filter-btn"
          :class="{ active: activeFilter === item.key }"
          :aria-pressed="activeFilter === item.key"
          @click="activeFilter = item.key"
        >
          {{ item.label }}
        </button>
      </div>

      <div class="project-grid">
        <article
          v-for="project in filteredProjects"
          :key="project.id"
          class="project-card"
          :class="{ featured: project.featured }"
        >
          <div class="card-top">
            <div class="card-meta">
              <span class="lang-badge">
                <span
                  class="lang-dot"
                  :style="{ backgroundColor: project.langColor }"
                  aria-hidden="true"
                />
                {{ project.language }}
              </span>
              <span v-if="project.featured" class="featured-pill">精选</span>
            </div>

            <div class="card-links">
              <a
                v-if="project.homepageUrl"
                :href="project.homepageUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="icon-link"
                :aria-label="`${project.name} 在线地址`"
                title="在线访问"
              >
                <Globe :size="15" aria-hidden="true" />
              </a>
              <a
                :href="project.repoUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="icon-link"
                :aria-label="`${project.name} GitHub 仓库`"
                title="GitHub 仓库"
              >
                <ArrowUpRight :size="16" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div class="card-body">
            <h3 class="card-title">
              <a
                :href="project.repoUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="card-title-link"
              >
                {{ project.name }}
              </a>
            </h3>
            <p class="card-tagline">{{ project.tagline }}</p>
            <p class="card-desc">{{ project.description }}</p>
          </div>

          <ul class="tag-list" aria-label="技术标签">
            <li v-for="tag in project.tags" :key="tag" class="tag-item">
              {{ tag }}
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
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 1rem;
  margin-block-end: 1.5rem;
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

.more-link {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.5rem 0.9rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  color: var(--text-secondary);
  font-size: 0.85rem;
  font-weight: 500;
  transition: color 0.15s ease, border-color 0.15s ease;
}

.more-link:hover {
  color: var(--accent);
  border-color: var(--accent);
}

.filter-bar {
  display: flex;
  flex-wrap: wrap;
  flex-wrap: balance;
  gap: 0.5rem;
  margin-block-end: 1.75rem;
}

.filter-btn {
  padding: 0.44rem 0.95rem;
  border-radius: 999px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  color: var(--text-secondary);
  font-size: 0.84rem;
  font-weight: 500;
  transition:
    color 0.15s ease,
    border-color 0.15s ease,
    background-color 0.15s ease;
}

.filter-btn:hover {
  color: var(--text-primary);
  border-color: var(--border-strong);
}

.filter-btn.active {
  background: var(--accent);
  color: var(--accent-contrast);
  border-color: var(--accent);
}

.project-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr));
  gap: 1.15rem;
}

.project-card {
  grid-row: span 3;
  display: grid;
  grid-template-rows: auto 1fr auto;
  grid-template-rows: subgrid;
  gap: 0.85rem;
  padding: 1.25rem 1.3rem;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  box-shadow: var(--shadow-card);
  transition:
    transform 0.2s cubic-bezier(0.16, 1, 0.3, 1),
    border-color 0.2s ease;
}

.project-card:hover {
  transform: translateY(-2px);
  border-color: color-mix(in oklab, var(--accent) 50%, var(--border-strong));
}

.project-card.featured {
  border-color: color-mix(in oklab, var(--accent) 26%, var(--border-subtle));
}

.card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.card-meta {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.lang-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-family: var(--font-mono);
  font-size: 0.76rem;
  color: var(--text-secondary);
}

.lang-dot {
  inline-size: 9px;
  block-size: 9px;
  border-radius: 50%;
}

.featured-pill {
  padding: 0.12rem 0.5rem;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 0.7rem;
  font-weight: 600;
}

.card-links {
  display: flex;
  align-items: center;
  gap: 0.35rem;
}

.icon-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  inline-size: 28px;
  block-size: 28px;
  border-radius: 6px;
  color: var(--text-muted);
  transition: color 0.15s ease, background-color 0.15s ease;
}

.icon-link:hover {
  color: var(--accent);
  background: var(--accent-soft);
}

.card-body {
  min-inline-size: 0;
}

.card-title {
  margin: 0 0 0.25rem;
  font-family: var(--font-mono);
  font-size: 1.02rem;
  font-weight: 700;
  overflow-wrap: anywhere;
}

.card-title-link:hover {
  color: var(--accent);
}

.card-tagline {
  margin: 0 0 0.5rem;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-primary);
}

.card-desc {
  margin: 0;
  font-size: 0.86rem;
  color: var(--text-secondary);
  line-height: 1.55;
}

.tag-list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.tag-item {
  padding: 0.16rem 0.55rem;
  border-radius: 6px;
  background: var(--bg-code);
  border: 1px solid var(--border-subtle);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--text-secondary);
}
</style>
