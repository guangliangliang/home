<script setup lang="ts">
import { onBeforeUnmount, ref } from "vue";
import type { CreativeItem, CreativePlatform } from "@/config/profile";

defineProps<{ platforms: CreativePlatform[] }>();

const activeItem = ref<CreativeItem | null>(null);
const qrDialog = ref<HTMLDialogElement | null>(null);
let previousBodyOverflow: string | undefined;

const openQrcode = (item: CreativeItem) => {
  if (!qrDialog.value || qrDialog.value.open) return;
  activeItem.value = item;
  qrDialog.value.showModal();
  previousBodyOverflow = document.body.style.overflow;
  document.body.style.overflow = "hidden";
};

const restoreScroll = () => {
  if (previousBodyOverflow === undefined) return;
  document.body.style.overflow = previousBodyOverflow;
  previousBodyOverflow = undefined;
};

const closeQrcode = () => qrDialog.value?.close();

const closeOnBackdrop = (event: MouseEvent) => {
  if (event.target !== qrDialog.value || !qrDialog.value) return;
  const bounds = qrDialog.value.getBoundingClientRect();
  if (
    event.clientX < bounds.left || event.clientX > bounds.right ||
    event.clientY < bounds.top || event.clientY > bounds.bottom
  ) closeQrcode();
};

onBeforeUnmount(() => {
  qrDialog.value?.close();
  restoreScroll();
});
</script>

<template>
  <div class="creative-wrap">
    <section
      v-for="platform in platforms"
      :key="platform.name"
      class="platform-section"
      :class="`platform-${platform.theme}`"
      :aria-labelledby="`platform-${platform.theme}`"
    >
      <header class="platform-head" data-reveal>
        <span class="platform-badge">
          <span class="platform-icon" aria-hidden="true">{{ platform.icon }}</span>
          <span class="platform-name" :id="`platform-${platform.theme}`">{{ platform.name }}</span>
        </span>
        <span class="platform-hint">{{ platform.scanHint }}</span>
      </header>

      <div v-for="group in platform.groups" :key="group.title" class="group-block">
        <div class="group-heading" data-reveal>
          <span class="group-icon" aria-hidden="true">{{ group.icon }}</span>
          <h3>{{ group.title }}</h3>
          <span class="group-count">{{ group.items.length }}</span>
        </div>

        <div v-if="group.items.length" class="item-grid">
          <article
            v-for="(item, index) in group.items"
            :key="item.name"
            class="item-card"
            data-reveal
            :style="{ '--reveal-delay': `${index * 70}ms` }"
          >
            <button
              class="qrcode-button"
              type="button"
              :aria-label="`放大${item.name}二维码`"
              aria-haspopup="dialog"
              @click="openQrcode(item)"
            >
              <img
                :src="item.qrcode"
                :alt="`${item.name}二维码`"
                loading="lazy"
              />
              <span class="qrcode-zoom" aria-hidden="true">⤢</span>
            </button>
            <h4 class="item-name">{{ item.name }}</h4>
            <p class="item-desc">{{ item.description }}</p>
            <div v-if="item.tags?.length" class="item-tags">
              <span v-for="tag in item.tags" :key="tag">{{ tag }}</span>
            </div>
          </article>
        </div>
        <div v-else class="item-grid empty-grid" data-reveal>
          <div class="coming-soon">
            <span aria-hidden="true">🚧</span>
            <p>正在完善，敬请期待</p>
          </div>
        </div>
      </div>
    </section>

    <Teleport to="body">
      <dialog
        ref="qrDialog"
        class="qrcode-dialog"
        aria-label="二维码预览"
        @click="closeOnBackdrop"
        @close="restoreScroll"
      >
        <template v-if="activeItem">
          <div class="dialog-topline">
            <h2>{{ activeItem.name }}</h2>
            <button class="dialog-close" type="button" autofocus @click="closeQrcode">关闭</button>
          </div>
          <img class="dialog-qrcode" :src="activeItem.qrcode" :alt="`${activeItem.name}二维码`" />
          <p>扫一扫或长按识别 · 按 Esc 关闭</p>
        </template>
      </dialog>
    </Teleport>
  </div>
</template>

<style scoped>
.creative-wrap {
  display: flex;
  flex-direction: column;
  gap: 30px;
  margin-bottom: 30px;
}

.platform-section {
  --accent: #e35d6a;
  --accent-soft: rgba(227, 93, 106, 0.14);
  padding: 40px;
  border: 1px solid var(--glass-border);
  border-radius: 24px;
  background: var(--glass-bg);
  color: var(--text-primary);
  box-shadow: var(--shadow);
  backdrop-filter: blur(30px);
  -webkit-backdrop-filter: blur(30px);
}
.platform-section.platform-douyin {
  --accent: #6ee7e7;
  --accent-soft: rgba(110, 231, 231, 0.14);
}

