<script setup>
import AffiliateCard from '../components/common/AffiliateCard.vue'
import { affiliateFor } from '../data/affiliate.js'
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useHead, SITE_URL, canonicalUrl } from '../composables/useHead.js'
import AppShell from '../components/common/AppShell.vue'
import PageContainer from '../components/ui/PageContainer.vue'
import { getDream, DREAM_CATEGORIES } from '../data/dreams/index.js'
import { trackEvent } from '../utils/gtag.js'
import { NEWYEAR_LABEL, isNewyearPromoSeason } from '../data/readings/newyear.js'

const showNewyear = isNewyearPromoSeason()

const route = useRoute()
const router = useRouter()

const dream = computed(() => getDream(route.params.slug))
const categoryLabel = computed(() =>
  DREAM_CATEGORIES.find(c => c.key === dream.value?.category)?.label ?? ''
)

useHead({
  title: () => dream.value ? `${dream.value.title} | Lovtaro` : '꿈해몽 사전 | Lovtaro',
  description: () => dream.value?.description ?? '',
  ogImage: () => dream.value?.ogImage ?? `${SITE_URL}/og-image.png`,
  jsonLd: () => {
    if (!dream.value) return null
    const base = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: dream.value.title,
      description: dream.value.description,
      url: canonicalUrl(`/dream/${dream.value.slug}`),
      datePublished: dream.value.createdAt,
      dateModified: dream.value.updatedAt,
      author: { '@type': 'Organization', name: 'Lovtaro', url: canonicalUrl('/') },
      publisher: { '@type': 'Organization', name: 'Lovtaro', url: canonicalUrl('/') },
      inLanguage: 'ko',
    }
    if (dream.value.ogImage) base.image = dream.value.ogImage
    return base
  },
})
</script>

