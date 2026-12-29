<script setup lang="ts">
import { ref } from 'vue'
import { Check, Copy, ExternalLink, X } from 'lucide-vue-next'
import { STUDIO_PROFILE } from '@/data/studio'

const dialogRef = ref<HTMLDialogElement | null>(null)
const copiedField = ref<'qq' | 'wechat' | null>(null)
let pressedOutside = false

function isOutsideDialog(e: PointerEvent, dialog: HTMLDialogElement) {
  const rect = dialog.getBoundingClientRect()
  return (
    e.clientX < rect.left ||
    e.clientX > rect.right ||
    e.clientY < rect.top ||
    e.clientY > rect.bottom
  )
}

function onPointerDown(e: PointerEvent) {
  const dialog = dialogRef.value
  if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return
  pressedOutside = isOutsideDialog(e, dialog)
}

function onPointerUp(e: PointerEvent) {
  const dialog = dialogRef.value
  if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return
  if (pressedOutside && isOutsideDialog(e, dialog)) {
    dialog.close()
  }
  pressedOutside = false
}

function onDialogClose() {
  if (dialogRef.value) {
    dialogRef.value.returnValue = ''
  }
}

async function copyText(field: 'qq' | 'wechat', value: string) {
  try {
    await navigator.clipboard.writeText(value)
    copiedField.value = field
    window.setTimeout(() => {
      if (copiedField.value === field) copiedField.value = null
    }, 1800)
  } catch {
    // Clipboard unavailable
  }
}

function open() {
  dialogRef.value?.showModal()
}

function close() {
  dialogRef.value?.close()
}

defineExpose({ open, close })
</script>

<template>
  <dialog
    ref="dialogRef"
    closedby="any"
    aria-labelledby="contact-dialog-title"
    @close="onDialogClose"
    @pointerdown="onPointerDown"
    @pointerup="onPointerUp"
  >
    <div class="dialog-shell">
      <header class="dialog-header">
        <div>
          <h2 id="contact-dialog-title" class="dialog-title">联系方式</h2>
          <p class="dialog-sub">{{ STUDIO_PROFILE.developer }} · {{ STUDIO_PROFILE.brandEn }}</p>
        </div>

        <button
          type="button"
          class="dialog-close"
          autofocus
          aria-label="关闭联系弹窗"
          @click="close"
        >
          <X :size="16" aria-hidden="true" />
        </button>
      </header>

      <div class="dialog-body">
        <div class="contact-row">
          <div>
            <span class="contact-label">QQ</span>
            <code class="contact-value">{{ STUDIO_PROFILE.qq }}</code>
          </div>
          <div class="contact-actions">
            <button
              type="button"
              class="mini-btn"
              @click="copyText('qq', STUDIO_PROFILE.qq)"
            >
              <Check v-if="copiedField === 'qq'" :size="13" aria-hidden="true" />
              <Copy v-else :size="13" aria-hidden="true" />
              <span>{{ copiedField === 'qq' ? '已复制' : '复制' }}</span>
            </button>
            <a
              :href="STUDIO_PROFILE.qqLink"
              target="_blank"
              rel="noopener noreferrer"
              class="mini-btn mini-btn-accent"
            >
              <span>发起会话</span>
              <ExternalLink :size="12" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div class="contact-row">
          <div>
            <span class="contact-label">微信</span>
            <code class="contact-value">{{ STUDIO_PROFILE.wechat }}</code>
          </div>
          <div class="contact-actions">
            <button
              type="button"
              class="mini-btn"
              @click="copyText('wechat', STUDIO_PROFILE.wechat)"
            >
              <Check v-if="copiedField === 'wechat'" :size="13" aria-hidden="true" />
              <Copy v-else :size="13" aria-hidden="true" />
              <span>{{ copiedField === 'wechat' ? '已复制' : '复制' }}</span>
            </button>
          </div>
        </div>

        <div class="social-links">
          <a
            :href="STUDIO_PROFILE.githubUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="social-link"
          >
            <span>GitHub (@LongYinStudio)</span>
            <ExternalLink :size="13" aria-hidden="true" />
          </a>
          <a
            :href="STUDIO_PROFILE.blogUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="social-link"
          >
            <span>博客 (blog.longyinstudio.cn)</span>
            <ExternalLink :size="13" aria-hidden="true" />
          </a>
          <a
            :href="STUDIO_PROFILE.bilibiliUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="social-link"
          >
            <span>Bilibili</span>
            <ExternalLink :size="13" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  </dialog>
</template>

<style scoped>
.dialog-shell {
  padding: 1.35rem;
}

.dialog-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  margin-block-end: 1.15rem;
}

.dialog-title {
  margin: 0;
  font-size: 1.05rem;
  font-weight: 600;
}

.dialog-sub {
  margin: 0.15rem 0 0;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--text-muted);
}

.dialog-close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  inline-size: 30px;
  block-size: 30px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-subtle);
  background: transparent;
  color: var(--text-secondary);
}

.dialog-close:hover {
  color: var(--text-primary);
  border-color: var(--border-strong);
  background: var(--bg-subtle);
}

.dialog-body {
  display: grid;
  gap: 0.75rem;
}

.contact-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.8rem 0.9rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-subtle);
  background: var(--bg-subtle);
}

.contact-label {
  display: block;
  font-size: 0.74rem;
  color: var(--text-muted);
}

.contact-value {
  font-family: var(--font-mono);
  font-size: 0.92rem;
  font-weight: 600;
}

.contact-actions {
  display: flex;
  gap: 0.45rem;
}

.mini-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.32rem 0.65rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-strong);
  background: var(--bg-elevated);
  font-size: 0.78rem;
  font-weight: 500;
  transition:
    color 0.15s ease,
    border-color 0.15s ease,
    background-color 0.15s ease;
}

.mini-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.mini-btn-accent {
  background: var(--accent);
  border-color: var(--accent);
  color: var(--accent-contrast);
}

.mini-btn-accent:hover {
  color: var(--accent-contrast);
  opacity: 0.9;
}

.social-links {
  display: grid;
  margin-block-start: 0.25rem;
  border-block-start: 1px solid var(--border-subtle);
}

.social-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-block: 0.65rem;
  border-block-end: 1px solid var(--border-subtle);
  font-size: 0.85rem;
  color: var(--text-secondary);
  transition: color 0.15s ease;
}

.social-link:hover {
  color: var(--accent);
}
</style>