.platform-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px 20px;
  padding-bottom: 24px;
  margin-bottom: 8px;
  border-bottom: 1px solid var(--glass-border);
}
.platform-badge {
  display: inline-flex;
  align-items: center;
  gap: 12px;
}
.platform-icon {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 13px;
  background: var(--accent-soft);
  font-size: 1.4rem;
}
.platform-name {
  font-size: 1.6rem;
  font-weight: 700;
  letter-spacing: 0.02em;
}
.platform-hint {
  color: var(--text-secondary);
  font-size: 0.85rem;
}

.group-block {
  margin-top: 28px;
}
.group-heading {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 18px;
}
.group-icon {
  font-size: 1.15rem;
}
.group-heading h3 {
  margin: 0;
  font-size: 1.05rem;
  font-weight: 600;
}
.group-count {
  min-width: 22px;
  height: 22px;
  padding: 0 6px;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 0.75rem;
  font-weight: 700;
  line-height: 22px;
  text-align: center;
}

.item-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 18px;
}
.item-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 0;
  padding: 22px 18px;
  border: 1px solid var(--glass-border);
  border-radius: 18px;
  background: var(--card-bg);
  text-align: center;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}
.item-card:hover {
  transform: translateY(-6px);
  border-color: var(--accent);
  box-shadow: 0 16px 34px rgba(23, 14, 54, 0.2);
}

.qrcode-button {
  position: relative;
  display: block;
  width: 100%;
  max-width: 168px;
  margin-bottom: 16px;
  padding: 0;
  overflow: hidden;
  border: 0;
  border-radius: 14px;
  background: #fff;
  cursor: zoom-in;
  box-shadow: 0 6px 20px rgba(23, 14, 54, 0.16);
  transition: transform 0.2s ease;
}
.qrcode-button img {
  display: block;
  width: 100%;
  height: auto;
}
.qrcode-zoom {
  position: absolute;
  right: 8px;
  bottom: 8px;
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 9px;
  background: rgba(23, 14, 54, 0.72);
  color: #fff;
  font-size: 1rem;
  opacity: 0;
  transform: translateY(6px);
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.item-card:hover .qrcode-zoom,
.qrcode-button:focus-visible .qrcode-zoom {
  opacity: 1;
  transform: translateY(0);
}
.qrcode-button:focus-visible,
.dialog-close:focus-visible {
  outline: 3px solid var(--accent);
  outline-offset: 4px;
}

.item-name {
  margin: 0 0 8px;
  font-size: 1.05rem;
  font-weight: 700;
  overflow-wrap: anywhere;
}
.item-desc {
  margin: 0;
  color: var(--text-secondary);
  font-size: 0.82rem;
  line-height: 1.7;
}
.item-tags {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 6px;
  margin-top: 14px;
}
.item-tags span {
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 0.72rem;
  font-weight: 600;
}

.empty-grid {
  grid-template-columns: 1fr;
}
.coming-soon {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 120px;
  border: 1px dashed var(--glass-border);
  border-radius: 18px;
  color: var(--text-secondary);
}
.coming-soon span {
  font-size: 1.8rem;
  filter: grayscale(0.3);
}
.coming-soon p {
  margin: 0;
  font-size: 0.85rem;
}

.qrcode-dialog {
  position: fixed;
  inset: 0;
  width: min(380px, calc(100vw - 32px));
  max-height: calc(100dvh - 32px);
  margin: auto;
  padding: 24px;
  overflow: auto;
  border: 1px solid #ded9f1;
  border-radius: 22px;
  background: #fff;
  color: #28233c;
  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.3);
}
.qrcode-dialog::backdrop {
  background: rgba(17, 12, 35, 0.72);
  backdrop-filter: blur(8px);
}
.dialog-topline {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  margin-bottom: 20px;
}
.dialog-topline h2 {
  margin: 0;
  font-size: 1.2rem;
}
.dialog-close {
  min-width: 48px;
  min-height: 44px;
  padding: 8px 12px;
  border: 1px solid #e4dfef;
  border-radius: 10px;
  background: #f4f1fa;
  color: #443963;
  font: inherit;
  font-size: 0.85rem;
  cursor: pointer;
}
.dialog-qrcode {
  display: block;
  width: 280px;
  max-width: 100%;
  height: auto;
  margin: 0 auto;
}
.qrcode-dialog > p {
  margin: 18px 0 0;
  color: #655d77;
  text-align: center;
  font-size: 0.8rem;
  line-height: 1.8;
}

@media (max-width: 900px) {
  .platform-section { padding: 30px 24px; border-radius: 20px; }
  .platform-name { font-size: 1.35rem; }
  .item-grid { grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 14px; }
}

@media (max-width: 600px) {
  .platform-section { padding: 26px 18px; }
  .platform-head { align-items: flex-start; }
  .platform-hint { font-size: 0.78rem; }
  .item-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
  .item-card { padding: 16px 12px; }
  .item-name { font-size: 0.95rem; }
  .item-desc { font-size: 0.75rem; }
}

@media (prefers-reduced-motion: reduce) {
  .item-card, .qrcode-button, .qrcode-zoom { transition: none; }
  .item-card:hover { transform: none; }
}
</style>
