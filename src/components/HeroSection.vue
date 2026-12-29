<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
import { STUDIO_PROFILE } from '@/data/studio'

const emit = defineEmits<{
  openContact: []
}>()
</script>

<template>
  <section id="top" class="intro">
    <div class="container">
      <div class="identity">
        <img
          :src="STUDIO_PROFILE.avatar"
          alt="龙吟工作室头像"
          class="avatar"
          width="64"
          height="64"
        />

        <div class="identity-meta">
          <h1 class="title">{{ STUDIO_PROFILE.brandZh }}</h1>
          <p class="handle">
            <span>{{ STUDIO_PROFILE.developer }}</span>
            <span class="sep" aria-hidden="true">/</span>
            <code>{{ STUDIO_PROFILE.bioCommand }}</code>
          </p>
        </div>
      </div>

      <p class="bio">{{ STUDIO_PROFILE.bio }}</p>

      <blockquote class="motto">
        {{ STUDIO_PROFILE.motto }}
      </blockquote>

      <div class="quick-links">
        <a
          :href="STUDIO_PROFILE.githubUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="text-link"
        >
          <span>GitHub</span>
          <ArrowUpRight :size="14" aria-hidden="true" />
        </a>

        <a
          :href="STUDIO_PROFILE.blogUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="text-link"
        >
          <span>技术博客</span>
          <ArrowUpRight :size="14" aria-hidden="true" />
        </a>

        <a
          :href="STUDIO_PROFILE.bilibiliUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="text-link"
        >
          <span>Bilibili</span>
          <ArrowUpRight :size="14" aria-hidden="true" />
        </a>

        <button type="button" class="text-link link-button" @click="emit('openContact')">
          <span>QQ / 微信</span>
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.intro {
  padding-block: clamp(2.25rem, 5vw, 3.75rem) clamp(2.5rem, 5vw, 3.5rem);
}

.identity {
  display: flex;
  align-items: center;
  gap: 1.1rem;
  margin-block-end: 1.6rem;
}

.avatar {
  inline-size: 64px;
  block-size: 64px;
  border-radius: var(--radius-md);
  object-fit: cover;
  border: 1px solid var(--border-subtle);
  flex-shrink: 0;
}

.identity-meta {
  min-inline-size: 0;
}

.title {
  margin: 0;
  font-size: clamp(1.5rem, 1.2rem + 1.2vw, 2rem);
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: -0.02em;
}

.handle {
  margin: 0.25rem 0 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.88rem;
  color: var(--text-muted);
}

.handle code {
  font-family: var(--font-mono);
  font-size: 0.82rem;
  color: var(--text-secondary);
}

.sep {
  opacity: 0.5;
}

.bio {
  margin: 0 0 1.25rem;
  font-size: 0.98rem;
  line-height: 1.7;
  color: var(--text-primary);
}

.motto {
  margin: 0 0 1.75rem;
  padding-inline-start: 0.85rem;
  border-inline-start: 2px solid var(--accent);
  font-size: 0.92rem;
  color: var(--text-secondary);
}

.quick-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.65rem 1.35rem;
}

.text-link {
  display: inline-flex;
  align-items: center;
  gap: 0.22rem;
  padding-block-end: 0.12rem;
  border-block-end: 1px solid var(--border-strong);
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--text-primary);
  transition:
    color 0.15s ease,
    border-color 0.15s ease;
}

.text-link:hover {
  color: var(--accent);
  border-color: var(--accent);
}

.link-button {
  padding-inline: 0;
  padding-block-start: 0;
  border-inline: 0;
  border-block-start: 0;
  background: transparent;
}
</style>
