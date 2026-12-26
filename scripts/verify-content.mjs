import fs from "node:fs";
import path from "node:path";

const contentPath = path.resolve("src/content/site-content.json");
const content = JSON.parse(fs.readFileSync(contentPath, "utf8"));
content.ja = JSON.parse(fs.readFileSync(path.resolve("src/content/site-content.ja.json"), "utf8"));
const errors = [];
const requiredLocales = ["zh-Hant", "en", "ja"];
const requiredSlugs = ["managed-security", "fab-intelligence", "healthcare-resilience"];
const requiredAgentModuleIds = ["assess", "validate", "gate", "lens"];
const requiredAgentNavIds = ["agent-challenges", "agent-products", "agent-workflow", "agent-boundaries"];
const requiredProductFamilyIds = ["agent-assurance", "security-operations", "validation-evidence"];
const requiredCommercialJourneyIds = ["scope", "evidence", "next-step"];
const requiredCaseIds = ["regional-hospital-edr", "semiconductor-ot-energy", "smb-supply-chain"];
const requiredNdrDownloads = ["datasheet-zh-hant", "datasheet-en", "catalog-zh-hant"];
const requiredCultureValueIds = ["integrity", "commitment", "innovation", "customer-trust"];
const requiredFintechServiceIds = ["code-review", "ai-red-team", "defensive-ai", "team-enablement"];
const requiredFintechOperationsIds = ["existing-signals", "evidence-led-cases", "human-led-response"];
const requiredFintechWorkflowIds = ["intake", "govern", "correlate", "respond", "report"];
const requiredFintechEvidenceIds = ["observed", "inferred", "unknown"];
const requiredFintechAiCheckIds = ["authorization", "untrusted-content", "tool-boundaries", "handoff"];
const requiredFintechFirstScopeIds = ["system", "environment", "owners"];
const requiredFintechStepIds = ["scope", "baseline", "validate", "retest"];
const requiredFintechPhoto = "/events/fintech-taipei-2026/sensel-demo-conversation.jpg";
const requiredFintechEventImages = [
  "/events/fintech-taipei-2026/booth-conversation.jpg",
  "/events/fintech-taipei-2026/sensel-demo-conversation.jpg",
  "/events/fintech-taipei-2026/booth-security-demo.jpg",
  "/events/fintech-taipei-2026/fintechspace-group-photo.jpg",
];
const ericLinkedin = "https://www.linkedin.com/in/ching-hao-mao-25051a80/";
const forbiddenPublicNames = ["童綜合", "光田", "美光", "鼎新", "Micron", "Tungs", "Kuang Tien"];
const forbiddenUnapprovedClaims = ["1,000", "1000 endpoints", "千台 EDR", "1,700", "10,207", "6.04%", "33 days", "33 天"];
const allowedMaturity = new Set(["open-source-mvp", "public-research-artifact", "research-preview", "lab-baseline"]);
const allowedAgentMaturity = new Set(["available-service", "design-partner", "closed-beta-roadmap", "research-option"]);
const allowedCaseEvidenceStatus = new Set(["delivery-pattern", "poc-evidence-model", "service-blueprint"]);
const approvedPublicHost = "github.com";
const approvedPublicPathPrefix = "/AvocadoAI-Lab/";