<template>
  <AppShell>
    <template v-if="dream">
      <PageContainer>
        <div class="dream-detail">
          <!-- breadcrumb -->
          <nav class="dream-detail__breadcrumb" aria-label="breadcrumb">
            <span class="dream-detail__bc-item" @click="router.push('/')">홈</span>
            <span class="dream-detail__bc-sep">›</span>
            <span class="dream-detail__bc-item" @click="router.push('/dream/')">꿈해몽 사전</span>
            <span class="dream-detail__bc-sep">›</span>
            <span class="dream-detail__bc-current">{{ dream.title }}</span>
          </nav>

          <!-- header -->
          <header class="dream-detail__header">
            <div class="dream-detail__meta">
              <span class="dream-detail__category">{{ categoryLabel }}</span>
              <time class="dream-detail__date">{{ dream.updatedAt || dream.createdAt }}</time>
            </div>
            <h1 class="dream-detail__title">{{ dream.title }}</h1>
            <p class="dream-detail__desc">{{ dream.description }}</p>
          </header>

          <!-- summary (한 줄 핵심) -->
          <div v-if="dream.summary" class="dream-detail__summary">
            <p class="dream-detail__summary-text">{{ dream.summary }}</p>
          </div>

          <!-- 신년 연애운 시즌 진입 칸 (2026-11-09). 꿈해몽은 유입 64%인데 체류 36초·약 1쪽이라
               기존 중간·하단 칸(4주 클릭 약 1%)보다 위, 요약 바로 아래에 둔다. 11~2월만 노출. -->
          <router-link
            v-if="showNewyear"
            to="/reading/newyear/"
            class="dream-detail__season-cta"
            @click="trackEvent('dream_newyear_cta', { slug: dream.slug })"
          >
            <span class="dream-detail__season-cta-tag">시즌</span>
            <span class="dream-detail__season-cta-body">
              <span class="dream-detail__season-cta-title">{{ NEWYEAR_LABEL }}</span>
              <span class="dream-detail__season-cta-desc">네 계절의 카드로 보는 올해 연애 흐름</span>
            </span>
            <span class="dream-detail__season-cta-arrow" aria-hidden="true">→</span>
          </router-link>

          <!-- divider -->
          <div class="dream-detail__divider"></div>

          <!-- sections -->
          <div class="dream-detail__body">
            <template v-for="(section, i) in dream.sections" :key="i">
              <section class="dream-detail__section">
                <h2 v-if="section.heading" class="dream-detail__section-heading">{{ section.heading }}</h2>
                <div class="dream-detail__section-content" v-html="section.content"></div>
              </section>

              <!-- 본문 중간 리딩 진입점 (2026-08-21 판별 실험).
                   기존 CTA는 84% 지점이고 90% 스크롤 도달률이 72%로 전 레이어 1위인데도
                   리딩 전환은 1.1%에 그친다. 노출 부족인지 의도 불일치인지 가리기 위해
                   중간에 하나를 더 두고 이벤트명을 분리해 위치별로 측정한다. -->
              <router-link
                v-if="i === 0 && dream.relatedReadings && dream.relatedReadings.length"
                :to="dream.relatedReadings[0].path"
                class="dream-detail__inline-cta"
                @click="trackEvent('dream_inline_cta', { slug: dream.slug })"
              >
                <span class="dream-detail__inline-cta-text">꿈이 남긴 기분이 아직 선명하다면,</span>
                <span class="dream-detail__inline-cta-action">지금 내 관계는 어떤 카드일까요? →</span>
              </router-link>
            </template>
          </div>

          <!-- 제휴(2026-12-02, 꿈마다 1개씩 시험). 본문을 다 읽은 뒤 FAQ 위 -->
          <div v-if="affiliateFor('dream:' + dream.slug)" class="dream-detail__aff">
            <AffiliateCard :aff="affiliateFor('dream:' + dream.slug)" />
          </div>

          <!-- FAQ -->
          <div v-if="dream.faq && dream.faq.length" class="dream-detail__faq">
            <h2 class="dream-detail__faq-title">자주 묻는 질문</h2>
            <dl class="dream-detail__faq-list">
              <div
                v-for="(item, i) in dream.faq"
                :key="i"
                class="dream-detail__faq-item"
              >
                <dt class="dream-detail__faq-q">{{ item.question }}</dt>
                <dd class="dream-detail__faq-a">{{ item.answer }}</dd>
              </div>
            </dl>
          </div>

          <!-- related readings CTA -->
          <div v-if="dream.relatedReadings && dream.relatedReadings.length" class="dream-detail__cta">
            <p class="dream-detail__cta-label">이 꿈, 타로로 마음을 비춰볼까요</p>
            <div class="dream-detail__cta-list">
              <a
                v-for="reading in dream.relatedReadings"
                :key="reading.path"
                class="dream-detail__cta-btn"
                @click.prevent="trackEvent('dream_bottom_cta', { slug: dream.slug }); router.push(reading.path)"
                :href="reading.path"
              >{{ reading.label }}</a>
            </div>
          </div>

          <!-- related cards -->
          <div v-if="dream.relatedCards && dream.relatedCards.length" class="dream-detail__related">
            <p class="dream-detail__related-label">관련 카드</p>
            <div class="dream-detail__related-list">
              <a
                v-for="card in dream.relatedCards"
                :key="card.id"
                class="dream-detail__related-card"
                @click.prevent="router.push(`/cards/${card.id}/`)"
                :href="`/cards/${card.id}/`"
              >{{ card.name }}</a>
            </div>
          </div>

          <!-- related dreams -->
          <div v-if="dream.relatedDreams && dream.relatedDreams.length" class="dream-detail__related">
            <p class="dream-detail__related-label">관련 꿈</p>
            <div class="dream-detail__related-list">
              <a
                v-for="d in dream.relatedDreams"
                :key="d.slug"
                class="dream-detail__related-card"
                @click.prevent="router.push(`/dream/${d.slug}/`)"
                :href="`/dream/${d.slug}/`"
              >{{ d.label }}</a>
            </div>
          </div>

          <!-- back -->
          <button class="dream-detail__back" @click="router.push('/dream/')">← 꿈해몽 목록</button>
        </div>
      </PageContainer>
    </template>

    <!-- 404 -->
    <template v-else>
      <PageContainer>
        <div class="dream-detail dream-detail--404">
          <p class="dream-detail__404-msg">찾을 수 없는 꿈해몽입니다.</p>
          <button class="dream-detail__back" @click="router.push('/dream/')">← 꿈해몽 목록</button>
        </div>
      </PageContainer>
    </template>
  </AppShell>
</template>

<style scoped>
.dream-detail {
  padding: var(--lt-space-xl) var(--lt-space-md) var(--lt-space-2xl);
  max-width: 480px;
  margin: 0 auto;
}

/* breadcrumb */
.dream-detail__breadcrumb {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 0.68rem;
  color: var(--lt-text-muted);
  opacity: 0.6;
  margin-bottom: var(--lt-space-lg);
  flex-wrap: wrap;
}

.dream-detail__bc-item {
  cursor: pointer;
  transition: opacity var(--lt-transition);
}

.dream-detail__bc-item:hover {
  opacity: 0.4;
}

.dream-detail__bc-sep {
  opacity: 0.4;
}

