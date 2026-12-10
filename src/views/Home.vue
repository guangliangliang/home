<script setup lang="ts">
import { ref } from "vue";
import { profileConfig } from "@/config/profile";
import ThemeToggle from "@/components/ThemeToggle.vue";
import VisualLab from "@/components/VisualLab.vue";
import WechatAccount from "@/components/WechatAccount.vue";
import CreativePlatforms from "@/components/CreativePlatforms.vue";
import DouyinVideos from "@/components/DouyinVideos.vue";
import { usePageEffects } from "@/composables/usePageEffects";

const page = ref<HTMLElement | null>(null);
const pointerLight = ref<HTMLElement | null>(null);
usePageEffects(page, pointerLight);

const {
  name,
  title,
  avatar,
  bio,
  location,
  email,
  socialLinks,
  projects,
  skills,
  miniPrograms,
  wechatAccount,
  creativePlatforms,
  douyinAccount,
  icp,
} = profileConfig;

const getSocialIcon = (iconName: string) => {
  const icons: Record<string, string> = {
    github: "🐙",
    book: "📖",
    twitter: "🐦",
    linkedin: "💼",
    email: "📧",
    website: "🌐",
  };
  return icons[iconName] || "🔗";
};

const getParticleStyle = (i: number) => {
  const positions = [
    { top: "20%", left: "10%", duration: "25s" },
    { top: "60%", left: "20%", duration: "30s" },
    { top: "10%", left: "30%", duration: "22s" },
    { top: "40%", left: "40%", duration: "28s" },
    { top: "80%", left: "50%", duration: "24s" },
    { top: "30%", left: "60%", duration: "26s" },
    { top: "70%", left: "70%", duration: "27s" },
    { top: "50%", left: "80%", duration: "23s" },
    { top: "90%", left: "5%", duration: "29s" },
    { top: "15%", left: "85%", duration: "21s" },
    { top: "45%", left: "15%", duration: "25s" },
    { top: "75%", left: "25%", duration: "28s" },
    { top: "25%", left: "45%", duration: "24s" },
    { top: "65%", left: "55%", duration: "26s" },
    { top: "5%", left: "65%", duration: "22s" },
    { top: "55%", left: "75%", duration: "27s" },
    { top: "85%", left: "90%", duration: "30s" },
    { top: "35%", left: "35%", duration: "23s" },
    { top: "95%", left: "45%", duration: "25s" },
    { top: "5%", left: "55%", duration: "28s" },
    { top: "35%", left: "85%", duration: "24s" },
    { top: "75%", left: "15%", duration: "26s" },
    { top: "15%", left: "75%", duration: "22s" },
    { top: "55%", left: "5%", duration: "27s" },
    { top: "95%", left: "25%", duration: "29s" },
    { top: "25%", left: "55%", duration: "21s" },
    { top: "65%", left: "85%", duration: "25s" },
    { top: "5%", left: "25%", duration: "28s" },
    { top: "45%", left: "65%", duration: "24s" },
    { top: "85%", left: "35%", duration: "26s" },
    { top: "15%", left: "45%", duration: "22s" },
    { top: "55%", left: "75%", duration: "27s" },
    { top: "95%", left: "55%", duration: "30s" },
    { top: "35%", left: "15%", duration: "23s" },
    { top: "75%", left: "55%", duration: "25s" },
    { top: "25%", left: "75%", duration: "28s" },
    { top: "65%", left: "25%", duration: "24s" },
    { top: "5%", left: "45%", duration: "26s" },
    { top: "45%", left: "5%", duration: "22s" },
    { top: "85%", left: "65%", duration: "27s" },
  ];
  
  const pos = positions[(i - 1) % positions.length];
  if (!pos) return {};
  return {
    top: pos.top,
    left: pos.left,
    animationDuration: pos.duration,
    animationDelay: `${-((i * 7.3) % 30)}s`,
  };
};
</script>