for (const locale of requiredLocales) {
  const site = content[locale];
  if (!site) {
    errors.push(`Missing locale: ${locale}`);
    continue;
  }

  const slugs = site.solutions?.map((solution) => solution.slug) ?? [];
  for (const slug of requiredSlugs) {
    if (!slugs.includes(slug)) errors.push(`${locale}: missing solution ${slug}`);
  }

  const founderIds = site.foundersSection?.people?.map((person) => person.id) ?? [];
  for (const id of ["rain-chung", "eric-mao"]) {
    if (!founderIds.includes(id)) errors.push(`${locale}: missing founder ${id}`);
  }
  if (site.foundersSection?.people?.find(({ id }) => id === "eric-mao")?.linkedin !== ericLinkedin) {
    errors.push(`${locale}: missing Eric Mao LinkedIn profile`);
  }
  if ("customerLogin" in (site.navigation ?? {})) errors.push(`${locale}: public navigation must not expose customer login`);

  const culture = site.culturePage;
  if (!culture?.title || !culture.summary || !culture.valuesEyebrow || !culture.valuesTitle || !culture.philosophyEyebrow ||
      !culture.philosophyTitle || !culture.philosophyStatement || !culture.philosophyDetail ||
      !culture.closingStatement || culture.cta?.href !== "/contact" || culture.foundersLink?.href !== "/company/founders") {
    errors.push(`${locale}: incomplete corporate culture page`);
  }
  if ((culture?.summary?.length ?? 0) > 155) errors.push(`${locale}: corporate culture meta description is longer than 155 characters`);
  const cultureValues = culture?.values ?? [];
  if (JSON.stringify(cultureValues.map(({ id }) => id)) !== JSON.stringify(requiredCultureValueIds)) {
    errors.push(`${locale}: corporate culture value ids or order differ from the required set`);
  }
  for (const value of cultureValues) {
    if (!value.title || !value.description) errors.push(`${locale}: incomplete corporate culture value ${value.id}`);
  }
  if (!site.navigation?.items?.some(({ href }) => href === "/company/culture") ||
      !site.footer?.links?.some(({ href }) => href === "/company/culture") ||
      !site.footer?.links?.some(({ href }) => href === "/company/founders")) {
    errors.push(`${locale}: company navigation must include culture and retain the founders footer link`);
  }

  const fintech = site.fintechAssurancePage;
  if (!fintech?.title || !fintech.summary || !fintech.homeTitle || !fintech.homeSummary || !fintech.serviceTitle ||
      !fintech.serviceDeliverablesLabel || !fintech.serviceChoiceNote ||
      !fintech.operationsTitle || !fintech.operationsSummary || !fintech.aiValidationNote ||
      !fintech.workflowEyebrow || !fintech.workflowTitle || !fintech.workflowSummary || !fintech.workflowCaption ||
      !fintech.evidenceStatesTitle || !fintech.guardianAssistTitle || !fintech.guardianAssistSummary ||
      !fintech.aiChecksEyebrow || !fintech.aiChecksTitle || !fintech.aiChecksSummary || !fintech.aiChecksCaption ||
      !fintech.firstScopeTitle || !fintech.firstScopeSummary ||
      !fintech.processTitle || !fintech.outputsTitle || fintech.outputs?.length !== 4 ||
      !fintech.boundaryNote || fintech.cta?.href !== "/contact" || fintech.platformLink?.href !== "/platform") {
    errors.push(`${locale}: incomplete FinTech AI Security Assurance page`);
  }
  if ((fintech?.summary?.length ?? 0) > 155) errors.push(`${locale}: FinTech assurance meta description is longer than 155 characters`);
  for (const [items, requiredIds, label] of [
    [fintech?.services ?? [], requiredFintechServiceIds, "service"],
    [fintech?.operationsItems ?? [], requiredFintechOperationsIds, "financial operations item"],
    [fintech?.workflowSteps ?? [], requiredFintechWorkflowIds, "workflow step"],
    [fintech?.evidenceStates ?? [], requiredFintechEvidenceIds, "evidence state"],
    [fintech?.aiChecks ?? [], requiredFintechAiCheckIds, "AI test area"],
    [fintech?.firstScopeInputs ?? [], requiredFintechFirstScopeIds, "first-scope input"],
    [fintech?.steps ?? [], requiredFintechStepIds, "delivery step"],
  ]) {
    if (JSON.stringify(items.map(({ id }) => id)) !== JSON.stringify(requiredIds)) {
      errors.push(`${locale}: FinTech assurance ${label} ids or order differ from the required set`);
    }
    for (const item of items) {
      if (!item.title || !item.description) errors.push(`${locale}: incomplete FinTech assurance ${label} ${item.id}`);
    }
  }
  for (const service of fintech?.services ?? []) {
    if (service.deliverables?.length !== 3 || service.deliverables.some((item) => !item.trim())) {
      errors.push(`${locale}: service ${service.id} requires three clear deliverables`);
    }
  }
  if (fintech?.eventPhoto?.src !== requiredFintechPhoto || fintech.eventPhoto.href !== "/resources" ||
      !fintech.eventPhoto.alt || !fintech.eventPhoto.caption || !fintech.eventPhoto.linkLabel ||
      !fs.existsSync(path.resolve("public", requiredFintechPhoto.slice(1)))) {
    errors.push(`${locale}: FinTech service event photo is incomplete or missing`);
  }
  if (!site.footer?.links?.some(({ href }) => href === "/services/fintech-ai-security-assurance")) {
    errors.push(`${locale}: footer must link to FinTech AI Security Assurance`);
  }

  if (!site.meta?.title || !site.meta?.description) errors.push(`${locale}: missing metadata`);
  if (!site.hero?.primaryCta?.href) errors.push(`${locale}: missing hero CTA`);
  if (site.hero?.visualInputs?.length !== 6) errors.push(`${locale}: hero must declare six visual inputs`);
  if (!site.hero?.guardianLabel || !site.hero.guardianSummary) errors.push(`${locale}: missing Guardian brand copy`);
  if (site.hero?.primaryCta?.href !== "/contact" || !site.hero.primaryCta.label ||
      site.hero?.secondaryCta?.href !== "/platform" || !site.hero.secondaryCta.label ||
      !site.hero.visualCaption) {
    errors.push(`${locale}: incomplete commercial hero`);
  }
  const buyerPillars = site.proof?.items ?? [];
  if (!site.proof?.label || buyerPillars.length !== 3 ||
      buyerPillars.some((item) => !item.title || !item.description)) {
    errors.push(`${locale}: requires three complete buyer-value pillars`);
  }
  const journey = site.commercialJourney;
  if (!journey?.eyebrow || !journey.title || !journey.description ||
      journey.cta?.href !== "/contact" || !journey.cta.label ||
      JSON.stringify((journey.steps ?? []).map(({ id }) => id)) !== JSON.stringify(requiredCommercialJourneyIds) ||
      (journey.steps ?? []).some((step) => !step.title || !step.description)) {
    errors.push(`${locale}: incomplete commercial journey`);
  }

  const fintechEvent = site.resourcesPage?.eventGallery?.events?.find(({ id }) => id === "fintech-taipei-2026");
  if (!fintechEvent?.title || !fintechEvent.summary || JSON.stringify(fintechEvent.images?.map(({ src }) => src)) !== JSON.stringify(requiredFintechEventImages)) {
    errors.push(`${locale}: FinTech Taipei 2026 gallery requires four approved photographs in order`);
  }
  for (const image of fintechEvent?.images ?? []) {
    if (!image.alt || !image.caption || !fs.existsSync(path.resolve("public", image.src.slice(1)))) {
      errors.push(`${locale}: incomplete or missing FinTech Taipei 2026 photograph ${image.src}`);
    }
  }

  const productFamilyItems = site.productFamily?.items ?? [];
  const productFamilyIds = productFamilyItems.map((item) => item.id);
  if (JSON.stringify(productFamilyIds) !== JSON.stringify(requiredProductFamilyIds)) {
    errors.push(`${locale}: product family must be ordered Agent Assurance, Security Operations, Validation & Evidence`);
  }
  for (const item of productFamilyItems) {
    if (!item.title || !item.description || item.tags?.length < 3 || !item.href || !item.linkLabel) {
      errors.push(`${locale}: incomplete product-family item ${item.id || "<missing id>"}`);
    }
  }

  const ndr = site.ndrE200Page;
  if (!ndr?.title || !ndr.summary || !ndr.model || !ndr.heroDownloadLabel || !ndr.cta?.href || ndr.heroPoints?.length !== 3 ||
      ndr.capabilities?.length !== 3 || ndr.modes?.length !== 2 || ndr.extensions?.length !== 3 || !ndr.scopeNote) {
    errors.push(`${locale}: incomplete AvocadoNDR E200 product page`);
  }
  const downloadIds = ndr?.downloads?.map((item) => item.id) ?? [];
  if (JSON.stringify([...downloadIds].sort()) !== JSON.stringify([...requiredNdrDownloads].sort())) {
    errors.push(`${locale}: incomplete AvocadoNDR E200 download set`);
  }
  for (const download of ndr?.downloads ?? []) {
    if (!download.title || !download.detail || !download.language || !download.href?.endsWith(".pdf")) {
      errors.push(`${locale}: incomplete PDF download ${download.id || "<missing id>"}`);
    }
  }

  const agentModules = site.agentAssurance?.modules ?? [];
  const agentPage = site.agentAssurancePage;
  if (!agentPage?.visualLabel || !agentPage.visualCaption || !agentPage.sectionNavLabel ||
      JSON.stringify(agentPage.sectionNav?.map(({ id }) => id)) !== JSON.stringify(requiredAgentNavIds) ||
      agentPage.sectionNav?.some((item) => !item.label)) {
    errors.push(`${locale}: incomplete Agent Assurance visual or section navigation`);
  }
  const agentModuleIds = agentModules.map((agentModule) => agentModule.id);
  if (JSON.stringify(agentModuleIds) !== JSON.stringify(requiredAgentModuleIds)) {
    errors.push(`${locale}: Agent Assurance modules must be ordered assess, validate, gate, lens`);
  }
  for (const agentModule of agentModules) {
    if (!allowedAgentMaturity.has(agentModule.maturity)) errors.push(`${locale}: invalid Agent Assurance maturity ${agentModule.maturity}`);
    if (!agentModule.status || !agentModule.title || !agentModule.description || agentModule.deliverables?.length < 3) {
      errors.push(`${locale}: incomplete Agent Assurance module ${agentModule.id || "<missing id>"}`);
    }
  }

  const caseStudies = site.caseStudies?.items ?? [];
  const caseIds = caseStudies.map((item) => item.id);
  if (JSON.stringify(caseIds) !== JSON.stringify(requiredCaseIds)) {
    errors.push(`${locale}: field cases must be ordered hospital, semiconductor, SMB`);
  }
  for (const item of caseStudies) {
    if (!allowedCaseEvidenceStatus.has(item.evidenceStatus)) errors.push(`${locale}: invalid field-case evidence status ${item.evidenceStatus}`);
    if (!Array.isArray(item.claimIds) || !item.challenge || item.approach?.length < 3 || item.outcomes?.length < 3) {
      errors.push(`${locale}: incomplete field case ${item.id || "<missing id>"}`);
    }
  }

  const technologyItems = site.technologyPage?.items ?? [];
  const technologyIds = technologyItems.map((item) => item.id);
  if (technologyItems.length === 0) errors.push(`${locale}: missing technology portfolio items`);
  if (new Set(technologyIds).size !== technologyIds.length) errors.push(`${locale}: duplicate technology item id`);

  for (const item of technologyItems) {
    if (!item.id || !item.category || !item.status || !item.title || !item.description || !item.proof) {
      errors.push(`${locale}: incomplete technology item ${item.id || "<missing id>"}`);
    }
    if (!allowedMaturity.has(item.maturity)) errors.push(`${locale}: invalid maturity ${item.maturity} for ${item.id}`);
    if (item.href) {
      try {
        const url = new URL(item.href);
        if (url.protocol !== "https:") errors.push(`${locale}: technology link must use HTTPS for ${item.id}`);
        if (url.hostname !== approvedPublicHost || !url.pathname.startsWith(approvedPublicPathPrefix)) {
          errors.push(`${locale}: technology link is outside the approved public organization for ${item.id}`);
        }
      } catch {
        errors.push(`${locale}: invalid technology URL for ${item.id}`);
      }
    }
  }

  for (const id of site.technology?.featuredIds ?? []) {
    if (!technologyIds.includes(id)) errors.push(`${locale}: featured technology id ${id} does not exist`);
  }
}