/* header */
.dream-detail__header {
  margin-bottom: var(--lt-space-lg);
}

.dream-detail__meta {
  display: flex;
  align-items: center;
  gap: var(--lt-space-sm);
  margin-bottom: var(--lt-space-sm);
}

.dream-detail__category {
  font-size: 0.68rem;
  color: var(--lt-accent-2);
  opacity: 0.8;
  letter-spacing: 0.03em;
}

.dream-detail__date {
  font-size: 0.68rem;
  color: var(--lt-text-muted);
  opacity: 0.5;
}

.dream-detail__title {
  font-family: var(--lt-font-sans);
  font-size: 1.25rem;
  font-weight: 300;
  color: var(--lt-text-strong);
  letter-spacing: 0.02em;
  line-height: 1.45;
  margin: 0 0 var(--lt-space-sm);
}

.dream-detail__desc {
  font-size: 0.8rem;
  color: var(--lt-text-sub);
  line-height: 1.75;
  letter-spacing: 0.02em;
  margin: 0;
}

/* summary (한 줄 핵심) */
.dream-detail__summary {
  margin-top: var(--lt-space-md);
  padding: var(--lt-space-md);
  border-radius: var(--lt-radius-md);
  border: 1px solid rgba(77, 163, 255, 0.18);
  background: var(--lt-primary-light);
}

.dream-detail__summary-text {
  font-size: 0.82rem;
  color: var(--lt-text-sub);
  line-height: 1.7;
  letter-spacing: 0.01em;
  margin: 0;
}

/* divider */
.dream-detail__divider {
  height: 1px;
  background: var(--lt-border-soft);
  margin: var(--lt-space-lg) 0;
}

/* body sections */
.dream-detail__body {
  display: flex;
  flex-direction: column;
  gap: var(--lt-space-lg);
  margin-bottom: var(--lt-space-xl);
}

.dream-detail__section-heading {
  font-family: var(--lt-font-sans);
  font-size: 0.88rem;
  font-weight: 400;
  color: var(--lt-text);
  letter-spacing: 0.03em;
  margin: 0 0 var(--lt-space-sm);
  padding-bottom: var(--lt-space-xs);
  border-bottom: 1px solid var(--lt-border-soft);
}

.dream-detail__section-content {
  font-size: 0.78rem;
  color: var(--lt-text-sub);
  line-height: 1.85;
  letter-spacing: 0.02em;
}

.dream-detail__section-content :deep(p) {
  margin: 0 0 var(--lt-space-sm);
}

.dream-detail__section-content :deep(p:last-child) {
  margin: 0;
}

.dream-detail__section-content :deep(ul),
.dream-detail__section-content :deep(ol) {
  list-style: none;
  padding: 0;
  margin: var(--lt-space-sm) 0;
}

.dream-detail__section-content :deep(li) {
  padding-left: var(--lt-space-md);
  position: relative;
  margin-bottom: 4px;
}

.dream-detail__section-content :deep(li)::before {
  content: '';
  position: absolute;
  left: 0;
  top: 10px;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--lt-accent-2);
  opacity: 0.4;
}

.dream-detail__section-content :deep(strong) {
  color: var(--lt-text);
  font-weight: 400;
}

/* FAQ */
.dream-detail__aff {
  margin-bottom: var(--lt-space-xl);
}

.dream-detail__faq {
  margin-bottom: var(--lt-space-xl);
}

.dream-detail__faq-title {
  font-family: var(--lt-font-sans);
  font-size: 0.88rem;
  font-weight: 400;
  color: var(--lt-text);
  letter-spacing: 0.03em;
  margin: 0 0 var(--lt-space-sm);
  padding-bottom: var(--lt-space-xs);
  border-bottom: 1px solid var(--lt-border-soft);
}

.dream-detail__faq-list {
  display: flex;
  flex-direction: column;
  gap: var(--lt-space-md);
  margin: var(--lt-space-md) 0 0;
}

.dream-detail__faq-item {
  padding-left: var(--lt-space-md);
  border-left: 1px solid rgba(77, 163, 255, 0.2);
}

.dream-detail__faq-q {
  font-size: 0.82rem;
  font-weight: 400;
  color: var(--lt-text);
  margin: 0 0 5px;
  letter-spacing: 0.02em;
  line-height: 1.5;
}

.dream-detail__faq-a {
  font-size: 0.76rem;
  color: var(--lt-text-sub);
  line-height: 1.8;
  margin: 0;
  letter-spacing: 0.01em;
}

