<script setup lang="ts">
import { STUDIO_PROFILE } from '@/data/studio'
</script>

<template>
  <footer class="site-footer">
    <div class="container footer-inner">
      <span class="footer-copy">{{ STUDIO_PROFILE.copyright }}</span>

      <div class="footer-filing">
        <a
          :href="STUDIO_PROFILE.icpUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="filing-link"
        >
          {{ STUDIO_PROFILE.icpNumber }}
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
            width="15"
            height="15"
          />
          <span>{{ STUDIO_PROFILE.policeNumber }}</span>
        </a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  margin-block-start: 1.5rem;
  padding-block: 1.75rem 2.5rem;
  color: var(--text-muted);
  font-size: 0.8rem;
}

.footer-inner {
  display: flex;
  flex-direction: column;
  gap: 0.5rem 1.25rem;
  padding-block-start: 1.25rem;
  border-block-start: 1px solid var(--border-subtle);
}

@media (min-width: 640px) {
  .footer-inner {
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
  }
}

.footer-filing {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem 1rem;
}

.filing-link {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  transition: color 0.15s ease;
}

.filing-link:hover {
  color: var(--text-primary);
}

.beian-icon {
  inline-size: 15px;
  block-size: 15px;
  object-fit: contain;
}
</style>