<template>
  <div ref="page" class="home">
    <ThemeToggle />
    
    <!-- 动态背景 -->
    <div class="bg-container" aria-hidden="true">
      <div class="bg-gradient"></div>
      <div class="aurora aurora-blue"></div>
      <div class="aurora aurora-pink"></div>
      <div ref="pointerLight" class="pointer-light"></div>
      <div class="bg-particles">
        <div v-for="i in 40" :key="i" class="particle" :style="getParticleStyle(i)"></div>
      </div>
    </div>
    
    <div class="container">
      <!-- 头部区域 -->
      <header class="header">
        <div class="avatar-container" data-reveal>
          <div class="avatar-ring-1"></div>
          <div class="avatar-ring-2"></div>
          <img :src="avatar" :alt="name" class="avatar" />
        </div>
        <h1 class="name" data-reveal style="--reveal-delay: 60ms">{{ name }}</h1>
        <p class="title" data-reveal style="--reveal-delay: 120ms">{{ title }}</p>
        <p class="bio" data-reveal style="--reveal-delay: 180ms">{{ bio }}</p>

        <div class="contact-info" data-reveal style="--reveal-delay: 220ms">
          <div class="contact-item">📍 {{ location }}</div>
          <a :href="`mailto:${email}`" class="email-btn">
            <span class="email-icon">📧</span>
            <span>{{ email }}</span>
          </a>
        </div>

          <div class="social-links" data-reveal style="--reveal-delay: 260ms">
            <a
              v-for="link in socialLinks"
              :key="link.name"
              :href="link.url"
              target="_blank"
              rel="noopener noreferrer"
              class="social-link"
            >
              <span class="social-icon">{{ getSocialIcon(link.icon) }}</span>
              <span class="social-name">{{ link.name }}</span>
            </a>
            <a href="#wechat-account" class="social-link" :aria-label="`查看微信公众号${wechatAccount.name}`">
              <span class="social-name">公众号 · {{ wechatAccount.name }}</span>
            </a>
            <a href="#douyin-videos" class="social-link" :aria-label="`查看抖音${douyinAccount.name}精选视频`">
              <span class="social-name">抖音 · {{ douyinAccount.name }}</span>
            </a>
          </div>
      </header>

      <!-- 技能区域 -->
      <section class="section skills-section" data-reveal>
        <h2 class="section-title">💡 技能栈</h2>
        <div class="skills">
          <a
            v-for="skill in skills"
            :key="skill.name"
            :href="skill.url"
            target="_blank"
            rel="noopener noreferrer"
            class="skill-tag"
          >
            {{ skill.name }}
          </a>
        </div>
      </section>

      <!-- 项目区域 -->
      <section id="projects" class="section projects-section">
        <h2 class="section-title" data-reveal>🚀 项目合集</h2>
        <div class="projects">
          <a
            v-for="(project, index) in projects"
            :key="project.name"
            :href="project.url"
            target="_blank"
            rel="noopener noreferrer"
            class="project-card"
            data-reveal
            :style="{ '--reveal-delay': `${(index % 3) * 65}ms` }"
          >
            <div class="project-icon">{{ project.icon }}</div>
            <div class="project-content">
              <h3 class="project-name">{{ project.name }}</h3>
              <p class="project-desc">{{ project.description }}</p>
              <div class="project-tags">
                <span v-for="tag in project.tags" :key="tag" class="project-tag">
                  {{ tag }}
                </span>
              </div>
            </div>
          </a>
        </div>
      </section>

      <!-- 小程序区域 -->
      <section class="section miniprograms-section">
        <h2 class="section-title" data-reveal>📱 微信小程序</h2>
        <div class="miniprograms">
          <div
            v-for="mp in miniPrograms"
            :key="mp.name"
            class="miniprogram-card"
            data-reveal
          >
            <div class="qrcode-wrapper">
              <img
                :src="mp.qrcode"
                :alt="`${mp.name} 小程序二维码`"
                class="qrcode-img"
                loading="lazy"
              />
            </div>
            <h3 class="miniprogram-name">{{ mp.name }}</h3>
            <p class="miniprogram-desc">{{ mp.description }}</p>
            <div class="miniprogram-tags">
              <span v-for="tag in mp.tags" :key="tag" class="miniprogram-tag">
                {{ tag }}
              </span>
            </div>
            <p class="scan-hint">微信扫码体验</p>
          </div>
        </div>
      </section>

      <!-- 表情与特效平台（微信、抖音） -->
      <CreativePlatforms :platforms="creativePlatforms" />

      <DouyinVideos :account="douyinAccount" />

      <WechatAccount :account="wechatAccount" />

      <VisualLab />

      <!-- 页脚 -->
      <footer class="footer" data-reveal>
        <p>© {{ new Date().getFullYear() }} {{ name }}. All rights reserved.</p>
        <div class="icp-links">
          <a :href="icp.url" target="_blank" rel="noopener noreferrer">
            {{ icp.number }}
          </a>
          <template v-if="icp.gongan">
            <span class="divider">|</span>
            <a :href="icp.gonganUrl" target="_blank" rel="noopener noreferrer">
              {{ icp.gongan }}
            </a>
          </template>
        </div>
      </footer>
    </div>
  </div>