/* 신년 연애운 시즌 진입 칸 */
.dream-detail__season-cta {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: var(--lt-space-sm);
  padding: 14px var(--lt-space-md);
  min-height: 44px;
  border-radius: var(--lt-radius-md);
  border: 1px solid var(--lt-btn-primary-border);
  background: var(--lt-btn-primary-bg);
  text-decoration: none;
  transition: background 200ms ease, border-color 200ms ease;
}

.dream-detail__season-cta:hover {
  background: var(--lt-btn-primary-hover);
  border-color: var(--lt-btn-primary-hover-border);
}

.dream-detail__season-cta-tag {
  flex-shrink: 0;
  font-size: 0.68rem;
  font-weight: 600;
  color: var(--lt-accent);
  padding: 3px 8px;
  border: 1px solid var(--lt-accent);
  border-radius: var(--lt-radius-full);
  letter-spacing: 0.02em;
}

.dream-detail__season-cta-body {
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1;
  min-width: 0;
}

.dream-detail__season-cta-title {
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--lt-text);
  letter-spacing: 0.01em;
}

.dream-detail__season-cta-desc {
  font-size: 0.75rem;
  color: var(--lt-text-muted);
  line-height: 1.5;
}

.dream-detail__season-cta-arrow {
  flex-shrink: 0;
  color: var(--lt-text-sub);
}

/* 본문 중간 리딩 진입점 (판별 실험). 카드 상세와 같은 패턴으로 맞춘다. */
.dream-detail__inline-cta {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  margin: var(--lt-space-lg) 0;
  text-decoration: none;
  text-align: center;
}

.dream-detail__inline-cta-text {
  font-size: 0.75rem;
  color: var(--lt-text-muted);
  letter-spacing: 0.02em;
  line-height: 1.6;
}

.dream-detail__inline-cta-action {
  font-size: 0.86rem;
  font-weight: 500;
  color: var(--lt-text);
  letter-spacing: 0.02em;
  padding: 12px 22px;
  min-height: 44px;
  display: flex;
  align-items: center;
  background: var(--lt-btn-primary-bg);
  border: 1px solid var(--lt-btn-primary-border);
  border-radius: var(--lt-radius-full);
  transition: background 200ms ease, border-color 200ms ease;
}

.dream-detail__inline-cta:hover .dream-detail__inline-cta-action {
  background: var(--lt-btn-primary-hover);
  border-color: var(--lt-btn-primary-hover-border);
}

/* CTA */
.dream-detail__cta {
  margin-bottom: var(--lt-space-lg);
}

.dream-detail__cta-label,
.dream-detail__related-label {
  font-size: 0.68rem;
  color: var(--lt-text-muted);
  letter-spacing: 0.04em;
  opacity: 0.6;
  margin: 0 0 var(--lt-space-sm);
}

.dream-detail__cta-list,
.dream-detail__related-list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.dream-detail__cta-btn {
  padding: 6px 14px;
  border-radius: var(--lt-radius-full);
  border: 1px solid rgba(77, 163, 255, 0.3);
  color: var(--lt-accent-2);
  background: var(--lt-primary-light);
  font-size: 0.78rem;
  letter-spacing: 0.02em;
  cursor: pointer;
  text-decoration: none;
  transition: var(--lt-transition);
}

.dream-detail__cta-btn:hover {
  border-color: var(--lt-accent-2);
  background: rgba(77, 163, 255, 0.15);
}

/* related cards */
.dream-detail__related {
  margin-bottom: var(--lt-space-xl);
}

.dream-detail__related-card {
  padding: 4px 11px;
  border-radius: var(--lt-radius-full);
  border: 1px solid var(--lt-border-soft);
  color: var(--lt-text-muted);
  font-size: 0.72rem;
  letter-spacing: 0.02em;
  text-decoration: none;
  transition: var(--lt-transition);
}

.dream-detail__related-card:hover {
  border-color: rgba(77, 163, 255, 0.3);
  color: var(--lt-accent-2);
}

/* back */
.dream-detail__back {
  background: transparent;
  border: none;
  color: var(--lt-text-muted);
  font-size: 0.75rem;
  letter-spacing: 0.03em;
  cursor: pointer;
  padding: 0;
  opacity: 0.55;
  transition: opacity var(--lt-transition);
}

.dream-detail__back:hover {
  opacity: 0.9;
}

/* 404 */
.dream-detail--404 {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--lt-space-lg);
  padding-top: var(--lt-space-2xl);
}

.dream-detail__404-msg {
  font-size: 0.82rem;
  color: var(--lt-text-muted);
  opacity: 0.6;
  margin: 0;
}
</style>
