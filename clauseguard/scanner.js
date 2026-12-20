"use strict";

const RULES = [
  ["자동갱신", "중", /자동\s*(?:으로\s*)?(?:갱신|연장)|해지.{0,25}없(?:는|으면).{0,24}(?:갱신|연장)/i, "갱신 전 별도 안내와 간편한 갱신 거절 절차를 넣어 주세요."],
  ["위약금", "상", /위약(?:금|벌)|중도\s*해지.{0,30}(?:잔여|전액|배상)/i, "중도 해지 비용의 산정 근거와 합리적인 상한을 명시해 주세요."],
  ["저작권 전부 양도", "상", /(?:저작(?:재산)?권|지식\s*재산권).{0,38}(?:전부|일체|모든).{0,18}(?:양도|이전|귀속)|(?:모든|일체의).{0,25}(?:저작(?:재산)?권|지식\s*재산권).{0,26}(?:양도|이전|귀속)|(?:저작(?:재산)?권|지식\s*재산권).{0,25}(?:포괄\s*양도|양도\s*한다|귀속\s*된다)/i, "권리는 창작자에게 두고 필요한 이용 범위와 기간을 정해 주세요."],
  ["포괄 면책", "상", /(?:일체의|어떠한|모든).{0,30}책임.{0,20}(?:지지\s*않|없|면제)|책임을?\s*지지\s*않|면책\s*된다/i, "포괄 면책을 삭제하고 귀책사유에 따른 책임 범위를 정해 주세요."],
  ["전속 관할", "중", /전속\s*(?:합의\s*)?관할|(?:본사|본점|회사\s*소재지).{0,32}관할|관할\s*법원/i, "분쟁 관할은 관계 법령에 따르도록 수정해 주세요."],
  ["일방 변경", "상", /(?:사전\s*(?:고지|통지|동의)\s*없이|일방적(?:으로)?|재량으로).{0,45}(?:변경|수정|인상)/i, "중요 변경의 사전 통지와 불동의 시 해지권을 명시해 주세요."],
  ["환불 제한", "상", /환불.{0,22}(?:불가|불가능|하지\s*않|청구할\s*수\s*없)|청약\s*철회.{0,22}(?:불가|제한|할\s*수\s*없)/i, "환불·청약철회의 기준, 예외 및 신청 절차를 명시해 주세요."],
  ["개인정보 포괄 제공", "상", /개인\s*정보.{0,50}(?:제\s*3\s*자|계열사).{0,35}(?:제공|공유)/i, "제공받는 자, 목적, 항목과 보유기간을 명시해 주세요."],
  ["일방 해지·정지", "상", /(?:통지\s*없이|임의로|재량으로).{0,42}(?:해지|해제|정지|종료)/i, "해지·정지 사유와 사전 통지, 시정 및 이의제기 절차를 넣어 주세요."],
  ["묵시적 동의", "중", /(?:답변|이의|거부).{0,30}(?:없으면|없을\s*경우|하지\s*않으면).{0,30}(?:동의|승인).{0,14}(?:간주|본다)|동의한\s*것으로\s*(?:본다|간주)/i, "중요 조건 변경에는 별도의 명시적 동의를 받도록 해 주세요."],
  ["일방 배상·구상", "상", /모든\s*(?:손해|손실|비용).{0,35}(?:배상|부담)|무제한\s*(?:손해\s*)?배상/i, "배상 범위를 귀책과 직접 손해에 맞춰 정하고 상한을 협의해 주세요."],
  ["과도한 통지 기한", "하", /(?:24\s*시간|[1-3]\s*일|당일|즉시)\s*(?:이내|내에?)?.{0,25}(?:이의|통지|신고|서면\s*제출)/i, "기한의 시작 시점과 충분한 통지 기간을 정해 주세요."]
];

