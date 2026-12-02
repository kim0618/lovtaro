/**
 * 제휴(텐핑 CPS) 카드 단일 소스. 2026-12-02 크몽 프리미엄을 숨기고(data/kmong.js PREMIUM_ON)
 * 그 자리를 사주 리포트 제휴로 바꾼다. 사용자 결정: "시험 말고 더 맞는 걸로" → 자리마다
 * 주제가 가장 잘 맞는 상품 하나만 둔다(한 자리에 두 개 쌓지 않음).
 *
 * 링크 발급 기록: Downloads\claude-chrome\cpa\tenping_links5.md · tenping_links6.md
 * - 상품 URL 링크는 상품당 1개만 발급되고 이름도 못 붙인다. 같은 상품을 여러 자리에 쓰면
 *   텐핑 소문 결과에서 자리별로 나뉘지 않는다(상품별 합계로 본다).
 * - 명리마스터 year2027만 '소문 URL 추가'로 이름 붙인 링크를 여러 개 만들 수 있다(메인·링크·신년 리딩).
 *
 * 광고주 규칙(텐핑 주의사항): 공포·불안 조장 금지, "100% 적중" 같은 단정 금지, 검색광고 금지,
 * 아쿠아는 "점·예언이 아닌 자기이해 리포트"로 소개. 네이버페이 결제는 적립 안 됨
 * (명리마스터 결제수단엔 네이버페이 없음: 카드·카카오페이·토스페이·PayPal, 12/2 코드 확인).
 * 결제 흐름(12/2 실측): 명리마스터는 결제 전 카카오 로그인 필수, 아쿠아는 로그인 없음.
 */

const COMMON = {
  label: '광고 · 사주 리포트',
  meta: '새 창에서 열려요',
  disc: '결제 시 러브타로가 텐핑을 통해 수수료를 받습니다.',
}

/** 상품. href가 비어 있으면 그 상품을 쓰는 자리는 카드를 그리지 않는다. */
const P = {
  // 명리마스터(28%, 클릭 후 14일, 19,900원~)
  mrReunion: {
    brand: '명리마스터',
    title: '다시 만날 흐름, 사주로도 확인해 보세요',
    desc: '명리마스터 재회운 리포트. 재회 가능성과 연락이 오갈 시기를 생년월일로 풀어 줘요.',
    href: 'https://iryan.kr/t8hg1614xx',
  },
  mrHeart: {
    brand: '명리마스터',
    title: '그 사람 마음, 사주로도 비춰 보기',
    desc: '명리마스터 그 사람 속마음 리포트. 사주로 상대의 마음 흐름을 풀어 줘요.',
    href: 'https://iryan.kr/t8hg162kdi',
  },
  mrDream: {
    brand: '명리마스터',
    title: '꿈풀이, 내 사주로 한 번 더 읽어 보기',
    desc: '명리마스터 꿈해몽. 꿈 내용을 내 사주와 함께 풀어 주는 리포트예요.',
    href: 'https://iryan.kr/t8hg162kdh',
  },
  mrMarriage: {
    brand: '명리마스터',
    title: '결혼 흐름, 사주로 정리해 보기',
    desc: '명리마스터 결혼운 리포트. 결혼과 오래 갈 관계의 흐름을 사주로 풀어 줘요.',
    href: 'https://iryan.kr/t8hg18x2xm',
  },
  // 아쿠아 사주(27%, 클릭 후 30일, 로그인 없이 결제)
  aqLove: {
    brand: '아쿠아 사주',
    title: '내 연애 흐름, 사주로 정리해 보기',
    desc: '아쿠아 애정운 리포트. 연애 성향과 인연이 들어오는 흐름을 생년월일로 풀어 줘요. 특정 상대가 없어도 돼요.',
    href: 'https://iryan.kr/t8hg18x2xo',
  },
  aqEros: {
    brand: '아쿠아 사주',
    title: '두 사람 궁합, 사주로 깊이 보기',
    desc: '아쿠아 에로스 리포트. 두 사람의 생년월일로 궁합과 관계 흐름을 풀어 줘요.',
    href: 'https://iryan.kr/t8hg18x2xp',
  },
}

