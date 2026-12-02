<script setup>
import { useHead, SITE_URL } from '../composables/useHead.js'
import { PRICE_FROM, PREMIUM_ON } from '../data/kmong.js'
import { affiliateFor } from '../data/affiliate.js'

const affHome = affiliateFor('home')
import { NEWYEAR_LABEL } from '../data/readings/newyear.js'
import AppShell from '../components/common/AppShell.vue'

useHead({
  title: 'Lovtaro | 무료 연애 타로 - 감정의 흐름을 읽는 타로',
  description: '무료 연애 타로 리딩. 상대방 속마음, 재회 가능성, 연락 올까 타로, 러브타로 스프레드까지. 관계의 결을 깊고 조용하게 해석하는 무료 연애 타로, Lovtaro.',
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Lovtaro',
    alternateName: '러브타로',
    url: `${SITE_URL}/`,
    description: '무료 연애 타로 리딩. 상대방 속마음, 재회 가능성, 연락 올까 타로, 러브타로 스프레드까지.',
    applicationCategory: 'EntertainmentApplication',
    operatingSystem: 'All',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'KRW' },
    inLanguage: 'ko',
  },
})
import PageContainer from '../components/ui/PageContainer.vue'
import SectionBlock from '../components/ui/SectionBlock.vue'
import HeroSection from '../components/home/HeroSection.vue'
import TarotMenuGrid from '../components/home/TarotMenuGrid.vue'
import BottomNavSection from '../components/home/BottomNavSection.vue'
import TrustNoticeBlock from '../components/home/TrustNoticeBlock.vue'

const readingItems = [
  // 프리미엄이 꺼진 동안 그 자리에 제휴 한 줄(2026-12-02)
  !PREMIUM_ON && affHome && { title: affHome.title, description: affHome.desc, to: affHome.href, href: affHome.href, affKey: 'home', tag: '광고' },
  PREMIUM_ON && {
    title: '1:1 편지 리딩',
    description: `사연을 카드 3장으로 풀어 편지로 · ${PRICE_FROM}`,
    to: '/premium/',
    tag: '프리미엄',
    premium: true,
  },
  {
    title: NEWYEAR_LABEL,
    description: '1~3월부터 10~12월까지, 네 계절의 카드로 올해 연애 흐름을 읽어봅니다.',
    to: '/reading/newyear/',
    tag: '시즌',
    featured: true,
  },
  {
    title: '연애 심리테스트',
    description: '연애 스타일, MBTI 연애, 이상형까지. 나를 닮은 타로 유형을 찾아봐요.',
    to: '/test/',
    tag: 'NEW',
    featured: true,
  },
  {
    title: '상대방 속마음 타로',
    description: '그 사람의 마음이 어디에 머물고 있는지 읽어봅니다.',
    to: '/reading/mind/',
    tag: '인기',
    featured: true,
  },
  {
    title: 'Yes/No 타로',
    description: '지금 궁금한 것에 대해 카드가 답을 건넵니다.',
    to: '/reading/yesno/',
    tag: '',
    featured: true,
  },
  {
    title: '궁합 타로',
    description: '두 사람의 에너지가 만들어내는 케미를 읽어봅니다.',
    to: '/reading/compatibility/',
    tag: '',
    featured: true,
  },
  {
    title: '3장 리딩',
    description: '과거, 현재, 미래 세 장의 흐름으로 관계를 깊이 살펴봅니다.',
    to: '/reading/3cards/',
    tag: '스프레드',
    featured: true,
  },
  {
    title: '재회 가능성 타로',
    description: '다시 만날 수 있는 흐름인지 조용히 살펴봅니다.',
    to: '/reading/reunion/',
    tag: '',
    featured: false,
  },
  {
    title: '연락 올까 타로',
    description: '연락의 기류가 흐르고 있는지 카드로 비춰봅니다.',
    to: '/reading/contact/',
    tag: '',
    featured: false,
  },
].filter(Boolean)
</script>

<template>
  <AppShell>
    <PageContainer>
      <HeroSection />

      <SectionBlock spacing="md">
        <TarotMenuGrid :items="readingItems" />
      </SectionBlock>

      <SectionBlock spacing="md">
        <BottomNavSection />
      </SectionBlock>

      <SectionBlock spacing="md">
        <TrustNoticeBlock />
      </SectionBlock>
    </PageContainer>
  </AppShell>
</template>

<style scoped>
</style>