const ENGLISH_RULES = [
  ["Automatic renewal", "중", /\b(?:auto[- ]renew(?:al|s)?|automatic(?:ally)?\s+renew(?:al|s|ed)?|renew(?:s|ed)?\s+automatically)\b/i, "Could we add advance renewal notice and a simple opt-out?"],
  ["Unlimited liability", "상", /\b(?:unlimited|uncapped)\s+liability\b|\bliability\s+(?:(?:shall|will)\s+)?(?:be|is)\s+(?:unlimited|uncapped|not subject to (?:a|any) cap)\b|\bwithout (?:any |a )?(?:limit|cap) on liability\b/i, "Could we agree on a liability cap tied to the fees paid, with clearly defined exceptions?"],
  ["Work-for-hire or full IP assignment", "상", /\bwork(?:s)?[- ](?:made[- ])?for[- ]hire\b|\bassigns?\b[^.!?;]{0,65}\b(?:all (?:right|rights|intellectual property)|all intellectual property rights|all title and interest)\b|\ball (?:right, title and interest|intellectual property rights)\b[^.!?;]{0,55}\b(?:assign(?:ed|ment)|vest(?:s|ed)?)\b/i, "Could we limit the transfer to paid deliverables and reserve pre-existing tools, templates and know-how?"],
  ["Non-compete restriction", "상", /\bnon[- ]?compet(?:e|ition)\b|\b(?:may|shall|must|will)\s+not\s+(?:directly or indirectly\s+)?(?:compete|work for (?:any |a )?competitor)\b/i, "Could we remove the non-compete or limit it to specifically named conflicts and a short period?"],
  ["Unilateral termination", "상", /\bterminat(?:e|ed|es|ion)\b[^.!?;]{0,70}\b(?:at (?:any time|its sole discretion|will)|for convenience|without (?:cause|notice))\b|\bwithout (?:cause|notice)\b[^.!?;]{0,45}\bterminat(?:e|ed|es|ion)\b/i, "Could we make notice rights mutual and require payment for work performed and approved costs?"],
  ["Net-60+ payment", "중", /\bnet[\s-]*(?:[6-9]\d|\d{3,})\b|\b(?:payment|invoices?)\b[^.!?;]{0,55}\b(?:[6-9]\d|\d{3,})[-\s]+(?:calendar\s+|business\s+)?days\b/i, "Could we use net 30 from invoice receipt and pay undisputed amounts on time?"],
  ["Broad indemnity", "상", /\bindemnif(?:y|ies|ication)\b[^.!?;]{0,80}\b(?:any and all|all claims|all losses|regardless of (?:fault|cause))\b|\b(?:indemnify|defend)\b[^.!?;]{0,35}\bhold harmless\b/i, "Could we limit indemnity to defined third-party claims arising from each party’s own conduct?"],
  ["Unilateral changes", "중", /\b(?:modify|change|amend|increase)\b[^.!?;]{0,75}\b(?:without (?:prior )?notice|at (?:any time|(?:its|our) sole discretion)|unilaterally)\b|\bunilaterally\s+(?:modify|change|amend|increase)\b/i, "Could we add notice of material changes and a right to terminate before they take effect?"],
  ["Non-refundable fees", "중", /\bnon[- ]?refundable\b|\bno refunds?\b|\b(?:fees?|payments?)\b[^.!?;]{0,45}\b(?:shall|will)\s+not\s+be\s+refunded\b/i, "Could we define refund exceptions for non-delivery, breach and unused prepaid service?"],
  ["Mandatory arbitration or class waiver", "중", /\b(?:binding|mandatory)\s+arbitration\b|\bclass[- ]action\s+waiver\b|\bwaiv(?:e|es)\b[^.!?;]{0,42}\bclass (?:action|proceedings?)\b/i, "Could we discuss a mutually accessible dispute process and remove the class-action waiver?"]
];

function localScan(source) {
  const text = source.replace(/\s+/g, " ");
  return [...RULES, ...ENGLISH_RULES].flatMap(([title, level, pattern, revision], ruleIndex) => {
    const match = pattern.exec(text);
    if (!match) return [];
    const start = Math.max(0, match.index - 18);
    const end = Math.min(text.length, match.index + match[0].length + 24);
    return [{ ruleIndex, language: ruleIndex < RULES.length ? "ko" : "en", title, level, quote: text.slice(start, end), revision }];
  });
}
