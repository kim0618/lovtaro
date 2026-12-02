<script setup>
import { trackEvent } from '../../utils/gtag.js'

/* 제휴 카드. 모양은 리딩 결과의 프리미엄 카드(PremiumResultCta)를 그대로 따른다(사이트에 있던
   부품을 쓰고 새 장식은 만들지 않는다). 이동은 진짜 <a href>: window.open이면 GA4 향상된
   측정이 아웃바운드 클릭을 못 본다. */
const props = defineProps({
  aff: { type: Object, required: true },
})

function track() {
  // 프로젝트 규칙(.claude/rules/analytics.md): 새 이벤트 이름 대신 cta_click + cta_id. 이탈 수는 자동 click의 linkUrl(iryan.kr 코드)로 센다
  trackEvent('cta_click', { cta_id: 'affiliate', destination: props.aff.brand, location: props.aff.key })
}
</script>

<template>
  <div class="aff">
    <a class="aff-card" :href="aff.href" target="_blank" rel="sponsored noopener" @click="track">
      <span class="aff-card__label">{{ aff.label }}</span>
      <span class="aff-card__title">{{ aff.title }}</span>
      <span class="aff-card__desc">{{ aff.desc }}</span>
      <span class="aff-card__foot">
        <span class="aff-card__meta">{{ aff.meta }}</span>
        <span class="aff-card__arrow" aria-hidden="true">&#8594;</span>
      </span>
    </a>
    <p class="aff__disc">{{ aff.disc }}</p>
  </div>
</template>

<style scoped>
.aff {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.aff-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  width: 100%;
  text-align: left;
  text-decoration: none;
  padding: var(--lt-space-md) var(--lt-space-lg);
  border-radius: var(--lt-radius-lg);
  border: 1px solid rgba(200, 169, 110, 0.22);
  background: linear-gradient(170deg, rgba(40, 33, 20, 0.45) 0%, rgba(16, 22, 41, 0.55) 100%);
  position: relative;
  overflow: hidden;
  transition: border-color 300ms ease, box-shadow 300ms ease;
}

.aff-card::before {
  content: '';
  position: absolute;
  top: -40px;
  right: -20px;
  width: 200px;
  height: 140px;
  background: radial-gradient(ellipse, rgba(200, 169, 110, 0.08) 0%, transparent 70%);
  pointer-events: none;
}

.aff-card:hover {
  border-color: rgba(200, 169, 110, 0.4);
  box-shadow: 0 0 24px rgba(200, 169, 110, 0.07);
}

.aff-card__label {
  font-size: 0.6rem;
  letter-spacing: 0.16em;
  color: rgba(200, 169, 110, 0.85);
}

.aff-card__title {
  font-family: var(--lt-font-sans);
  font-size: 1rem;
  font-weight: 500;
  color: var(--lt-text-strong);
  letter-spacing: 0.01em;
  line-height: 1.5;
}

.aff-card__desc {
  font-size: 0.82rem;
  line-height: 1.6;
  color: var(--lt-text-muted);
  margin-top: 2px;
}

.aff-card__foot {
  display: flex;
  width: 100%;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-top: var(--lt-space-xs);
}

.aff-card__meta {
  font-size: 0.74rem;
  color: rgba(200, 169, 110, 0.8);
  letter-spacing: 0.04em;
}

.aff-card__arrow {
  font-size: 0.9rem;
  color: rgba(200, 169, 110, 0.95);
  flex-shrink: 0;
  transition: transform var(--lt-transition);
}

.aff-card:hover .aff-card__arrow {
  transform: translateX(3px);
}

.aff__disc {
  margin: 0;
  font-size: 0.68rem;
  line-height: 1.5;
  color: var(--lt-text-muted);
  opacity: 0.7;
  padding: 0 4px;
}
</style>
