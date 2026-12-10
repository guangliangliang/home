<script setup lang="ts">
import { onBeforeUnmount, ref } from "vue";
import type { DouyinAccount } from "@/config/profile";

defineProps<{ account: DouyinAccount }>();

const qrDialog = ref<HTMLDialogElement | null>(null);
let previousBodyOverflow: string | undefined;

const openQrcode = () => {
  if (!qrDialog.value || qrDialog.value.open) return;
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
  <section id="douyin-videos" class="douyin-section" aria-labelledby="douyin-heading">
    <h2 id="douyin-heading" class="section-heading" data-reveal>🎵 抖音精选</h2>

    <div class="account-intro" data-reveal>
      <div class="account-copy">
        <div class="profile-row">
          <img :src="account.avatar" :alt="`${account.name}的抖音头像`" class="avatar" />
          <div class="profile-meta">
            <h3 class="account-name">{{ account.name }}</h3>
            <p class="account-id">抖音号：{{ account.douyinId }}</p>
          </div>
        </div>
        <p class="account-description">{{ account.description }}</p>
        <a
          :href="account.homepageUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="home-btn"
        >
          进入抖音主页 <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div class="account-follow">
        <button
          class="qrcode-button"
          type="button"
          :aria-label="`放大${account.name}抖音二维码`"
          aria-haspopup="dialog"
          @click="openQrcode"
        >
          <img
            :src="account.qrcode"
            :alt="`${account.name}抖音关注二维码`"
            loading="lazy"
          />
          <span class="qrcode-zoom" aria-hidden="true">⤢</span>
        </button>
        <p class="follow-label">抖音扫码关注</p>
        <p class="follow-hint">点击放大 · 手机可长按识别</p>
      </div>
    </div>

    <div class="videos-heading" data-reveal>
      <h3>精选视频</h3>
      <span>点击封面，去抖音看完整内容</span>
    </div>

    <div class="video-grid">
      <a
        v-for="(video, index) in account.videos"
        :key="video.title"
        :href="video.url"
        target="_blank"
        rel="noopener noreferrer"
        class="video-card"
        data-reveal
        :style="{ '--reveal-delay': `${index * 70}ms` }"
      >
        <div class="cover-wrap">
          <img :src="video.cover" :alt="video.title" loading="lazy" />
          <span class="play-mask" aria-hidden="true">
            <span class="play-icon">▶</span>
          </span>
        </div>
        <div class="video-info">
          <h4>{{ video.title }}</h4>
          <span v-if="video.views" class="video-views">▶ {{ video.views }}</span>
        </div>
      </a>
    </div>

    <Teleport to="body">
      <dialog
        ref="qrDialog"
        class="qrcode-dialog"
        aria-labelledby="douyin-qrcode-heading"
        aria-describedby="douyin-qrcode-hint"
        @click="closeOnBackdrop"
        @close="restoreScroll"
      >
        <div class="dialog-topline">
          <h2 id="douyin-qrcode-heading">{{ account.name }} · 抖音</h2>
          <button class="dialog-close" type="button" autofocus @click="closeQrcode">关闭</button>
        </div>
        <img
          class="dialog-qrcode"
          :src="account.qrcode"
          :alt="`${account.name}抖音关注二维码`"
        />
        <p id="douyin-qrcode-hint">打开抖音扫一扫，或长按二维码识别关注 · 按 Esc 关闭</p>
      </dialog>
    </Teleport>
  </section>
</template>

<style scoped>
.douyin-section {
  --accent: #6ee7e7;
  margin-bottom: 30px;
  padding: 40px;
  border: 1px solid var(--glass-border);
  border-radius: 24px;
  background: var(--glass-bg);
  color: var(--text-primary);
  box-shadow: var(--shadow);
  backdrop-filter: blur(30px);
  -webkit-backdrop-filter: blur(30px);
  scroll-margin-top: 32px;
}

.section-heading {
  margin: 0 0 32px;
  text-align: center;
  font-size: 1.6rem;
  font-weight: 700;
}

.account-intro {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 200px;
  align-items: center;
  gap: 48px;
}

.profile-row {
  display: flex;
  align-items: center;
  gap: 18px;
  margin-bottom: 18px;
}

.avatar {
  width: 84px;
  height: 84px;
  flex-shrink: 0;
  border-radius: 50%;
  border: 3px solid var(--glass-border);
  object-fit: cover;
  background: #fff;
  box-shadow: 0 0 24px rgba(110, 231, 231, 0.35);
}

.account-name {
  margin: 0 0 6px;
  font-size: clamp(1.8rem, 4vw, 2.4rem);
  font-weight: 700;
  letter-spacing: 0.08em;
}

.account-id {
  margin: 0;
  color: var(--text-secondary);
  font-size: 0.85rem;
  letter-spacing: 0.05em;
}

.account-description {
  max-width: 560px;
  margin: 0;
  color: var(--text-secondary);
  font-size: 1.05rem;
  line-height: 1.9;
}

.home-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 22px;
  padding: 12px 26px;
  border-radius: 999px;
  border: 1px solid var(--glass-border);
  background: rgba(110, 231, 231, 0.14);
  color: var(--text-primary);
  font-size: 0.95rem;
  font-weight: 600;
  text-decoration: none;
  transition: transform 0.25s ease, background 0.25s ease, box-shadow 0.25s ease;
}

