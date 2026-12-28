"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import ContactForm from "./ContactForm";

// instanceId/variant/heading/onSuccess는 ContactForm으로 그대로 전달 — 팝업 안 상담폼(PopupBanner formSlot)도 이 컴포넌트를 재사용
function ExtraContactFormInner({ utmValues, excludeUtmValues, offices, adminPhonesByUtm, defaultAdminPhones, contactConfig, instanceId = "top", variant, heading, onSuccess }) {
  const searchParams = useSearchParams();
  const utmSource = searchParams.get("utm_source");

  if (excludeUtmValues) {
    // excludeUtmValues에 등록된 utm_source만 제외하고 기본 노출
    if (utmSource && excludeUtmValues.includes(utmSource)) return null;
  } else {
    // extraContactFormByUtm에 등록된 utm_source로 들어온 경우에만 상담신청 폼을 추가로 노출
    if (!utmSource || !utmValues.includes(utmSource)) return null;
  }

  const officeId = searchParams.get("office");
  const officeData = offices ? (offices.find((o) => o.id === officeId) ?? offices[0]) : null;
  const adminPhones = officeData?.adminPhones ?? adminPhonesByUtm?.[utmSource] ?? defaultAdminPhones;
  const officeLabel = officeData ? `${officeData.id} (${officeData.telNumber})` : "";

  return (
    <ContactForm
      config={{ ...contactConfig, adminPhones, officeLabel }}
      instanceId={instanceId}
      variant={variant}
      heading={heading}
      onSuccess={onSuccess}
    />
  );
}

export default function ExtraContactForm(props) {
  return (
    <Suspense fallback={null}>
      <ExtraContactFormInner {...props} />
    </Suspense>
  );
}