const zhTechnology = content["zh-Hant"]?.technologyPage?.items ?? [];
const enTechnology = content.en?.technologyPage?.items ?? [];
const stableTechnologyFields = (items) => items.map(({ id, maturity, href = null }) => ({ id, maturity, href }));
if (JSON.stringify(stableTechnologyFields(zhTechnology)) !== JSON.stringify(stableTechnologyFields(enTechnology))) {
  errors.push("Technology ids, maturity, order, and evidence links must match across locales");
}
if (JSON.stringify(content["zh-Hant"]?.technology?.featuredIds) !== JSON.stringify(content.en?.technology?.featuredIds)) {
  errors.push("Featured technology ids must match across locales");
}

const stableAgentFields = (items) => items.map(({ id, maturity }) => ({ id, maturity }));
if (JSON.stringify(stableAgentFields(content["zh-Hant"]?.agentAssurance?.modules ?? [])) !== JSON.stringify(stableAgentFields(content.en?.agentAssurance?.modules ?? []))) {
  errors.push("Agent Assurance ids, maturity, and order must match across locales");
}

const cultureIds = (locale) => content[locale]?.culturePage?.values?.map(({ id }) => id) ?? [];
if (JSON.stringify(cultureIds("zh-Hant")) !== JSON.stringify(cultureIds("en"))) {
  errors.push("Corporate culture value ids and order must match across locales");
}

