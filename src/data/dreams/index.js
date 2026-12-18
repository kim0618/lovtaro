/**
 * 꿈해몽 사전 데이터 배열 - 단일 소스
 * 새 글 추가 시: 1) 개별 파일 src/data/dreams/{slug}.js 생성 (가이드와 동일 스키마)
 *               2) 이 배열에 import + 등록
 *               3) public/sitemap.xml에 /dream/{slug}/ URL 추가
 * prerender.mjs는 이 배열을 직접 import해 /dream/{slug} 라우트를 자동 생성한다.
 *
 * 포지셔닝: 범용 꿈해몽이 아니라 "연애+꿈 롱테일" 니치.
 * 전통 해몽(근거) 위에 러브타로의 연애 각도(브랜드)를 얹고, 가능성의 언어로 쓴다.
 */

import eagleDream from './eagle-dream.js'
import hittingDream from './hitting-dream.js'
import hurtDream from './hurt-dream.js'
import corpseDream from './corpse-dream.js'
import urineDream from './urine-dream.js'
import crowDream from './crow-dream.js'
import beeDream from './bee-dream.js'
import hairWashingDream from './hair-washing-dream.js'
import crocodileDream from './crocodile-dream.js'
import cleaningDream from './cleaning-dream.js'
import deceasedMotherDream from './deceased-mother-dream.js'
import hairFallingDream from './hair-falling-dream.js'
import frogDream from './frog-dream.js'
import shotStabbedDream from './shot-stabbed-dream.js'
import vomitingDream from './vomiting-dream.js'
import coworkerDream from './coworker-dream.js'
import swimmingDream from './swimming-dream.js'
import lostThingsDream from './lost-things-dream.js'
import nakedDream from './naked-dream.js'
import lionDream from './lion-dream.js'
import horseDream from './horse-dream.js'
import cowDream from './cow-dream.js'
import whaleDream from './whale-dream.js'
import rabbitDream from './rabbit-dream.js'
import bearDream from './bear-dream.js'
import lateDream from './late-dream.js'
import thiefDream from './thief-dream.js'
import killingDream from './killing-dream.js'
import mouseDream from './mouse-dream.js'
import turtleDream from './turtle-dream.js'
import fallingDream from './falling-dream.js'
import watchDream from './watch-dream.js'
import foxDream from './fox-dream.js'
import callDream from './call-dream.js'
import photoDream from './photo-dream.js'
import missedBusDream from './missed-bus-dream.js'
import insectDream from './insect-dream.js'
import walletDream from './wallet-dream.js'
import eggDream from './egg-dream.js'
import tigerDream from './tiger-dream.js'
import moneyDream from './money-dream.js'
import dragonDream from './dragon-dream.js'
import funeralDream from './funeral-dream.js'
import pigDream from './pig-dream.js'
import clothesDream from './clothes-dream.js'
import makeupDream from './makeup-dream.js'
import lostWayDream from './lost-way-dream.js'
import birdDream from './bird-dream.js'
import starDream from './star-dream.js'
import haircutDream from './haircut-dream.js'
import seaDream from './sea-dream.js'
import flowerDream from './flower-dream.js'
import fireDream from './fire-dream.js'
import travelDream from './travel-dream.js'
import houseDream from './house-dream.js'
import reconcileDream from './reconcile-dream.js'
import chaseDream from './chase-dream.js'
import rejectionDream from './rejection-dream.js'
import catDream from './cat-dream.js'
import rainDream from './rain-dream.js'
import flyingDream from './flying-dream.js'
import dogDream from './dog-dream.js'
import proposalDream from './proposal-dream.js'
import dateDream from './date-dream.js'
import giftDream from './gift-dream.js'
import jealousyDream from './jealousy-dream.js'
import messageDream from './message-dream.js'
import movingDream from './moving-dream.js'
import holdingHandsDream from './holding-hands-dream.js'
import strangerDream from './stranger-dream.js'
import hugDream from './hug-dream.js'
import confessionDream from './confession-dream.js'
import reunionDream from './reunion-dream.js'
import fightDream from './fight-dream.js'
import cheatingDream from './cheating-dream.js'
import water from './water.js'
import teethFalling from './teeth-falling.js'
import feces from './feces.js'
import celebrity from './celebrity.js'
import snake from './snake.js'
import deathDream from './death-dream.js'
import oldFriend from './old-friend.js'
import breakup from './breakup.js'
import crying from './crying.js'
import wedding from './wedding.js'
import pregnancy from './pregnancy.js'
import exLover from './ex-lover.js'
import crush from './crush.js'
import kiss from './kiss.js'
import moonDream from './moon-dream.js'
import ringDream from './ring-dream.js'
import firstLoveDream from './first-love-dream.js'
import letterDream from './letter-dream.js'
import divorceDream from './divorce-dream.js'
import spiderDream from './spider-dream.js'
import mirrorDream from './mirror-dream.js'
import mealDream from './meal-dream.js'
import fishDream from './fish-dream.js'
import blindDateDream from './blind-date-dream.js'
import umbrellaDream from './umbrella-dream.js'
import butterflyDream from './butterfly-dream.js'
import rainbowDream from './rainbow-dream.js'
import nameCallDream from './name-call-dream.js'
import keyDream from './key-dream.js'
import shoesDream from './shoes-dream.js'
import weddingGuestDream from './wedding-guest-dream.js'
import parentsOppositionDream from './parents-opposition-dream.js'
import bridgeDream from './bridge-dream.js'
import snowDream from './snow-dream.js'
import bathDream from './bath-dream.js'
import drinkingDream from './drinking-dream.js'
import givingBirthDream from './giving-birth-dream.js'
import accidentDream from './accident-dream.js'
import drivingDream from './driving-dream.js'
import earthquakeDream from './earthquake-dream.js'
import stairsDream from './stairs-dream.js'
import militaryDream from './military-dream.js'
import deceasedDream from './deceased-dream.js'
import ghostDream from './ghost-dream.js'
import boyfriendDream from './boyfriend-dream.js'
import trappedDream from './trapped-dream.js'
import motherDream from './mother-dream.js'

