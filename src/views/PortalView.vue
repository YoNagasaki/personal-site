<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import profile from '../data/profile.json'
import BandDecor from '../components/BandDecor.vue'

const backdrop = ref(null)
const lyrics = `「${profile.portalSlogan}」`.split('\n')
const motion = window.matchMedia('(prefers-reduced-motion: no-preference) and (pointer: fine)')
function moveBackdrop(event) {
  if (!motion.matches || event.pointerType !== 'mouse') return
  const x = (0.5 - event.clientX / innerWidth) * 14
  const y = (0.5 - event.clientY / innerHeight) * 10
  backdrop.value.style.translate = `${x}px ${y}px`
}
</script>

<template>
  <section class="portal-page" @pointermove="moveBackdrop" @pointerleave="backdrop.style.translate = 'none'" aria-labelledby="portal-title">
    <div ref="backdrop" class="portal-backdrop" aria-hidden="true"></div>
    <div class="portal-grain" aria-hidden="true"></div>
    <div class="portal-stage-lights" aria-hidden="true">
      <i v-for="n in 26" :key="n" class="dust" :style="{
        left: `${(n * 31) % 100}%`, top: `${(n * 47) % 100}%`, animationDelay: `-${n * 1.3}s`
      }"></i>
      <span class="stage-orb orb-1"></span>
      <span class="stage-orb orb-2"></span>
      <BandDecor kind="sparkle" class="stage-star star-1" />
      <BandDecor kind="sparkle" class="stage-star star-2" />
      <BandDecor kind="sparkle" class="stage-star star-3" />
      <BandDecor kind="bass" class="stage-bass" />
    </div>

    <RouterLink class="portal-brand" to="/home" aria-label="跳过欢迎页，进入个人主页">
      <img class="portal-brand-mark" src="/images/brand-icon.jpg" alt="" aria-hidden="true" width="38" height="38" />
      <span>
        <strong>{{ profile.name }}</strong>
        <small>PERSONAL SPACE</small>
      </span>
    </RouterLink>

    <div class="portal-card">
      <div class="portal-avatar-frame">
        <img src="/avatar.png" :alt="`${profile.name}的头像`" width="400" height="400" />
      </div>
      <p class="portal-eyebrow"><span></span> 欢迎来到我的小小世界 李谈2026316010020</p>
      <h1 id="portal-title">你好，我是 <span>{{ profile.name }}</span></h1>
      <p class="portal-role">{{ profile.grade }} · {{ profile.major }}</p>
      <p class="portal-slogan" lang="ja">
        <span v-for="(line, i) in lyrics" :key="i" :style="{ '--line': i }">{{ line }}</span>
      </p>
      <p class="portal-intro">{{ profile.intro }}</p>

      <div class="portal-actions">
        <RouterLink class="portal-enter" to="/home">
          进入我的主页 <span aria-hidden="true">↗</span>
        </RouterLink>
        <RouterLink class="portal-secondary" to="/tools">先逛逛工具箱</RouterLink>
      </div>

      <div class="portal-links" aria-label="社交与联系">
        <a :href="profile.github" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
        <span class="portal-link-dot" aria-hidden="true">✦</span>
        <a :href="`mailto:${profile.email}`">给我发邮件</a>
      </div>
    </div>

    <p class="portal-caption"><BandDecor kind="pick" class="portal-caption-pick" /> ANIME · BAND · CODE <span>✦</span> 记录正在发生的事</p>
    <span class="portal-scroll-cue" aria-hidden="true">SIDE A · 00 / 06 <i></i></span>
  </section>
</template>

<style scoped>
.portal-page {
  position: relative;
  display: grid;
  place-items: center;
  isolation: isolate;
  min-height: 100vh;
  min-height: 100svh;
  overflow: hidden;
  padding: 104px 24px 82px;
  color: #fff;
  background: #101323;
}

.portal-backdrop,
.portal-grain {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
}

.portal-backdrop {
  background-image:
    linear-gradient(90deg, rgba(12, 18, 43, 0.32), rgba(9, 13, 34, 0.22) 48%, rgba(8, 13, 34, 0.36)),
    linear-gradient(0deg, rgba(8, 12, 30, 0.5), transparent 40%, rgba(10, 15, 37, 0.12)),
    url('/images/entry-wallpaper.jpg');
  background-size: cover;
  background-position: center 42%;
  inset: -9px;
  transition: translate 450ms ease-out;
  transform: scale(1.015);
  animation: portal-arrive 1s ease-out both;
}

