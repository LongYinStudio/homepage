<script setup lang="ts">
import { ref } from 'vue'
import SiteHeader from '@/components/SiteHeader.vue'
import HeroSection from '@/components/HeroSection.vue'
import ProjectsSection from '@/components/ProjectsSection.vue'
import TechStackSection from '@/components/TechStackSection.vue'
import ContactSection from '@/components/ContactSection.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import ContactDialog from '@/components/ContactDialog.vue'

const contactDialogRef = ref<InstanceType<typeof ContactDialog> | null>(null)

function openContactDialog() {
  contactDialogRef.value?.open()
}
</script>

<template>
  <div class="app-shell">
    <SiteHeader @open-contact="openContactDialog" />
    <main>
      <HeroSection @open-contact="openContactDialog" />
      <ProjectsSection />
      <TechStackSection />
      <ContactSection @open-contact="openContactDialog" />
    </main>
    <SiteFooter />
    <ContactDialog ref="contactDialogRef" />
  </div>
</template>

<style scoped>
.app-shell {
  min-block-size: 100dvb;
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
}
</style>