.home-btn:hover {
  transform: translateY(-3px);
  background: rgba(110, 231, 231, 0.24);
  box-shadow: 0 10px 26px rgba(23, 14, 54, 0.18);
}

.account-follow {
  text-align: center;
}

.qrcode-button {
  position: relative;
  display: block;
  width: 155px;
  margin: 0 auto;
  padding: 0;
  overflow: hidden;
  border: 0;
  border-radius: 14px;
  background: #fff;
  cursor: zoom-in;
  box-shadow: 0 8px 25px rgba(23, 14, 54, 0.16);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.qrcode-button img {
  display: block;
  width: 100%;
  height: auto;
}

.qrcode-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 30px rgba(23, 14, 54, 0.22);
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

.qrcode-button:hover .qrcode-zoom,
.qrcode-button:focus-visible .qrcode-zoom {
  opacity: 1;
  transform: translateY(0);
}

.follow-label {
  margin: 14px 0 5px;
  font-size: 0.9rem;
  font-weight: 600;
}

.follow-hint {
  margin: 0;
  color: var(--text-secondary);
  font-size: 0.72rem;
  line-height: 1.7;
}

.videos-heading {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 8px 16px;
  margin-top: 36px;
  padding-top: 28px;
  border-top: 1px solid var(--glass-border);
}

.videos-heading h3 {
  margin: 0;
  font-size: 1.05rem;
}

.videos-heading > span {
  color: var(--text-secondary);
  font-size: 0.8rem;
}

.video-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.video-card {
  display: block;
  min-width: 0;
  padding: 12px;
  border: 1px solid var(--glass-border);
  border-radius: 18px;
  background: var(--card-bg);
  color: var(--text-primary);
  text-decoration: none;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.video-card:hover {
  transform: translateY(-5px);
  border-color: var(--accent);
  box-shadow: 0 16px 34px rgba(23, 14, 54, 0.22);
}

.cover-wrap {
  position: relative;
  overflow: hidden;
  border-radius: 12px;
  aspect-ratio: 7 / 10;
  background: rgba(255, 255, 255, 0.08);
}

.cover-wrap img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.video-card:hover .cover-wrap img {
  transform: scale(1.06);
}

.play-mask {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  background: rgba(17, 12, 35, 0.28);
  opacity: 0;
  transition: opacity 0.25s ease;
}

.video-card:hover .play-mask,
.video-card:focus-visible .play-mask {
  opacity: 1;
}

.play-icon {
  display: grid;
  place-items: center;
  width: 54px;
  height: 54px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.9);
  color: #17102f;
  font-size: 1.2rem;
  padding-left: 3px;
}

.video-info {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 12px 4px 2px;
}

.video-info h4 {
  margin: 0;
  font-size: 0.98rem;
  font-weight: 600;
  overflow-wrap: anywhere;
}

.video-views {
  flex-shrink: 0;
  color: var(--text-secondary);
  font-size: 0.78rem;
  font-variant-numeric: tabular-nums;
}

.qrcode-dialog {
  position: fixed;
  inset: 0;
  width: min(360px, calc(100vw - 32px));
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
  width: 320px;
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

.qrcode-button:focus-visible,
.home-btn:focus-visible,
.video-card:focus-visible,
.dialog-close:focus-visible {
  outline: 3px solid var(--accent);
  outline-offset: 5px;
}

@media (max-width: 900px) {
  .douyin-section { padding: 30px 24px; border-radius: 20px; }
  .account-intro { grid-template-columns: minmax(0, 1fr) 170px; gap: 28px; }
  .account-name { font-size: 1.7rem; }
  .video-grid { gap: 14px; }
}

@media (max-width: 600px) {
  .douyin-section { padding: 28px 20px; border-radius: 20px; }
  .section-heading { margin-bottom: 28px; font-size: 1.4rem; }
  .account-intro { grid-template-columns: 1fr; gap: 24px; }
  .qrcode-button { width: 190px; }
  .videos-heading { margin-top: 28px; padding-top: 24px; }
  .video-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
  .video-card { padding: 8px; }
  .video-info { padding: 10px 2px 2px; }
  .video-info h4 { font-size: 0.9rem; }
}

@media (prefers-reduced-motion: reduce) {
  .home-btn,
  .video-card,
  .qrcode-button,
  .cover-wrap img,
  .play-mask,
  .qrcode-zoom { transition: none; }
  .video-card:hover,
  .home-btn:hover,
  .qrcode-button:hover { transform: none; }
}
</style>