.portal-grain {
  opacity: 0.19;
  background-image: radial-gradient(rgba(255, 255, 255, 0.65) 0.6px, transparent 0.8px);
  background-size: 5px 5px;
  mask-image: linear-gradient(transparent, #000 18%, #000 82%, transparent);
}

.portal-brand {
  position: absolute;
  top: 28px;
  left: max(24px, calc((100vw - 1160px) / 2));
  display: inline-flex;
  align-items: center;
  gap: 11px;
  padding: 10px 15px 10px 10px;
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 18px;
  color: #fff;
  background: rgba(15, 20, 44, 0.34);
  box-shadow: 0 14px 32px rgba(5, 8, 25, 0.18);
  backdrop-filter: blur(18px);
}

.portal-brand-mark {
  display: block;
  flex: 0 0 38px;
  width: 38px;
  height: 38px;
  border-radius: 13px;
  object-fit: cover;
}

.portal-brand strong,
.portal-brand small {
  display: block;
  line-height: 1.3;
}

.portal-brand strong {
  font-size: 0.9rem;
}

.portal-brand small {
  margin-top: 2px;
  color: rgba(255, 255, 255, 0.65);
  font-size: 0.58rem;
  letter-spacing: 0.14em;
}

.portal-card {
  width: min(600px, 100%);
  padding: clamp(26px, 5vw, 46px);
  border: 1px solid rgba(255, 255, 255, 0.26);
  border-radius: 30px;
  background: linear-gradient(145deg, rgba(20, 27, 57, 0.08), rgba(19, 24, 48, 0.04));
  box-shadow: 0 32px 90px rgba(5, 8, 25, 0.22), inset 0 1px rgba(255, 255, 255, 0.12);
  text-align: center;
  backdrop-filter: none;
  animation: portal-card-in 700ms 120ms cubic-bezier(0.2, 0.75, 0.25, 1) both;
}

.portal-avatar-frame {
  position: relative;
  width: 92px;
  height: 92px;
  margin: 0 auto 20px;
  padding: 4px;
  border: 1px solid rgba(255, 255, 255, 0.76);
  border-radius: 50%;
  background: linear-gradient(145deg, #c3f5ff, #bba8ff 65%, #ffcee8);
  box-shadow: 0 0 0 6px rgba(186, 168, 255, 0.16), 0 14px 36px rgba(7, 12, 40, 0.38);
  animation: avatar-breathe 4.6s ease-in-out infinite;
}

.portal-avatar-frame img {
  width: 100%;
  height: 100%;
  border-radius: inherit;
  object-fit: cover;
}

.portal-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  color: rgba(235, 241, 255, 0.82);
  font-size: 0.78rem;
  letter-spacing: 0.08em;
}

.portal-eyebrow span {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #80edca;
  box-shadow: 0 0 0 4px rgba(128, 237, 202, 0.16), 0 0 16px rgba(128, 237, 202, 0.7);
}

.portal-card h1 {
  margin-top: 12px;
  font-size: clamp(2rem, 5.4vw, 3.2rem);
  letter-spacing: -0.045em;
  line-height: 1.17;
}

.portal-card h1 span {
  color: #9feaff;
  text-shadow: 0 4px 24px rgba(76, 198, 255, 0.38);
}

.portal-role {
  margin-top: 12px;
  color: rgba(217, 225, 255, 0.78);
  font-size: 0.88rem;
  letter-spacing: 0.06em;
}

.portal-slogan {
  margin-top: 22px;
  color: #fff;
  font-size: clamp(1rem, 2.7vw, 1.2rem);
  font-weight: 650;
  line-height: 1.65;
  font-family: var(--font-jp);
  letter-spacing: .04em;
}

.portal-intro {
  max-width: 46ch;
  margin: 10px auto 0;
  color: rgba(229, 234, 250, 0.82);
  font-size: 0.9rem;
  line-height: 1.8;
}

.portal-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 12px;
  margin-top: 27px;
}

.portal-enter,
.portal-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 11px;
  min-height: 48px;
  padding: 0.74rem 1.2rem;
  border-radius: 14px;
  font-size: 0.9rem;
  font-weight: 750;
  transition: transform 180ms ease, box-shadow 180ms ease, background-color 180ms ease;
}