const dreams = [
  eagleDream,
  hittingDream,
  hurtDream,
  corpseDream,
  urineDream,
  crowDream,
  beeDream,
  hairWashingDream,
  crocodileDream,
  cleaningDream,
  deceasedMotherDream,
  hairFallingDream,
  vomitingDream,
  coworkerDream,
  lostThingsDream,
  swimmingDream,
  nakedDream,
  frogDream,
  shotStabbedDream,
  lionDream,
  horseDream,
  cowDream,
  whaleDream,
  rabbitDream,
  bearDream,
  lateDream,
  thiefDream,
  motherDream,
  killingDream,
  mouseDream,
  trappedDream,
  boyfriendDream,
  ghostDream,
  deceasedDream,
  fallingDream,
  turtleDream,
  watchDream,
  foxDream,
  callDream,
  photoDream,
  missedBusDream,
  insectDream,
  walletDream,
  eggDream,
  tigerDream,
  moneyDream,
  dragonDream,
  funeralDream,
  pigDream,
  clothesDream,
  makeupDream,
  lostWayDream,
  birdDream,
  militaryDream,
  stairsDream,
  earthquakeDream,
  drivingDream,
  accidentDream,
  givingBirthDream,
  drinkingDream,
  bathDream,
  snowDream,
  bridgeDream,
  parentsOppositionDream,
  weddingGuestDream,
  shoesDream,
  keyDream,
  nameCallDream,
  starDream,
  rainbowDream,
  butterflyDream,
  umbrellaDream,
  blindDateDream,
  fishDream,
  mealDream,
  mirrorDream,
  spiderDream,
  divorceDream,
  letterDream,
  firstLoveDream,
  ringDream,
  haircutDream,
  seaDream,
  flowerDream,
  moonDream,
  fireDream,
  travelDream,
  houseDream,
  reconcileDream,
  chaseDream,
  rejectionDream,
  catDream,
  rainDream,
  flyingDream,
  dogDream,
  proposalDream,
  dateDream,
  giftDream,
  jealousyDream,
  messageDream,
  movingDream,
  holdingHandsDream,
  strangerDream,
  hugDream,
  confessionDream,
  reunionDream,
  fightDream,
  cheatingDream,
  water,
  teethFalling,
  feces,
  celebrity,
  snake,
  deathDream,
  oldFriend,
  breakup,
  crying,
  wedding,
  pregnancy,
  exLover,
  crush,
  kiss,
]

export default dreams

export function getDream(slug) {
  return dreams.find(d => d.slug === slug) || null
}

export function getDreamsByCategory(category) {
  return dreams.filter(d => d.category === category)
}

export function getAllDreams() {
  return dreams
}

/**
 * 카테고리 정의
 * person: 인물 꿈 (전 애인, 좋아하는 사람, 옛 친구 등)
 * situation: 상황·행동 꿈 (키스, 결혼, 이별, 우는 꿈 등)
 * symbol: 상징 꿈 (뱀, 물, 이빨 등 - 연애 각도로 풀이)
 */
export const DREAM_CATEGORIES = [
  { key: 'person', label: '인물' },
  { key: 'situation', label: '상황·행동' },
  { key: 'symbol', label: '상징' },
]