</template>

<style scoped>
.home {
  min-height: 100vh;
  padding: 70px 20px;
  position: relative;
  overflow-x: hidden;
  isolation: isolate;
}

/* 动态背景 */
.bg-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  pointer-events: none;
  overflow: hidden;
}

.bg-gradient {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: var(--bg-gradient);
  transition: background 0.5s ease;
}

/* Soft moving light keeps the existing purple palette. */
.aurora {
  position: absolute;
  width: 65vw;
  height: 65vw;
  min-width: 520px;
  min-height: 520px;
  border-radius: 50%;
  filter: blur(65px);
  opacity: 0.36;
  animation: auroraDrift 24s ease-in-out infinite alternate;
}

.aurora-blue {
  top: -35%;
  left: -20%;
  background: radial-gradient(circle, #7dd3fc, transparent 65%);
}

.aurora-pink {
  right: -25%;
  bottom: -40%;
  background: radial-gradient(circle, #f0abfc, transparent 65%);
  animation-delay: -12s;
  animation-direction: alternate-reverse;
}

.pointer-light {
  position: absolute;
  top: 0;
  left: 0;
  width: 720px;
  height: 720px;
  background: radial-gradient(circle, rgba(186, 230, 253, 0.17), transparent 65%);
  opacity: 0;
  transition: transform 0.65s cubic-bezier(0.16, 0.7, 0.3, 1), opacity 0.5s ease;
}

.pointer-light.is-active {
  opacity: 1;
}

@keyframes auroraDrift {
  from { transform: translate3d(0, 0, 0) scale(1); }
  to { transform: translate3d(12vw, 8vh, 0) scale(1.12); }
}

.bg-particles {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.particle {
  position: absolute;
  width: 6px;
  height: 6px;
  background: rgba(255, 255, 255, 0.6);
  border-radius: 50%;
  animation: particleFloat linear infinite;
}

@keyframes particleFloat {
  0% {
    transform: translateY(100vh) rotate(0deg);
    opacity: 0;
  }
  10% {
    opacity: 0.8;
  }
  90% {
    opacity: 0.8;
  }
  100% {
    transform: translateY(-100px) rotate(360deg);
    opacity: 0;
  }
}

.container {
  max-width: 1300px;
  margin: 0 auto;
  position: relative;
  z-index: 10;
}

/* 头部区域 */
.header {
  text-align: center;
  color: var(--text-primary);
  margin-bottom: 50px;
}

.avatar-container {
  position: relative;
  display: inline-block;
  margin-bottom: 36px;
}

.avatar-ring-1 {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 200px;
  height: 200px;
  border-radius: 50%;
  background: conic-gradient(from 0deg, #7dd3fc, transparent 28%, #f0abfc 55%, transparent 80%, #7dd3fc);
  mask: radial-gradient(closest-side, transparent calc(100% - 3px), #000 calc(100% - 2px));
  animation: rotate 12s linear infinite;
  z-index: -2;
  filter: drop-shadow(0 0 5px rgba(186, 230, 253, 0.65));
}

.avatar-ring-2 {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 180px;
  height: 180px;
  border-radius: 50%;
  background: linear-gradient(135deg, transparent, rgba(255,255,255,0.2), transparent);
  background-size: 200% 200%;
  animation: rotate 4s linear infinite reverse;
  z-index: -1;
}

@keyframes rotate {
  from { transform: translate(-50%, -50%) rotate(0deg); }
  to { transform: translate(-50%, -50%) rotate(360deg); }
}

@keyframes pulse {
  0%, 100% { opacity: 0.6; }
  50% { opacity: 0.9; }
}

.avatar {
  width: 160px;
  height: 160px;
  border-radius: 50%;
  border: 6px solid var(--glass-border);
  background: white;
  backdrop-filter: blur(10px);
  transition: transform 0.4s ease, box-shadow 0.4s ease;
  position: relative;
  z-index: 1;
  object-fit: cover;
}

.avatar:hover {
  transform: scale(1.1) rotate(5deg);
  box-shadow: 0 0 60px rgba(102, 126, 234, 0.7);
}

.name {
  font-size: 4rem;
  margin: 0 0 12px;
  font-weight: 900;
  letter-spacing: -2px;
  color: #ffffff;
  text-shadow: 0 0 30px rgba(255, 255, 255, 0.3);
}

@supports (background-clip: text) {
  .name {
    background: linear-gradient(110deg, #fff 30%, #c4f1ff 44%, #e9d5ff 50%, #fff 65%);
    background-size: 250% 100%;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: nameShimmer 9s ease-in-out infinite;
  }
}

@keyframes nameShimmer {
  0%, 20% { background-position: 100% 0; }
  70%, 100% { background-position: 0 0; }
}

.title {
  font-size: 1.3rem;
  margin: 0 0 24px;
  opacity: 0.9;
  font-weight: 500;
}

.bio {
  font-size: 1.1rem;
  line-height: 1.8;
  max-width: 600px;
  margin: 0 auto 28px;
  opacity: 0.9;
}

.contact-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  margin-bottom: 28px;
}

.contact-item {
  font-size: 1rem;
  opacity: 0.9;
}

.email-btn {
  padding: 14px 28px;
  border-radius: 50px;
  background: var(--glass-bg);
  backdrop-filter: blur(30px);
  border: 2px solid var(--glass-border);
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--text-primary);
  text-decoration: none;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.email-btn:hover {
  background: rgba(255, 255, 255, 0.35);
  transform: translateY(-5px) scale(1.05);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.25);
}

.email-icon {
  font-size: 1.2rem;
}

.social-links {
  display: flex;
  justify-content: center;
  gap: 14px;
  flex-wrap: wrap;
}

.social-link {
  padding: 14px 28px;
  border-radius: 50px;
  background: var(--glass-bg);
  backdrop-filter: blur(30px);
  border: 2px solid var(--glass-border);
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--text-primary);
  text-decoration: none;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  position: relative;
  overflow: hidden;
}

.social-link:hover {
  background: rgba(255, 255, 255, 0.35);
  transform: translateY(-5px) scale(1.05);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.25);
}

.social-name {
  font-weight: 600;
  font-size: 1rem;
}

.social-icon {
  font-size: 1.4rem;
}

/* 通用区域样式 */
.section {
  background: var(--glass-bg);
  backdrop-filter: blur(30px);
  -webkit-backdrop-filter: blur(30px);
  border-radius: 24px;
  padding: 40px;
  border: 1px solid var(--glass-border);
  box-shadow: var(--shadow);
  margin-bottom: 30px;
}

.section-title {
  font-size: 1.6rem;
  margin: 0 0 28px;
  color: var(--text-primary);
  text-align: center;
  font-weight: 700;
}

/* 技能区域 */
.skills {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
}

.skill-tag {
  background: var(--skill-gradient);
  color: white;
  padding: 14px 28px;
  border-radius: 50px;
  font-size: 1rem;
  font-weight: 600;
  transition: all 0.3s ease;
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.35);
  position: relative;
  overflow: hidden;
  text-decoration: none;
  display: inline-block;
  cursor: pointer;
}

.skill-tag::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
  transition: left 0.5s ease;
}

