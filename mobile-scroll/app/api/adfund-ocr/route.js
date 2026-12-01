import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";
import { NextResponse } from "next/server";

/**
 * 광고비 신청 서류 자동 판독 — POST /api/adfund-ocr
 * body: { kind: "quote" | "biz" | "bank", type: MIME, data: base64 }
 * 신청 페이지(app/adfund/[slug])가 파일을 올리는 즉시 호출해서 빈 칸을 채움.
 * 판독 결과는 화면 입력값으로만 쓰이고 저장하지 않음(저장은 Apps Script 접수 시).
 *
 * 환경변수: ANTHROPIC_API_KEY
 */

export const runtime = "nodejs";
export const maxDuration = 60;

// Vercel 함수 요청 본문 한도(4.5MB) 안쪽 — 이미지는 브라우저에서 줄여서 보냄
const MAX_B64 = 4_200_000;
const IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/gif", "image/webp"]);

const str = (d) => z.string().describe(d);

const SPECS = {
  quote: {
    label: "견적서",
    schema: z.object({
      vendor_name: str("견적서를 발행한 업체(공급자) 상호. 없으면 빈 문자열"),
      supply_amount: z.number().int().describe("공급가액 합계(부가세 제외, 원 단위 정수). 알 수 없으면 0"),
      total_amount: z.number().int().describe("부가세 포함 합계 금액(원 단위 정수). 알 수 없으면 0"),
    }),
  },
  biz: {
    label: "사업자등록증",
    schema: z.object({
      company_name: str("상호(법인명). 없으면 빈 문자열"),
      ceo: str("대표자 성명. 없으면 빈 문자열"),
      biz_no: str("사업자등록번호 숫자 10자리(하이픈 없이). 없으면 빈 문자열"),
    }),
  },
  bank: {
    label: "통장사본",
    schema: z.object({
      bank_name: str("은행명(예: 국민은행, 신한은행). 없으면 빈 문자열"),
      account_holder: str("예금주. 없으면 빈 문자열"),
      account_number: str("계좌번호(숫자와 하이픈만, 표기된 그대로). 없으면 빈 문자열"),
    }),
  },
};

const client = new Anthropic();

export async function POST(req) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json({ ok: false, error: "자동 입력이 아직 설정되지 않았어요" }, { status: 503 });
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "잘못된 요청이에요" }, { status: 400 });
  }
  const { kind, type, data } = body ?? {};
  const spec = SPECS[kind];
  const isPdf = type === "application/pdf";
  if (!spec || typeof data !== "string" || !data || (!isPdf && !IMAGE_TYPES.has(type))) {
    return NextResponse.json({ ok: false, error: "읽을 수 없는 파일이에요" }, { status: 400 });
  }
  if (data.length > MAX_B64) {
    return NextResponse.json({ ok: false, error: "파일이 커서 자동으로 읽지 못했어요. 직접 입력해 주세요" }, { status: 413 });
  }

  const fileBlock = isPdf
    ? { type: "document", source: { type: "base64", media_type: "application/pdf", data } }
    : { type: "image", source: { type: "base64", media_type: type, data } };

  try {
    const response = await client.beta.messages.parse({
      model: "claude-opus-5-5",
      max_tokens: 4000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: { effort: "low", format: betaZodOutputFormat(spec.schema) },
      messages: [
        {
          role: "user",
          content: [
            fileBlock,
            {
              type: "text",
              text: `이 파일은 광고비 신청에 첨부된 한국 ${spec.label}입니다. 문서에 적힌 값을 그대로 옮겨 적어 주세요. 문서에서 확인되지 않는 값은 추측하지 말고 빈 값(문자열은 "", 숫자는 0)으로 두세요. ${spec.label}가 아닌 문서라면 모든 값을 빈 값으로 두세요.`,
            },
          ],
        },
      ],
    });

    if (response.stop_reason === "refusal" || !response.parsed_output) {
      return NextResponse.json({ ok: false, error: "서류를 읽지 못했어요. 직접 입력해 주세요" }, { status: 422 });
    }
    return NextResponse.json({ ok: true, kind, fields: response.parsed_output });
  } catch (e) {
    if (e instanceof Anthropic.RateLimitError) {
      return NextResponse.json({ ok: false, error: "요청이 많아요. 잠시 후 다시 올려 주세요" }, { status: 429 });
    }
    if (e instanceof Anthropic.APIError) {
      console.error("[adfund-ocr] API error", e.status, e.message);
      return NextResponse.json({ ok: false, error: "서류를 읽지 못했어요. 직접 입력해 주세요" }, { status: 502 });
    }
    console.error("[adfund-ocr]", e);
    return NextResponse.json({ ok: false, error: "서류를 읽지 못했어요. 직접 입력해 주세요" }, { status: 500 });
  }
}