.portal-enter {
  color: #101735;
  background: linear-gradient(110deg, #b7f4ff, #d9c8ff 65%, #ffe0ef);
  box-shadow: 0 13px 28px rgba(89, 189, 255, 0.24);
}

.portal-enter:hover {
  transform: translateY(-2px);
  box-shadow: 0 18px 34px rgba(89, 189, 255, 0.34);
}

.portal-secondary {
  border: 1px solid rgba(255, 255, 255, 0.28);
  color: rgba(255, 255, 255, 0.92);
  background: rgba(255, 255, 255, 0.08);
}

.portal-secondary:hover {
  transform: translateY(-2px);
  background: rgba(255, 255, 255, 0.15);
}

.portal-links {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  margin-top: 23px;
  color: rgba(235, 239, 252, 0.76);
  font-size: 0.78rem;
}

.portal-links a:hover {
  color: #b7f4ff;
}

.portal-link-dot {
  color: #9feaff;
  font-size: 0.68rem;
}

.portal-caption {
  position: absolute;
  bottom: 28px;
  left: max(24px, calc((100vw - 1160px) / 2));
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.68rem;
  letter-spacing: 0.12em;
  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.5);
}

.portal-caption-pick {
  width: 15px;
  height: 15px;
  color: #ffcee8;
}

.portal-caption span {
  margin-inline: 7px;
  color: #b7f4ff;
}

.portal-scroll-cue {
  position: absolute;
  right: max(24px, calc((100vw - 1160px) / 2));
  bottom: 27px;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: rgba(255, 255, 255, 0.72);
  font-size: 0.62rem;
  letter-spacing: 0.16em;
}

.portal-scroll-cue i {
  position: relative;
  display: block;
  width: 38px;
  height: 1px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.35);
}

.portal-scroll-cue i::after {
  content: '';
  position: absolute;
  inset: 0;
  background: #b7f4ff;
  transform: translateX(-100%);
  animation: portal-cue 2.2s ease-in-out infinite;
}

.portal-avatar-frame::after {
  content: '✦';
  position: absolute;
  inset: -9px;
  border: 1px dashed #e1faff7a;
  border-radius: 50%;
  line-height: 0;
  color: #fff0ab;
  animation: orbit 26s linear infinite;
}
.portal-enter { position: relative; overflow: hidden; }
.portal-enter::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(115deg, transparent 36%, #ffffff9c, transparent 64%);
  animation: glint 6s ease-in-out infinite;
}
.dust {
  position: absolute;
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 0 8px 2px #a7eaff;
  opacity: 0.55;
  animation: drift 9s ease-in-out infinite alternate;
}
.portal-slogan span {
  display: block;
  animation: lyric-in 650ms ease-out backwards;
  animation-delay: calc(350ms + var(--line) * 360ms);
}
@keyframes lyric-in { from { opacity: 0; transform: translateY(6px); } }
@keyframes glint { 0%, 72% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
@keyframes orbit { to { transform: rotate(360deg); } }
@keyframes drift { to { transform: translate(10px,-42px); opacity: .12; } }
@media (prefers-reduced-motion: reduce) {
  .portal-slogan span, .portal-enter::after { animation: none; }
  .portal-enter::after { display: none; }
  .portal-backdrop { translate: none !important; }
}

@keyframes portal-arrive {
  from { opacity: 0.72; transform: scale(1.045); }
  to { opacity: 1; transform: scale(1.015); }
}

@keyframes portal-card-in {
  from { opacity: 0; transform: translateY(18px); }
  to { opacity: 1; transform: translateY(0); }
}

.portal-stage-lights {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
}

.stage-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(48px);
  opacity: 0.34;
  animation: orb-drift 12s ease-in-out infinite alternate;
}