// 명리마스터 2027 정미년 운세: 자리마다 이름 붙인 링크(소문 URL 추가)
const year2027 = (href) => ({
  brand: '명리마스터',
  title: '2027 사주로 보는 올해 흐름',
  desc: '명리마스터 정미년 운세',
  href,
})
const Y = {
  home: year2027('https://iryan.kr/t8hg162cno'),
  link: year2027('https://iryan.kr/t8hg162kdk'),
  newyear: {
    ...year2027('https://iryan.kr/t8hg18yane'),
    desc: '명리마스터 정미년 운세 리포트. 2027년 열두 달 흐름을 사주로 미리 봐요.',
  },
}

/** 리딩 결과(PremiumResultCta 자리). 키 = 각 리딩 페이지의 reading-type */
const READING = {
  '재회 가능성': P.mrReunion,
  '상대방 속마음': P.mrHeart,
  '연락 올까': P.mrHeart,
  '궁합 타로': P.aqEros,
  '러브타로': P.aqEros, // 나·상대·관계 세 장 → 두 사람 관계 리포트
  'Yes/No 타로': P.aqLove,
  '3장 리딩': P.aqLove,
  '오늘의 연애 카드': P.aqLove,
  '신년 연애운': Y.newyear,
}

/** 꿈 slug → 상품. 목록에 없는 꿈은 명리마스터 꿈해몽 */
const DREAM_REUNION = ['ex-lover', 'breakup', 'reconcile-dream', 'reunion-dream', 'first-love-dream']
const DREAM_HEART = ['crush', 'confession-dream', 'rejection-dream', 'jealousy-dream', 'cheating-dream',
  'boyfriend-dream', 'call-dream', 'message-dream', 'letter-dream', 'name-call-dream']
const DREAM_LOVE = ['blind-date-dream', 'date-dream', 'kiss', 'hug-dream', 'holding-hands-dream', 'gift-dream',
  'celebrity', 'stranger-dream', 'meal-dream', 'pregnancy']
const DREAM_MARRIAGE = ['proposal-dream', 'ring-dream', 'wedding', 'wedding-guest-dream', 'parents-opposition-dream', 'divorce-dream']
function dreamProduct(slug) {
  if (DREAM_REUNION.includes(slug)) return P.mrReunion
  if (DREAM_HEART.includes(slug)) return P.mrHeart
  if (DREAM_LOVE.includes(slug)) return P.aqLove
  if (DREAM_MARRIAGE.includes(slug)) return P.mrMarriage
  return P.mrDream
}

/** 가이드 slug → 상품. 목록에 없는 가이드(카드 의미·입문 등)는 아쿠아 애정운 */
const GUIDE = {
  'reconciliation-timing-tarot': P.mrReunion,
  'reunion-tarot-cards': P.mrReunion,
  'breakup-healing-tarot': P.mrReunion,
  'crush-mind-tarot': P.mrHeart,
  'contact-timing-tarot': P.mrHeart,
  'triangle-relationship-tarot': P.mrHeart,
  'infidelity-suspicion-tarot': P.mrHeart,
  'push-pull-timing-tarot': P.mrHeart,
  'marriage-timing-tarot': P.mrMarriage,
}

function resolve(key) {
  const i = key.indexOf(':')
  const kind = i < 0 ? key : key.slice(0, i)
  const id = i < 0 ? '' : key.slice(i + 1)
  if (kind === 'reading') return READING[id]
  if (kind === 'dream') return dreamProduct(id)
  if (kind === 'guide') return GUIDE[id] || P.aqLove
  if (kind === 'card') return P.aqLove // 카드 상세 78장: 일반 연애 → 아쿠아 애정운
  if (kind === 'home') return Y.home
  if (kind === 'link') return Y.link
  return null
}

export function affiliateFor(key) {
  const a = resolve(key)
  return a && a.href ? { key, ...COMMON, ...a } : null
}