const fintechIds = (locale, field) => content[locale]?.fintechAssurancePage?.[field]?.map(({ id }) => id) ?? [];
for (const field of ["services", "operationsItems", "workflowSteps", "evidenceStates", "aiChecks", "firstScopeInputs", "steps"]) {
  if (JSON.stringify(fintechIds("zh-Hant", field)) !== JSON.stringify(fintechIds("en", field))) {
    errors.push(`FinTech assurance ${field} ids and order must match across locales`);
  }
}
const fintechPhotoFields = (locale) => {
  const photo = content[locale]?.fintechAssurancePage?.eventPhoto;
  return { src: photo?.src, href: photo?.href };
};
if (JSON.stringify(fintechPhotoFields("zh-Hant")) !== JSON.stringify(fintechPhotoFields("en"))) {
  errors.push("FinTech service photo and destination must match across locales");
}
const eventImageFields = (locale) => content[locale]?.resourcesPage?.eventGallery?.events?.map(({ id, images }) => ({ id, images: images.map(({ src }) => src) })) ?? [];
if (JSON.stringify(eventImageFields("zh-Hant")) !== JSON.stringify(eventImageFields("en"))) {
  errors.push("Event records and image paths must match across locales");
}
if (!fs.existsSync(path.resolve("public/brand/sensel-guardian-wave.svg"))) {
  errors.push("Missing public Guardian illustration");
}
for (const locale of requiredLocales) {
  const serializedFintech = JSON.stringify(content[locale]?.fintechAssurancePage ?? {});
  const withheldTerms = ["\u7389\u5c71\u4eba\u58fd", "\u4e09\u5546\u7f8e\u90a6", "\u8cc7\u7b56\u6703", "\u96fb\u5b50\u4fdd\u55ae", "\u56db\u9031", "HTB", "COAE", "HDIM", "GuardLoop", "case-7a1c", "82%", "SLA 24", "38 \u544a\u8b66", "14 \u9805\u81ea\u8a55", "\u56db\u5929", "4-week", "four-week", "2027"];
  for (const term of withheldTerms) {
    if (serializedFintech.includes(term)) errors.push(`${locale}: FinTech assurance page contains withheld proposal detail`);
  }
}

