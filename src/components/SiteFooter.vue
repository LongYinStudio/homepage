<script setup lang="ts">
import { STUDIO_PROFILE } from '@/data/studio'
</script>

<template>
  <footer class="site-footer">
    <div class="container footer-inner">
      <div class="footer-brand">
        <span>{{ STUDIO_PROFILE.copyright }}</span>
      </div>

      <div class="footer-filing">
        <a
          :href="STUDIO_PROFILE.icpUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="filing-link"
        >
          ICP证：{{ STUDIO_PROFILE.icpNumber }}
        </a>

        <a
          :href="STUDIO_PROFILE.policeUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="filing-link"
        >
          <img
            :src="STUDIO_PROFILE.beianIcon"
            alt="公安备案图标"
            class="beian-icon"
            width="16"
            height="16"
          />
          <span>{{ STUDIO_PROFILE.policeNumber }}</span>
        </a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  margin-block-start: 2rem;
  border-block-start: 1px solid var(--border-subtle);
  padding-block: 2rem 2.5rem;
  color: var(--text-muted);
  font-size: 0.84rem;
}

.footer-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  text-align: center;
}

.footer-brand {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
}

.footer-filing {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0.65rem 1.25rem;
}

.filing-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  color: var(--text-muted);
  transition: color 0.15s ease;
}

.filing-link:hover {
  color: var(--text-primary);
}

.beian-icon {
  inline-size: 16px;
  block-size: 16px;
  object-fit: contain;
}
</style>