.skill-tag:hover::before {
  left: 100%;
}

.skill-tag:hover {
  transform: translateY(-5px) scale(1.08);
  box-shadow: 0 12px 35px rgba(102, 126, 234, 0.5);
}

/* 项目区域 */
.projects {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.project-card {
  background: var(--card-bg);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 20px;
  padding: 28px;
  text-decoration: none;
  color: var(--text-primary);
  transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
  border: 1px solid var(--glass-border);
  display: flex;
  gap: 18px;
  align-items: flex-start;
  position: relative;
  overflow: hidden;
}

.project-card::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1px;
  background: radial-gradient(300px circle at var(--card-x, 50%) var(--card-y, 50%), #fff, #b5e8ff 20%, transparent 70%);
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s ease;
}

.project-card::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(380px circle at var(--card-x, 50%) var(--card-y, 50%), rgba(255, 255, 255, 0.16), transparent 65%);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s ease;
}

.project-card:focus-visible {
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.18);
}

@media (hover: hover) and (pointer: fine) {
  .project-card:hover {
    transform: perspective(900px) rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg)) translateY(-6px);
    box-shadow: 0 22px 45px rgba(22, 15, 61, 0.24);
    border-color: rgba(210, 234, 255, 0.5);
  }

  .project-card[data-tilting]::before,
  .project-card[data-tilting]::after {
    opacity: 1;
  }
}