const stableProductFamilyFields = (items) => items.map(({ id, href }) => ({ id, href }));
const journeyIds = (locale) => content[locale]?.commercialJourney?.steps?.map(({ id }) => id) ?? [];
if (JSON.stringify(journeyIds("zh-Hant")) !== JSON.stringify(journeyIds("en"))) {
  errors.push("Commercial journey step ids and order must match across locales");
}
const agentNavIds = (locale) => content[locale]?.agentAssurancePage?.sectionNav?.map(({ id }) => id) ?? [];
if (JSON.stringify(agentNavIds("zh-Hant")) !== JSON.stringify(agentNavIds("en"))) {
  errors.push("Agent Assurance section navigation must match across locales");
}
if (JSON.stringify(stableProductFamilyFields(content["zh-Hant"]?.productFamily?.items ?? [])) !== JSON.stringify(stableProductFamilyFields(content.en?.productFamily?.items ?? []))) {
  errors.push("Product-family ids, links, and order must match across locales");
}

const stableDownloadFields = (items) => items.map(({ id, href }) => ({ id, href })).sort((a, b) => a.id.localeCompare(b.id));
if (JSON.stringify(stableDownloadFields(content["zh-Hant"]?.ndrE200Page?.downloads ?? [])) !== JSON.stringify(stableDownloadFields(content.en?.ndrE200Page?.downloads ?? []))) {
  errors.push("AvocadoNDR E200 download ids and paths must match across locales");
}
const relatedProductHref = (locale) => content[locale]?.solutions?.find(({ slug }) => slug === "fab-intelligence")?.relatedProduct?.href;
if (relatedProductHref("zh-Hant") !== "/products/ndr-e200" || relatedProductHref("en") !== "/products/ndr-e200") {
  errors.push("The semiconductor solution must link to the AvocadoNDR E200 product in both locales");
}