.orb-1 {
  top: 12%;
  right: 12%;
  width: 240px;
  height: 240px;
  background: radial-gradient(circle, #ff9ed2, transparent 70%);
}

.orb-2 {
  bottom: 10%;
  left: 8%;
  width: 260px;
  height: 260px;
  background: radial-gradient(circle, #8be9ff, transparent 70%);
  animation-delay: -5s;
}

.stage-star {
  position: absolute;
  color: rgba(255, 245, 252, 0.78);
  filter: drop-shadow(0 0 8px rgba(183, 244, 255, 0.8));
  animation: star-twinkle 4.2s ease-in-out infinite;
}

.star-1 {
  top: 18%;
  left: 16%;
  width: 18px;
  height: 18px;
}

.star-2 {
  top: 26%;
  right: 17%;
  width: 14px;
  height: 14px;
  color: #ffcee8;
  animation-delay: 1.4s;
}

.star-3 {
  bottom: 24%;
  right: 22%;
  width: 16px;
  height: 16px;
  color: #b7f4ff;
  animation-delay: 2.6s;
}

.stage-bass {
  position: absolute;
  right: max(22px, 5vw);
  bottom: 58px;
  width: clamp(92px, 12vw, 138px);
  height: auto;
  color: rgba(255, 255, 255, 0.24);
  filter: drop-shadow(0 8px 24px rgba(159, 234, 255, 0.2));
  animation: bass-sway 7s ease-in-out infinite;
}

.portal-brand,
.portal-card,
.portal-caption,
.portal-scroll-cue {
  position: relative;
  z-index: 1;
}

.portal-brand,
.portal-caption,
.portal-scroll-cue {
  position: absolute;
}

@keyframes avatar-breathe {
  0%, 100% { box-shadow: 0 0 0 5px rgba(186, 168, 255, 0.14), 0 14px 36px rgba(7, 12, 40, 0.38); }
  50% { box-shadow: 0 0 0 11px rgba(255, 206, 232, 0.22), 0 16px 42px rgba(159, 234, 255, 0.3); }
}

@keyframes orb-drift {
  from { transform: translate3d(0, 0, 0) scale(1); }
  to { transform: translate3d(18px, -22px, 0) scale(1.08); }
}

@keyframes star-twinkle {
  0%, 100% { opacity: 0.35; transform: scale(0.86) rotate(0deg); }
  50% { opacity: 0.95; transform: scale(1.12) rotate(12deg); }
}

@keyframes bass-sway {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-8px) rotate(3deg); }
}

@keyframes portal-cue {
  0%, 100% { transform: translateX(-100%); }
  55% { transform: translateX(100%); }
}

@media (max-width: 640px) {
  .portal-page {
    padding: 96px 18px 78px;
  }

  .portal-backdrop {
    background-position: 52% center;
  }

  .portal-brand {
    top: 16px;
    left: 18px;
  }

  .portal-card {
    padding: 28px 21px;
    border-radius: 24px;
  }

  .portal-avatar-frame {
    width: 76px;
    height: 76px;
    margin-bottom: 16px;
  }

  .portal-intro {
    font-size: 0.84rem;
  }

  .portal-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .portal-enter,
  .portal-secondary {
    width: 100%;
  }

  .portal-caption {
    bottom: 17px;
    left: 18px;
    font-size: 0.56rem;
    letter-spacing: 0.08em;
  }

  .portal-scroll-cue {
    right: 18px;
    bottom: 17px;
    font-size: 0;
  }
}

@media (max-height: 720px) and (min-width: 641px) {
  .portal-page {
    padding-block: 86px 70px;
  }

  .portal-card {
    padding-block: 26px;
  }

  .portal-avatar-frame {
    width: 76px;
    height: 76px;
    margin-bottom: 13px;
  }

  .portal-slogan {
    margin-top: 14px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .portal-backdrop,
  .portal-card,
  .portal-scroll-cue i::after {
    animation: none;
  }
}
</style>
<style scoped>
@media (max-height: 760px) and (max-width: 640px) {
  .portal-page {
    padding: 82px 16px 58px;
  }

  .portal-brand {
    top: 12px;
    padding: 7px 11px 7px 8px;
  }

  .portal-card {
    padding: 21px 18px;
    border-radius: 22px;
  }

  .portal-avatar-frame {
    width: 62px;
    height: 62px;
    margin-bottom: 12px;
  }

  .portal-card h1 {
    margin-top: 8px;
    font-size: clamp(1.75rem, 8vw, 2.2rem);
  }

  .portal-role {
    margin-top: 7px;
  }

  .portal-slogan {
    margin-top: 13px;
    font-size: 0.95rem;
  }

  .portal-intro {
    margin-top: 6px;
    font-size: 0.78rem;
    line-height: 1.55;
  }

  .portal-actions {
    gap: 8px;
    margin-top: 15px;
  }

  .portal-enter,
  .portal-secondary {
    min-height: 41px;
    padding-block: 0.58rem;
  }

  .portal-links {
    margin-top: 14px;
    font-size: 0.72rem;
  }
}
</style>
<style scoped>
/* Keep the illustration visible while maintaining readable foreground text. */
.portal-card h1,
.portal-eyebrow,
.portal-role,
.portal-slogan,
.portal-intro,
.portal-links {
  text-shadow: 0 2px 9px rgba(4, 8, 24, 0.78);
}
</style>