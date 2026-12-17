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
        <div class="dialog-brand">
          <img
            :src="STUDIO_PROFILE.avatar"
            alt=""
            class="dialog-avatar"
            width="42"
            height="42"
          />
          <div>
            <h1 id="contact-dialog-title" class="dialog-title">联系龙吟工作室</h1>
            <p class="dialog-sub">{{ STUDIO_PROFILE.motto }}</p>
          </div>
        </div>

        <button
          type="button"
          class="dialog-close"
          autofocus
          aria-label="关闭联系弹窗"
          @click="close"
        >
          <X :size="18" aria-hidden="true" />
        </button>
      </header>

      <div class="dialog-body">
        <div class="contact-row">
          <div>
            <span class="contact-label">QQ</span>
            <strong class="contact-value">{{ STUDIO_PROFILE.qq }}</strong>
          </div>
          <div class="contact-actions">
            <button
              type="button"
              class="mini-btn"
              @click="copyText('qq', STUDIO_PROFILE.qq)"
            >
              <Check v-if="copiedField === 'qq'" :size="14" aria-hidden="true" />
              <Copy v-else :size="14" aria-hidden="true" />
              <span>{{ copiedField === 'qq' ? '已复制' : '复制' }}</span>
            </button>
            <a
              :href="STUDIO_PROFILE.qqLink"
              target="_blank"
              rel="noopener noreferrer"
              class="mini-btn mini-btn-accent"
            >
              <span>发起会话</span>
              <ExternalLink :size="13" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div class="contact-row">
          <div>
            <span class="contact-label">微信 WeChat</span>
            <strong class="contact-value">{{ STUDIO_PROFILE.wechat }}</strong>
          </div>
          <div class="contact-actions">
            <button
              type="button"
              class="mini-btn"
              @click="copyText('wechat', STUDIO_PROFILE.wechat)"
            >
              <Check v-if="copiedField === 'wechat'" :size="14" aria-hidden="true" />
              <Copy v-else :size="14" aria-hidden="true" />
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
            <ExternalLink :size="14" aria-hidden="true" />
          </a>
          <a
            :href="STUDIO_PROFILE.blogUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="social-link"
          >
            <span>个人博客 (blog.longyinstudio.cn)</span>
            <ExternalLink :size="14" aria-hidden="true" />
          </a>
          <a
            :href="STUDIO_PROFILE.bilibiliUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="social-link"
          >
            <span>Bilibili 主页</span>
            <ExternalLink :size="14" aria-hidden="true" />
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
  margin-block-end: 1.25rem;
}

.dialog-brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.dialog-avatar {
  inline-size: 42px;
  block-size: 42px;
  border-radius: 50%;
  object-fit: cover;
  border: 1px solid var(--border-strong);
}

.dialog-title {
  margin: 0;
  font-size: 1.12rem;
  font-weight: 700;
}

.dialog-sub {
  margin: 0.15rem 0 0;
  font-size: 0.8rem;
  color: var(--text-muted);
}

.dialog-close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  inline-size: 32px;
  block-size: 32px;
  border-radius: 8px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  color: var(--text-secondary);
}

.dialog-close:hover {
  color: var(--text-primary);
  border-color: var(--border-strong);
}

.dialog-body {
  display: grid;
  gap: 0.8rem;
}

.contact-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.85rem 1rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-subtle);
  background: var(--bg-code);
}

.contact-label {
  display: block;
  font-size: 0.74rem;
  color: var(--text-muted);
}

.contact-value {
  font-family: var(--font-mono);
  font-size: 0.94rem;
}

.contact-actions {
  display: flex;
  gap: 0.45rem;
}

.mini-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.35rem 0.68rem;
  border-radius: 6px;
  border: 1px solid var(--border-strong);
  background: var(--bg-elevated);
  font-size: 0.78rem;
  font-weight: 500;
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
  filter: brightness(1.06);
}

.social-links {
  display: grid;
  gap: 0.5rem;
  margin-block-start: 0.35rem;
}

.social-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.68rem 0.95rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-subtle);
  font-size: 0.86rem;
  font-weight: 500;
  color: var(--text-secondary);
  transition: border-color 0.15s ease, color 0.15s ease, background-color 0.15s ease;
}

.social-link:hover {
  border-color: var(--accent);
  color: var(--accent);
  background: var(--accent-soft);
}
</style>