const stableCaseFields = (items) => items.map(({ id, evidenceStatus, claimIds }) => ({ id, evidenceStatus, claimIds }));
if (JSON.stringify(stableCaseFields(content["zh-Hant"]?.caseStudies?.items ?? [])) !== JSON.stringify(stableCaseFields(content.en?.caseStudies?.items ?? []))) {
  errors.push("Field-case ids, evidence status, claim ids, and order must match across locales");
}

const serialized = JSON.stringify(content);
// Keep temporarily withheld organization names out of public copy.
for (const term of ["\u8cc7\u7b56\u6703", ["CyberSecurity", "Technology", "Institute"].join(" "), ["Institute", "for", "Information", "Industry"].join(" "), ["CS", "TI"].join("")]) {
  if (serialized.includes(term)) errors.push(`Public content contains a withheld institutional reference: ${term}`);
}
for (const name of forbiddenPublicNames) {
  if (serialized.includes(name)) errors.push(`Public content contains a forbidden named-customer term: ${name}`);
}
for (const claim of forbiddenUnapprovedClaims) {
  if (serialized.includes(claim)) errors.push(`Public content contains an unapproved quantitative claim: ${claim}`);
}

if (errors.length > 0) {
  console.error("Content verification failed:");
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

function stableStructure(value) {
  if (Array.isArray(value)) return value.map(stableStructure);
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([key, child]) => [key, ["id", "slug", "href", "src", "icon", "maturity", "evidenceStatus", "claimIds", "number", "email", "whatsapp", "linkedin"].includes(key) ? child : stableStructure(child)]));
  return typeof value;
}
if (JSON.stringify(stableStructure(content.ja)) !== JSON.stringify(stableStructure(content.en))) {
  errors.push("Japanese content structure or stable links/identifiers differ from English");
}
if (errors.length > 0) {
  console.error("Content verification failed:");
  errors.forEach((error) => console.error(`- ${error}`));
  process.exit(1);
}
console.log("Content verification passed for zh-Hant, en, and ja.");
