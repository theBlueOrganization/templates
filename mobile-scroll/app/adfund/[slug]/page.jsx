import { notFound } from "next/navigation";
import { getAdfundSite, getAdfundSlugs } from "../../../data/adfund";
import AdfundApplyForm from "../../../components/adfund/AdfundApplyForm";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAdfundSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const site = getAdfundSite(slug);
  if (!site) return {};
  const title = `${site.projectName} 광고비 신청`;
  const description = `${site.projectName} 광고비 지원 신청 페이지`;
  return {
    title,
    description,
    robots: { index: false, follow: false },
    openGraph: { title, description },
  };
}

export default async function AdfundApplyPage({ params }) {
  const { slug } = await params;
  const site = getAdfundSite(slug);
  if (!site) notFound();
  return <AdfundApplyForm site={site} />;
}
