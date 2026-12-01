/**
 * 광고비 신청 페이지 현장 등록부 — 분양 랜딩(siteRegistry.js)과는 별개.
 * 새 현장: data/adfund/[slug].js 만들고 아래 배열에 추가.
 */
import hyangnamGroveSwitzen from "./hyangnam-grove-switzen";

const adfundSites = [hyangnamGroveSwitzen];

export const getAdfundSite = (slug) => adfundSites.find((s) => s.slug === slug) ?? null;
export const getAdfundSlugs = () => adfundSites.map((s) => s.slug);

export default adfundSites;