.project-icon {
  font-size: 2.5rem;
  flex-shrink: 0;
  transition: transform 0.4s ease;
  position: relative;
  z-index: 1;
}

.project-card:hover .project-icon {
  transform: translateY(-2px) rotate(-5deg);
}

.project-content {
  flex: 1;
  min-width: 0;
  position: relative;
  z-index: 1;
}

.project-name {
  font-size: 1.35rem;
  margin: 0 0 10px;
  color: var(--text-primary);
  font-weight: 700;
}

.project-desc {
  font-size: 1rem;
  color: #ffffff;
  margin: 0 0 16px;
  line-height: 1.7;
}

.project-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.project-tag {
  background: rgba(255, 255, 255, 0.12);
  color: var(--text-primary);
  padding: 5px 12px;
  border-radius: 50px;
  font-size: 0.8rem;
  font-weight: 600;
  transition: all 0.3s ease;
}

.project-card:hover .project-tag {
  background: rgba(255, 255, 255, 0.19);
}

/* 小程序区域 */
.miniprograms {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.miniprogram-card {
  background: var(--card-bg);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 20px;
  padding: 24px;
  color: var(--text-primary);
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  border: 2px solid var(--glass-border);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.miniprogram-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: var(--skill-gradient);
  transform: scaleX(0);
  transition: transform 0.4s ease;
}

.miniprogram-card:hover::before {
  transform: scaleX(1);
}

.miniprogram-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.25);
  border-color: #667eea;
}

.qrcode-wrapper {
  width: 100%;
  max-width: 200px;
  aspect-ratio: 1 / 1;
  background: #ffffff;
  border-radius: 16px;
  padding: 10px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 18px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.18);
  transition: transform 0.4s ease;
}

.miniprogram-card:hover .qrcode-wrapper {
  box-shadow: 0 8px 26px rgba(0, 0, 0, 0.22);
}

.qrcode-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 8px;
  display: block;
}

.miniprogram-name {
  font-size: 1.25rem;
  margin: 0 0 10px;
  color: var(--text-primary);
  font-weight: 700;
}

.miniprogram-desc {
  font-size: 0.95rem;
  color: #ffffff;
  margin: 0 0 16px;
  line-height: 1.7;
  opacity: 0.9;
}

.miniprogram-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: center;
  margin-bottom: 14px;
}

.miniprogram-tag {
  background: rgba(255, 255, 255, 0.12);
  color: var(--text-primary);
  padding: 5px 12px;
  border-radius: 50px;
  font-size: 0.8rem;
  font-weight: 600;
  transition: all 0.3s ease;
}

.miniprogram-card:hover .miniprogram-tag {
  background: rgba(255, 255, 255, 0.19);
}

.scan-hint {
  margin: auto 0 0;
  font-size: 0.85rem;
  color: var(--text-secondary);
  opacity: 0.75;
}

/* 页脚 */
.footer {
  text-align: center;
  color: var(--text-secondary);
  font-size: 0.95rem;
  padding: 30px 20px;
}

.footer a {
  color: var(--text-primary);
  text-decoration: none;
  opacity: 0.85;
  transition: opacity 0.3s ease;
}

.footer a:hover {
  opacity: 1;
}

.icp-links {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  margin-top: 12px;
  flex-wrap: wrap;
}

.icp-links .divider {
  color: var(--text-secondary);
  opacity: 0.5;
}

.reveal-pending {
  opacity: 0;
  translate: 0 22px;
  transition:
    opacity 0.7s ease var(--reveal-delay, 0ms),
    translate 0.7s cubic-bezier(0.2, 0.65, 0.3, 1) var(--reveal-delay, 0ms),
    transform 0.3s ease,
    border-color 0.3s ease,
    box-shadow 0.3s ease;
}

.reveal-pending.is-revealed {
  opacity: 1;
  translate: 0 0;
}

.home a:focus-visible {
  outline: 2px solid #e0f2fe;
  outline-offset: 5px;
}

@media (prefers-reduced-motion: reduce) {
  .home *,
  .home *::before,
  .home *::after {
    animation: none !important;
    transition: none !important;
  }

  .reveal-pending {
    opacity: 1;
    translate: none;
  }

  .pointer-light,
  .bg-particles {
    display: none;
  }

  .home a:hover,
  .home .avatar:hover,
  .home .miniprogram-card:hover,
  .project-card:hover .project-icon {
    transform: none;
  }
}

@media (hover: none), (pointer: coarse) {
  .pointer-light {
    display: none;
  }

  .aurora {
    animation: none;
    filter: blur(40px);
  }

  .particle:nth-child(n + 17) {
    display: none;
  }

  .home a:hover,
  .home .avatar:hover,
  .home .miniprogram-card:hover,
  .project-card:hover .project-icon {
    transform: none;
  }
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .projects {
    grid-template-columns: repeat(2, 1fr);
  }

  .miniprograms {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .home {
    padding: 70px 15px;
  }

  .name {
    font-size: 2.2rem;
  }

  .avatar {
    width: 120px;
    height: 120px;
  }

  .avatar-ring-1 {
    width: 150px;
    height: 150px;
  }

  .avatar-ring-2 {
    width: 135px;
    height: 135px;
  }

  .contact-info {
    flex-direction: column;
    gap: 12px;
  }

  .section {
    padding: 30px 24px;
    border-radius: 20px;
  }

  .projects {
    grid-template-columns: 1fr;
  }

  .miniprograms {
    grid-template-columns: 1fr;
  }
}
</style>
