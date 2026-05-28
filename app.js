const assessmentFactors = [
  {
    id: "pain",
    label: "Customer pain",
    help: "How urgent, frequent, and expensive is the problem?",
    weight: 1.25,
  },
  {
    id: "evidence",
    label: "Evidence quality",
    help: "Interviews, pilots, waitlists, revenue, or credible data.",
    weight: 1.2,
  },
  {
    id: "market",
    label: "Market pull",
    help: "Size, growth, budget availability, and adoption pressure.",
    weight: 1.1,
  },
  {
    id: "solution",
    label: "Solution clarity",
    help: "How clear, differentiated, and easy to understand is the offer?",
    weight: 1,
  },
  {
    id: "distribution",
    label: "Distribution access",
    help: "Can you reach buyers repeatedly at a reasonable cost?",
    weight: 1.15,
  },
  {
    id: "economics",
    label: "Unit economics",
    help: "Margin, payback, pricing power, and cost to serve.",
    weight: 1.2,
  },
  {
    id: "team",
    label: "Team advantage",
    help: "Founder-market fit, credibility, speed, and execution depth.",
    weight: 1,
  },
  {
    id: "defensibility",
    label: "Defensibility",
    help: "Data, brand, network effects, workflow lock-in, or IP.",
    weight: 0.95,
  },
  {
    id: "timing",
    label: "Timing",
    help: "Why now? Consider regulation, platforms, behavior, and cost curves.",
    weight: 0.95,
  },
  {
    id: "risk",
    label: "Risk control",
    help: "Legal, operational, ethical, financial, and dependency risk.",
    weight: 1,
  },
];

const stakeholders = [
  {
    id: "founder",
    name: "Founder",
    icon: "F",
    wants: "A wedge market, fast learning cycles, and an unfair insight.",
    factors: ["pain", "evidence", "team", "timing"],
    power: 95,
    urgency: 90,
    yes: "A narrow first segment with proof that buyers will talk, pay, or switch.",
    objection: "The idea is too broad or the team is learning too slowly.",
    proof: "10 qualified interviews, 3 paid discovery calls, and one prototype test.",
    pitch: "Lead with speed of learning, wedge clarity, and what can be proven in 30 days.",
    concerns: ["Can we test demand this month?", "Do we have a sharp first niche?"],
  },
  {
    id: "investor",
    name: "Investor",
    icon: "I",
    wants: "Large upside, credible traction, strong economics, and durable advantage.",
    factors: ["market", "evidence", "economics", "defensibility"],
    power: 85,
    urgency: 55,
    yes: "A credible path to a large market with early traction and improving unit economics.",
    objection: "The business may be useful but not large or defensible enough.",
    proof: "Pipeline quality, retention signal, CAC payback model, and market expansion map.",
    pitch: "Lead with upside, traction evidence, capital efficiency, and unfair advantage.",
    concerns: ["Can this become venture-scale?", "Is there a believable moat?"],
  },
  {
    id: "customer",
    name: "Customer",
    icon: "C",
    wants: "A painful problem solved with low switching effort and clear ROI.",
    factors: ["pain", "solution", "distribution", "risk"],
    power: 100,
    urgency: 80,
    yes: "Clear ROI, low adoption risk, and a first experience that feels trustworthy.",
    objection: "This sounds helpful, but switching may be risky or not worth the effort.",
    proof: "Before-after workflow demo, ROI calculator, references, and a low-risk pilot.",
    pitch: "Lead with the pain removed, time saved, money saved, and the easiest first step.",
    concerns: ["Will this save money or time quickly?", "Can I trust it in my workflow?"],
  },
  {
    id: "team",
    name: "Team",
    icon: "T",
    wants: "A focused mission, realistic milestones, and skills matched to the work.",
    factors: ["team", "solution", "risk", "timing"],
    power: 70,
    urgency: 75,
    yes: "A believable operating plan with crisp roles, learning milestones, and morale safety.",
    objection: "The plan may be exciting but chaotic, under-resourced, or too vague.",
    proof: "90-day roadmap, skill gap list, weekly metrics, and decision rights.",
    pitch: "Lead with focus, role clarity, learning cadence, and why this team can win.",
    concerns: ["Do we know what to build first?", "Will the team burn out?"],
  },
  {
    id: "partner",
    name: "Partner",
    icon: "P",
    wants: "Strategic fit, reliable operations, and mutual revenue opportunity.",
    factors: ["distribution", "market", "risk", "economics"],
    power: 65,
    urgency: 45,
    yes: "A partnership that strengthens their channel without creating support burden.",
    objection: "The startup may be too early, unreliable, or misaligned with our brand.",
    proof: "Partner revenue model, service-level expectations, integration plan, and pilot scope.",
    pitch: "Lead with channel value, shared customers, operational reliability, and low-risk pilot terms.",
    concerns: ["Does this strengthen our channel?", "Can the startup deliver reliably?"],
  },
  {
    id: "regulator",
    name: "Regulator",
    icon: "R",
    wants: "Consumer protection, transparent claims, data care, and compliance.",
    factors: ["risk", "solution", "evidence", "team"],
    power: 75,
    urgency: 35,
    yes: "Transparent claims, responsible data handling, auditability, and user protection.",
    objection: "The product may make claims or decisions that cannot be justified.",
    proof: "Data policy, claim substantiation, consent flow, audit trail, and escalation process.",
    pitch: "Lead with controls, transparency, user rights, and documented governance.",
    concerns: ["Are claims provable?", "Are privacy and safety controls explicit?"],
  },
];

const scenarioFields = [
  { id: "price", label: "Average monthly price", prefix: "$", value: 49, min: 1, max: 500 },
  { id: "customers", label: "Paying customers by month 12", prefix: "", value: 180, min: 1, max: 10000 },
  { id: "grossMargin", label: "Gross margin %", prefix: "", suffix: "%", value: 72, min: 5, max: 95 },
  { id: "cac", label: "Customer acquisition cost", prefix: "$", value: 92, min: 0, max: 5000 },
  { id: "monthlyBurn", label: "Monthly operating burn", prefix: "$", value: 18000, min: 0, max: 250000 },
  { id: "cash", label: "Starting cash available", prefix: "$", value: 120000, min: 0, max: 2000000 },
];

const competitorCriteria = [
  { id: "saturation", label: "Crowding", invert: true },
  { id: "innovation", label: "Innovation" },
  { id: "differentiation", label: "Difference" },
  { id: "trustGap", label: "Trust gap" },
  { id: "priceGap", label: "Price gap" },
];

const defaultCompetitors = [
  {
    name: "Spreadsheet or manual workflow",
    segment: "Status quo",
    price: "Free to low cost",
    strength: "Already familiar and easy to start.",
    weakness: "Slow, error-prone, and hard to scale.",
  },
  {
    name: "Incumbent SaaS suite",
    segment: "Established software",
    price: "$50-500 per month",
    strength: "Trusted brand, integrations, and support.",
    weakness: "Broad product, setup friction, and weak niche fit.",
  },
  {
    name: "Consultant or agency",
    segment: "Service alternative",
    price: "Project or retainer",
    strength: "Personalized expertise and accountability.",
    weakness: "Expensive, inconsistent, and difficult to productize.",
  },
];

const defaultEvidence = [
  {
    claim: "Customers feel the problem often enough to change behavior.",
    stakeholder: "customer",
    method: "Interview",
    proof: "Interview 10 target buyers and capture current workaround cost.",
    confidence: 4,
  },
  {
    claim: "The market has a reachable first wedge.",
    stakeholder: "founder",
    method: "Landing page",
    proof: "Run a landing page test with one niche segment and measure qualified replies.",
    confidence: 3,
  },
  {
    claim: "The business can become economically attractive.",
    stakeholder: "investor",
    method: "Unit model",
    proof: "Build a CAC, payback, margin, and expansion model using real channel data.",
    confidence: 3,
  },
];

const experimentTemplates = [
  {
    id: "customer-interviews",
    name: "Customer interviews",
    strength: "Medium",
    validates: "Problem intensity and current alternatives",
    method: "Interview a narrow segment without pitching the product first.",
    success: "At least 7 of 10 describe the problem unprompted and can quantify the cost.",
    stakeholder: "Customer",
  },
  {
    id: "fake-door",
    name: "Fake-door test",
    strength: "High",
    validates: "Click intent for a specific promise",
    method: "Show a clear CTA for the proposed product, then route users to a waitlist or interview ask.",
    success: "Visitor-to-click rate exceeds the target and replies include qualified buyers.",
    stakeholder: "Founder",
  },
  {
    id: "concierge",
    name: "Concierge MVP",
    strength: "Very high",
    validates: "Willingness to pay and operational feasibility",
    method: "Deliver the outcome manually for a few customers before automating the workflow.",
    success: "Customers pay, repeat, or ask for continued access after the manual service.",
    stakeholder: "Investor",
  },
  {
    id: "wizard-of-oz",
    name: "Wizard of Oz MVP",
    strength: "High",
    validates: "Product experience before full backend build",
    method: "Let users experience a realistic interface while the team manually performs hidden work.",
    success: "Users complete the workflow and value the outcome without needing the automation to exist yet.",
    stakeholder: "Team",
  },
  {
    id: "pricing",
    name: "Pricing test",
    strength: "High",
    validates: "Budget, urgency, and value perception",
    method: "Ask for deposits, paid pilots, or price-ranked package choices.",
    success: "A meaningful share of qualified buyers choose a paid option or commit budget.",
    stakeholder: "Investor",
  },
  {
    id: "partner-pilot",
    name: "Partner pilot",
    strength: "Medium",
    validates: "Channel leverage and operational trust",
    method: "Run a small pilot through one partner with explicit support and revenue expectations.",
    success: "Partner introduces qualified customers and sees low operational burden.",
    stakeholder: "Partner",
  },
];

const state = {
  idea: "",
  customer: "",
  model: "subscription",
  promise: "",
  scores: Object.fromEntries(assessmentFactors.map((factor) => [factor.id, 5])),
  scenario: Object.fromEntries(scenarioFields.map((field) => [field.id, field.value])),
  extraConcerns: [],
  stakeholderFocus: "customer",
  competitors: defaultCompetitors,
  evidence: defaultEvidence,
  competitorScores: {
    saturation: 5,
    innovation: 6,
    differentiation: 6,
    trustGap: 5,
    priceGap: 5,
  },
  stakeholderPositions: Object.fromEntries(stakeholders.map((stakeholder) => [stakeholder.id, 5])),
  snapshots: [],
  validation: {
    tam: 100000000,
    samPercent: 12,
    somPercent: 2,
    searchPhrase: "solve painful workflow problem",
    validationChannel: "customer interviews",
    reach: 500,
    signupTarget: 8,
    interviewTarget: 12,
  },
  pmf: {
    veryDisappointed: 0,
    somewhatDisappointed: 0,
    notDisappointed: 0,
    noLongerUses: 0,
    segment: "early target users",
    alternative: "current workaround",
    experimentType: "customer-interviews",
  },
};

const $ = (selector) => document.querySelector(selector);

function saveState() {
  localStorage.setItem("startup-viability-studio", JSON.stringify(state));
}

function loadState() {
  const saved = localStorage.getItem("startup-viability-studio");
  if (!saved) return;
  try {
    const parsed = JSON.parse(saved);
    Object.assign(state, parsed);
    state.scores = { ...Object.fromEntries(assessmentFactors.map((factor) => [factor.id, 5])), ...(parsed.scores || {}) };
    state.scenario = { ...Object.fromEntries(scenarioFields.map((field) => [field.id, field.value])), ...(parsed.scenario || {}) };
    state.competitorScores = { ...state.competitorScores, ...(parsed.competitorScores || {}) };
    state.competitors = Array.isArray(parsed.competitors) && parsed.competitors.length ? parsed.competitors : defaultCompetitors;
    state.evidence = Array.isArray(parsed.evidence) && parsed.evidence.length ? parsed.evidence : defaultEvidence;
    state.extraConcerns = Array.isArray(parsed.extraConcerns) ? parsed.extraConcerns : [];
    state.stakeholderFocus = parsed.stakeholderFocus || "customer";
    state.stakeholderPositions = {
      ...Object.fromEntries(stakeholders.map((stakeholder) => [stakeholder.id, 5])),
      ...(parsed.stakeholderPositions || {}),
    };
    state.snapshots = Array.isArray(parsed.snapshots) ? parsed.snapshots : [];
    state.validation = { ...state.validation, ...(parsed.validation || {}) };
    state.pmf = { ...state.pmf, ...(parsed.pmf || {}) };
  } catch {
    localStorage.removeItem("startup-viability-studio");
  }
}

function weightedScore() {
  const totalWeight = assessmentFactors.reduce((sum, factor) => sum + factor.weight, 0);
  const total = assessmentFactors.reduce((sum, factor) => {
    return sum + state.scores[factor.id] * 10 * factor.weight;
  }, 0);
  return Math.round(total / totalWeight);
}

function stakeholderScore(stakeholder) {
  const score = stakeholder.factors.reduce((sum, factorId) => sum + state.scores[factorId], 0);
  return Math.round((score / stakeholder.factors.length) * 10);
}

function stakeholderStatus(score) {
  if (score >= 75) return { label: "Champion", className: "good" };
  if (score >= 55) return { label: "Persuadable", className: "caution" };
  return { label: "Blocking risk", className: "danger" };
}

function stakeholderFriction(stakeholder) {
  const supportGap = 100 - stakeholderScore(stakeholder);
  return Math.round(supportGap * 0.55 + stakeholder.power * 0.3 + stakeholder.urgency * 0.15);
}

function blueOceanScore() {
  const s = state.competitorScores;
  const saturation = (10 - s.saturation) * 0.32;
  const innovation = s.innovation * 0.25;
  const differentiation = s.differentiation * 0.25;
  const trustGap = s.trustGap * 0.1;
  const priceGap = s.priceGap * 0.08;
  return Math.round((saturation + innovation + differentiation + trustGap + priceGap) * 10);
}

function evidenceForStakeholder(stakeholderId) {
  return state.evidence.filter((item) => item.stakeholder === stakeholderId);
}

function evidenceScore(stakeholderId) {
  const items = evidenceForStakeholder(stakeholderId);
  if (!items.length) return 0;
  return Math.round(items.reduce((sum, item) => sum + Number(item.confidence || 0), 0) / items.length * 10);
}

function stakeholderAlignment(stakeholder) {
  const support = stakeholderScore(stakeholder);
  const evidence = evidenceScore(stakeholder.id);
  const position = (state.stakeholderPositions[stakeholder.id] || 5) * 10;
  return Math.round(support * 0.45 + evidence * 0.25 + position * 0.3);
}

function proofGaps() {
  return stakeholders
    .map((stakeholder) => {
      const score = stakeholderAlignment(stakeholder);
      return {
        stakeholder,
        score,
        gap: 100 - score,
      };
    })
    .sort((a, b) => b.gap - a.gap);
}

function currentSnapshot() {
  return {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    savedAt: new Date().toISOString(),
    idea: state.idea || "Untitled startup idea",
    customer: state.customer || "Unspecified customer",
    promise: state.promise || "Unspecified promise",
    model: state.model,
    score: weightedScore(),
    blueOcean: blueOceanScore(),
    alignment: Math.round(stakeholders.reduce((sum, stakeholder) => sum + stakeholderAlignment(stakeholder), 0) / stakeholders.length),
    riskLoad: Math.round(100 - state.scores.risk * 10),
    scores: structuredClone(state.scores),
    scenario: structuredClone(state.scenario),
    competitorScores: structuredClone(state.competitorScores),
    stakeholderPositions: structuredClone(state.stakeholderPositions),
  };
}

function applySnapshot(snapshot) {
  state.idea = snapshot.idea;
  state.customer = snapshot.customer;
  state.promise = snapshot.promise;
  state.model = snapshot.model || "subscription";
  state.scores = { ...state.scores, ...(snapshot.scores || {}) };
  state.scenario = { ...state.scenario, ...(snapshot.scenario || {}) };
  state.competitorScores = { ...state.competitorScores, ...(snapshot.competitorScores || {}) };
  state.stakeholderPositions = { ...state.stakeholderPositions, ...(snapshot.stakeholderPositions || {}) };
}

function downloadFile(filename, content, type = "application/json") {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function verdict(score) {
  if (score >= 78) {
    return {
      label: "Go: validate aggressively",
      className: "good",
      text: "The idea has enough stakeholder support to justify a focused validation sprint, prototype, or small paid pilot.",
    };
  }
  if (score >= 60) {
    return {
      label: "Maybe: de-risk first",
      className: "caution",
      text: "There is a workable path, but the weak assumptions should be tested before hiring, fundraising, or heavy product build.",
    };
  }
  return {
    label: "No-go: reframe",
    className: "danger",
    text: "The current version is not strong enough. Narrow the customer, sharpen the problem, or change the model before investing heavily.",
  };
}

function formatMoney(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function calculateScenario() {
  const s = state.scenario;
  const mrr = s.price * s.customers;
  const grossProfit = mrr * (s.grossMargin / 100);
  const acquisitionSpend = s.cac * s.customers;
  const netMonthly = grossProfit - s.monthlyBurn;
  const runway = s.monthlyBurn > 0 ? Math.max(0, Math.floor((s.cash - acquisitionSpend) / s.monthlyBurn)) : 24;
  const breakEvenCustomers = s.price * (s.grossMargin / 100) > 0
    ? Math.ceil(s.monthlyBurn / (s.price * (s.grossMargin / 100)))
    : 0;
  return { mrr, grossProfit, acquisitionSpend, netMonthly, runway, breakEvenCustomers };
}

function calculateMarketSize() {
  const tam = Number(state.validation.tam || 0);
  const sam = tam * (Number(state.validation.samPercent || 0) / 100);
  const som = sam * (Number(state.validation.somPercent || 0) / 100);
  return { tam, sam, som };
}

function launchReadinessScore() {
  const evidence = state.scores.evidence * 10;
  const pain = state.scores.pain * 10;
  const distribution = state.scores.distribution * 10;
  const search = state.validation.searchPhrase.trim().length > 8 ? 80 : 35;
  const test = Math.min(
    100,
    (state.validation.reach / 500) * 35 + state.validation.signupTarget * 4 + state.validation.interviewTarget * 2,
  );
  return Math.round(evidence * 0.25 + pain * 0.25 + distribution * 0.2 + search * 0.1 + test * 0.2);
}

function pmfStats() {
  const very = Number(state.pmf.veryDisappointed || 0);
  const somewhat = Number(state.pmf.somewhatDisappointed || 0);
  const not = Number(state.pmf.notDisappointed || 0);
  const total = very + somewhat + not;
  const score = total ? Math.round((very / total) * 100) : 0;
  return { very, somewhat, not, total, score };
}

function setFormValues() {
  $("#idea").value = state.idea;
  $("#customer").value = state.customer;
  $("#model").value = state.model;
  $("#promise").value = state.promise;
}

function setLaunchValues() {
  $("#tam").value = state.validation.tam;
  $("#samPercent").value = state.validation.samPercent;
  $("#somPercent").value = state.validation.somPercent;
  $("#searchPhrase").value = state.validation.searchPhrase;
  $("#validationChannel").value = state.validation.validationChannel;
  $("#reach").value = state.validation.reach;
  $("#signupTarget").value = state.validation.signupTarget;
  $("#interviewTarget").value = state.validation.interviewTarget;
}

function setPmfValues() {
  $("#veryDisappointed").value = state.pmf.veryDisappointed;
  $("#somewhatDisappointed").value = state.pmf.somewhatDisappointed;
  $("#notDisappointed").value = state.pmf.notDisappointed;
  $("#noLongerUses").value = state.pmf.noLongerUses;
  $("#pmfSegment").value = state.pmf.segment;
  $("#pmfAlternative").value = state.pmf.alternative;
  $("#experimentType").value = state.pmf.experimentType;
}

function renderSliders() {
  $("#sliderGrid").innerHTML = assessmentFactors.map((factor) => `
    <div class="slider-card">
      <div class="slider-top">
        <div>
          <strong>${factor.label}</strong>
          <p>${factor.help}</p>
        </div>
        <span class="slider-value" id="${factor.id}Value">${state.scores[factor.id]}</span>
      </div>
      <input aria-label="${factor.label}" data-score="${factor.id}" type="range" min="0" max="10" value="${state.scores[factor.id]}" />
    </div>
  `).join("");
}

function renderStakeholders() {
  $("#stakeholderGrid").innerHTML = stakeholders.map((stakeholder) => {
    const score = stakeholderScore(stakeholder);
    const status = stakeholderStatus(score);
    const concerns = [...stakeholder.concerns, ...state.extraConcerns.filter((item) => item.target === stakeholder.id).map((item) => item.text)];
    return `
      <article class="stakeholder-card">
        <div class="stakeholder-head">
          <div>
            <div class="stakeholder-icon">${stakeholder.icon}</div>
          </div>
          <span class="badge ${status.className}">${status.label}</span>
        </div>
        <div>
          <h3>${stakeholder.name}</h3>
          <p>${stakeholder.wants}</p>
        </div>
        <div class="stakeholder-score" aria-label="${stakeholder.name} support score">
          <span style="width:${score}%"></span>
        </div>
        <ul class="concern-list">
          ${concerns.map((concern) => `<li>${concern}</li>`).join("")}
        </ul>
        <div class="stakeholder-actions">
          <strong>Yes condition</strong>
          <p>${stakeholder.yes}</p>
        </div>
      </article>
    `;
  }).join("");
}

function renderStakeholderFocusOptions() {
  $("#stakeholderFocus").innerHTML = stakeholders.map((stakeholder) => `
    <option value="${stakeholder.id}">${stakeholder.name}</option>
  `).join("");
  $("#stakeholderFocus").value = state.stakeholderFocus;
}

function renderEvidenceLedger() {
  $("#evidenceLedger").innerHTML = state.evidence.map((item, index) => `
    <article class="evidence-card" data-evidence="${index}">
      <div class="evidence-head">
        <select data-evidence-field="stakeholder" aria-label="Stakeholder">
          ${stakeholders.map((stakeholder) => `
            <option value="${stakeholder.id}" ${item.stakeholder === stakeholder.id ? "selected" : ""}>${stakeholder.name}</option>
          `).join("")}
        </select>
        <input value="${item.method}" data-evidence-field="method" aria-label="Evidence method" />
        <button class="icon-button small-button" type="button" data-remove-evidence="${index}" title="Remove evidence">x</button>
      </div>
      <label>
        Claim
        <textarea rows="2" data-evidence-field="claim">${item.claim}</textarea>
      </label>
      <label>
        Proof needed
        <textarea rows="2" data-evidence-field="proof">${item.proof}</textarea>
      </label>
      <label>
        Confidence: <strong id="evidenceConfidence${index}">${item.confidence}/10</strong>
        <input type="range" min="0" max="10" value="${item.confidence}" data-evidence-field="confidence" aria-label="Evidence confidence" />
      </label>
    </article>
  `).join("");
}

function renderProofGaps() {
  const gaps = proofGaps();
  const majorGaps = gaps.filter((item) => item.score < 65).length;
  $("#proofGapScore").textContent = `${majorGaps} major gaps`;
  $("#proofGaps").innerHTML = gaps.map(({ stakeholder, score }) => {
    const items = evidenceForStakeholder(stakeholder.id);
    const nextProof = items[0]?.proof || stakeholder.proof;
    return `
      <div class="proof-gap">
        <div>
          <strong>${stakeholder.name}</strong>
          <span class="badge ${score >= 75 ? "good" : score >= 55 ? "caution" : "danger"}">${score}/100</span>
        </div>
        <p>${nextProof}</p>
      </div>
    `;
  }).join("");
}

function renderNegotiation() {
  const average = Math.round(stakeholders.reduce((sum, stakeholder) => sum + stakeholderAlignment(stakeholder), 0) / stakeholders.length);
  $("#alignmentScore").textContent = `${average}% aligned`;
  $("#negotiationTable").innerHTML = stakeholders.map((stakeholder) => {
    const alignment = stakeholderAlignment(stakeholder);
    const position = state.stakeholderPositions[stakeholder.id] || 5;
    return `
      <div class="negotiation-row">
        <div>
          <strong>${stakeholder.name}</strong>
          <span>${alignment}/100 alignment</span>
        </div>
        <label>
          Current stance
          <input type="range" min="0" max="10" value="${position}" data-position="${stakeholder.id}" aria-label="${stakeholder.name} current stance" />
        </label>
        <p>${stakeholder.objection}</p>
      </div>
    `;
  }).join("");
}

function renderMeetingAgenda() {
  $("#meetingAgenda").innerHTML = proofGaps().slice(0, 6).map(({ stakeholder, score }, index) => {
    const evidence = evidenceForStakeholder(stakeholder.id)[0];
    return `
      <li>
        <strong>${index + 1}. Win ${stakeholder.name} confidence (${score}/100)</strong>
        <span>Ask: ${stakeholder.yes}</span>
        <span>Bring: ${evidence?.proof || stakeholder.proof}</span>
      </li>
    `;
  }).join("");
}

function renderPortfolio() {
  const ranked = [...state.snapshots].sort((a, b) => {
    const scoreA = Math.round(a.score * 0.45 + a.alignment * 0.3 + a.blueOcean * 0.2 + (100 - a.riskLoad) * 0.05);
    const scoreB = Math.round(b.score * 0.45 + b.alignment * 0.3 + b.blueOcean * 0.2 + (100 - b.riskLoad) * 0.05);
    return scoreB - scoreA;
  });

  $("#snapshotCount").textContent = `${state.snapshots.length} saved`;
  $("#snapshotGrid").innerHTML = ranked.length ? ranked.map((snapshot, index) => {
    const committee = Math.round(snapshot.score * 0.45 + snapshot.alignment * 0.3 + snapshot.blueOcean * 0.2 + (100 - snapshot.riskLoad) * 0.05);
    return `
      <article class="snapshot-card">
        <div class="snapshot-head">
          <span class="badge ${committee >= 75 ? "good" : committee >= 55 ? "caution" : "danger"}">#${index + 1} ${committee}/100</span>
          <button class="icon-button small-button" type="button" data-delete-snapshot="${snapshot.id}" title="Delete snapshot">x</button>
        </div>
        <h3>${snapshot.idea}</h3>
        <p>${snapshot.customer}</p>
        <div class="snapshot-metrics">
          <span>Viability <strong>${snapshot.score}</strong></span>
          <span>Alignment <strong>${snapshot.alignment}</strong></span>
          <span>Market <strong>${snapshot.blueOcean}</strong></span>
        </div>
        <button class="primary-button" type="button" data-load-snapshot="${snapshot.id}">Load idea</button>
      </article>
    `;
  }).join("") : `<p class="empty-state">Save a snapshot to compare multiple startup ideas across stakeholder, market, and financial signals.</p>`;

  $("#portfolioRubric").innerHTML = `
    <div><strong>45%</strong><span>Overall viability</span></div>
    <div><strong>30%</strong><span>Stakeholder alignment</span></div>
    <div><strong>20%</strong><span>Blue ocean market opening</span></div>
    <div><strong>5%</strong><span>Risk control</span></div>
  `;
}

function renderLaunchPlan() {
  const market = calculateMarketSize();
  const readiness = launchReadinessScore();
  const signupsNeeded = Math.ceil((state.validation.reach * state.validation.signupTarget) / 100);
  const ideaName = state.idea || "this startup idea";
  const customer = state.customer || "the target customer";
  const promise = state.promise || "a measurable improvement";
  const weakStakeholder = proofGaps()[0]?.stakeholder || stakeholders[2];

  $("#launchReadiness").textContent = `${readiness}/100`;
  $("#launchReadiness").className = `badge ${readiness >= 75 ? "good" : readiness >= 55 ? "caution" : "danger"}`;
  $("#launchOutput").innerHTML = `
    <div class="launch-metrics">
      <div><strong>${formatMoney(market.tam)}</strong><span>TAM</span></div>
      <div><strong>${formatMoney(market.sam)}</strong><span>SAM</span></div>
      <div><strong>${formatMoney(market.som)}</strong><span>SOM</span></div>
    </div>
    <p>Run a <strong>${state.validation.validationChannel}</strong> test around the phrase <strong>${state.validation.searchPhrase}</strong>.</p>
    <p>Success threshold: reach ${state.validation.reach} people, collect at least ${signupsNeeded} signups, and complete ${state.validation.interviewTarget} interviews.</p>
    <p>Priority stakeholder to convince: <strong>${weakStakeholder.name}</strong>. Bring proof that ${weakStakeholder.yes.toLowerCase()}</p>
  `;

  $("#interviewScript").innerHTML = [
    `When did you last experience the problem behind ${ideaName}?`,
    "What do you do today when this happens?",
    "What does the current workaround cost in time, money, risk, or frustration?",
    "Which alternatives have you already tried, and why did they fail?",
    `If ${promise}, what would need to be true for you to try it?`,
    "Would you join a pilot, pay a deposit, or introduce another buyer?",
  ].map((question) => `<li>${question}</li>`).join("");

  $("#landingCopy").innerHTML = `
    <h3>${ideaName}</h3>
    <p class="landing-subhead">For ${customer} who need to ${promise}.</p>
    <ul>
      <li>Primary promise: ${promise}.</li>
      <li>Trust proof to collect: ${evidenceForStakeholder("customer")[0]?.proof || stakeholders[2].proof}</li>
      <li>CTA: Join the pilot or book a 15-minute problem interview.</li>
      <li>Measure: signup rate, reply quality, interview completion, and willingness to pay.</li>
    </ul>
  `;
}

function renderExperimentOptions() {
  $("#experimentType").innerHTML = experimentTemplates.map((template) => `
    <option value="${template.id}">${template.name}</option>
  `).join("");
  $("#experimentType").value = state.pmf.experimentType;
}

function renderFitRoom() {
  const stats = pmfStats();
  const template = experimentTemplates.find((item) => item.id === state.pmf.experimentType) || experimentTemplates[0];
  const verdict = stats.score >= 40
    ? "PMF signal is above the classic threshold. Segment the responses and verify retention before scaling."
    : stats.total >= 30
      ? "PMF signal is below threshold. Study the somewhat disappointed users and tighten the segment or promise."
      : "Collect at least 30-40 qualified responses before treating this as a reliable signal.";
  const badgeClass = stats.score >= 40 ? "good" : stats.total >= 30 ? "danger" : "caution";

  $("#pmfStatus").textContent = `${stats.score}% very disappointed`;
  $("#pmfStatus").className = `badge ${badgeClass}`;
  $("#pmfOutput").innerHTML = `
    <div class="pmf-meter">
      <span style="width:${Math.min(100, stats.score)}%; background:${stats.score >= 40 ? "var(--sage-strong)" : "var(--gold)"}"></span>
    </div>
    <p>${verdict}</p>
    <ul>
      <li>Qualified responses counted: ${stats.total}. N/A responses excluded: ${state.pmf.noLongerUses}.</li>
      <li>Segment: ${state.pmf.segment || "not specified"}.</li>
      <li>Alternative users mention: ${state.pmf.alternative || "not specified"}.</li>
    </ul>
  `;

  $("#experimentStrength").textContent = template.strength;
  $("#experimentStrength").className = `badge ${template.strength === "Very high" || template.strength === "High" ? "good" : "caution"}`;
  $("#experimentPlan").innerHTML = `
    <h3>${template.name}</h3>
    <p><strong>Validates:</strong> ${template.validates}</p>
    <p><strong>Method:</strong> ${template.method}</p>
    <p><strong>Success:</strong> ${template.success}</p>
    <p><strong>Primary stakeholder:</strong> ${template.stakeholder}</p>
  `;

  $("#killCriteria").innerHTML = weakestFactors(5).map((factor) => `
    <div>
      <strong>${factor.label}</strong>
      <p>Kill or pivot if the next experiment cannot move this from ${state.scores[factor.id]}/10 to 7/10 with direct stakeholder evidence.</p>
    </div>
  `).join("");
}

function launchPlanText() {
  const market = calculateMarketSize();
  const signupsNeeded = Math.ceil((state.validation.reach * state.validation.signupTarget) / 100);
  return [
    "Startup Validation Launch Plan",
    `Idea: ${state.idea || "Untitled startup idea"}`,
    `Target customer: ${state.customer || "Not specified"}`,
    `Primary search phrase: ${state.validation.searchPhrase}`,
    `Channel: ${state.validation.validationChannel}`,
    `TAM: ${formatMoney(market.tam)}`,
    `SAM: ${formatMoney(market.sam)}`,
    `SOM: ${formatMoney(market.som)}`,
    `Success threshold: ${signupsNeeded} signups from ${state.validation.reach} reached people and ${state.validation.interviewTarget} interviews`,
    `Readiness score: ${launchReadinessScore()}/100`,
  ].join("\n");
}

function pmfSurveyText() {
  const ideaName = state.idea || "this product";
  return [
    `Product-market fit survey for ${ideaName}`,
    "",
    `Segment: ${state.pmf.segment || "target users"}`,
    "",
    `1. How would you feel if you could no longer use ${ideaName}?`,
    "- Very disappointed",
    "- Somewhat disappointed",
    "- Not disappointed",
    "- N/A, I no longer use it",
    "",
    "2. What type of person would benefit most from this product?",
    "3. What is the main benefit you receive?",
    "4. What would you likely use as an alternative?",
    "5. What is the one improvement that would make this a must-have?",
  ].join("\n");
}

function issuePackText() {
  return proofGaps().slice(0, 6).map(({ stakeholder, score }) => {
    const evidence = evidenceForStakeholder(stakeholder.id)[0];
    return [
      `## [${stakeholder.name}] Close proof gap (${score}/100 alignment)`,
      "",
      `Stakeholder objection: ${stakeholder.objection}`,
      "",
      `Proof needed: ${evidence?.proof || stakeholder.proof}`,
      "",
      "Acceptance criteria:",
      "- Evidence is collected from the target stakeholder segment.",
      "- Result changes the relevant scorecard factor or explains why it should not.",
      "- Finding is summarized in the report before the next go/no-go decision.",
    ].join("\n");
  }).join("\n\n---\n\n");
}

function renderGateBoard() {
  const ranked = [...stakeholders].sort((a, b) => stakeholderFriction(b) - stakeholderFriction(a));
  $("#gateBoard").innerHTML = ranked.map((stakeholder) => {
    const support = stakeholderScore(stakeholder);
    const friction = stakeholderFriction(stakeholder);
    return `
      <button class="gate-row" type="button" data-focus="${stakeholder.id}">
        <span class="gate-name">${stakeholder.name}</span>
        <span class="gate-meters">
          <span title="Support"><i style="width:${support}%"></i></span>
          <span title="Influence"><i style="width:${stakeholder.power}%"></i></span>
          <span title="Friction"><i style="width:${friction}%"></i></span>
        </span>
        <strong>${friction}</strong>
      </button>
    `;
  }).join("");
}

function renderPlaybook() {
  const stakeholder = stakeholders.find((item) => item.id === state.stakeholderFocus) || stakeholders[2];
  const score = stakeholderScore(stakeholder);
  const status = stakeholderStatus(score);
  $("#playbookScore").textContent = `${score}/100`;
  $("#playbookScore").className = `badge ${status.className}`;
  $("#playbook").innerHTML = `
    <div class="playbook-grid">
      <div>
        <span>Likely objection</span>
        <p>${stakeholder.objection}</p>
      </div>
      <div>
        <span>Required proof</span>
        <p>${stakeholder.proof}</p>
      </div>
      <div>
        <span>Pitch angle</span>
        <p>${stakeholder.pitch}</p>
      </div>
      <div>
        <span>Decision power</span>
        <p>${stakeholder.power}/100 power, ${stakeholder.urgency}/100 urgency.</p>
      </div>
    </div>
  `;
}

function renderScenarioInputs() {
  $("#scenarioInputs").innerHTML = scenarioFields.map((field) => `
    <label class="scenario-input">
      <span>${field.label}</span>
      <input
        type="number"
        data-scenario="${field.id}"
        min="${field.min}"
        max="${field.max}"
        value="${state.scenario[field.id]}"
        aria-label="${field.label}"
      />
    </label>
  `).join("");
}

function renderCompetitors() {
  $("#competitorList").innerHTML = `
    <div class="criteria-grid">
      ${competitorCriteria.map((criterion) => `
        <label class="criteria-card">
          <span>${criterion.label}</span>
          <strong id="${criterion.id}Score">${state.competitorScores[criterion.id]}</strong>
          <input
            type="range"
            min="0"
            max="10"
            value="${state.competitorScores[criterion.id]}"
            data-criterion="${criterion.id}"
            aria-label="${criterion.label}"
          />
        </label>
      `).join("")}
    </div>
    <div class="competitor-table">
      ${state.competitors.map((competitor, index) => `
        <article class="competitor-card" data-competitor="${index}">
          <div class="competitor-head">
            <input value="${competitor.name}" data-competitor-field="name" aria-label="Competitor name" />
            <button class="icon-button small-button" type="button" data-remove-competitor="${index}" title="Remove competitor">x</button>
          </div>
          <div class="two-col">
            <input value="${competitor.segment}" data-competitor-field="segment" aria-label="Competitor segment" />
            <input value="${competitor.price}" data-competitor-field="price" aria-label="Competitor price" />
          </div>
          <textarea rows="2" data-competitor-field="strength" aria-label="Competitor strength">${competitor.strength}</textarea>
          <textarea rows="2" data-competitor-field="weakness" aria-label="Competitor weakness">${competitor.weakness}</textarea>
        </article>
      `).join("")}
    </div>
  `;
}

function renderMarketAnalysis() {
  const score = blueOceanScore();
  const crowded = state.competitorScores.saturation >= 7;
  const differentiated = state.competitorScores.differentiation >= 7;
  const narrative = score >= 75
    ? "The competitive opening looks attractive. Stakeholders should still demand proof that the differentiation survives contact with real buyers."
    : score >= 55
      ? "There may be a viable opening, but the pitch needs sharper positioning, stronger proof, or a tighter wedge."
      : "The market looks crowded or weakly differentiated. Reframe the audience, problem, channel, or business model before scaling.";

  $("#blueOceanScore").textContent = `${score}/100`;
  $("#blueOceanMeter").style.width = `${score}%`;
  $("#blueOceanMeter").style.background = score >= 75 ? "var(--sage-strong)" : score >= 55 ? "var(--gold)" : "var(--rose)";
  $("#marketNarrative").innerHTML = `
    <p>${narrative}</p>
    <ul>
      <li>${crowded ? "Crowding is a material risk, so the investor story needs a clearer wedge." : "Crowding appears manageable if the team can prove demand."}</li>
      <li>${differentiated ? "Differentiation is strong enough to test with customers." : "Differentiation needs sharper language and proof."}</li>
      <li>Track status quo alternatives, not only software competitors.</li>
    </ul>
  `;
  $("#marketImplications").innerHTML = [
    ["Customer", "Show the exact switching moment and why this is easier than the status quo."],
    ["Investor", "Explain why the market is not merely crowded, but mis-served."],
    ["Founder", "Pick one under-served wedge where the first 10 customers are reachable."],
    ["Partner", "Position the product as channel-expanding, not channel-conflicting."],
  ].map(([name, text]) => `
    <div>
      <strong>${name}</strong>
      <p>${text}</p>
    </div>
  `).join("");
}

function renderScenario() {
  const result = calculateScenario();
  const max = Math.max(result.mrr, result.grossProfit, state.scenario.monthlyBurn, result.acquisitionSpend, 1);
  const rows = [
    ["MRR by month 12", result.mrr, "blue"],
    ["Gross profit", result.grossProfit, "sage"],
    ["Monthly burn", state.scenario.monthlyBurn, "gold"],
    ["Acquisition spend", result.acquisitionSpend, "rose"],
  ];

  $("#scenarioBars").innerHTML = rows.map(([label, value, color]) => `
    <div class="bar-row">
      <div class="bar-meta">
        <span>${label}</span>
        <strong>${formatMoney(value)}</strong>
      </div>
      <div class="bar-track">
        <div class="bar-fill" style="width:${Math.min(100, (value / max) * 100)}%; background:var(--${color})"></div>
      </div>
    </div>
  `).join("");

  const runwayText = result.runway >= 18 ? "healthy runway" : result.runway >= 9 ? "tight but workable runway" : "dangerously short runway";
  $("#runwayLabel").textContent = `${result.runway} months`;
  $("#scenarioSummary").innerHTML = `
    <p>At the current assumptions, the startup reaches ${formatMoney(result.mrr)} MRR and ${formatMoney(result.grossProfit)} gross profit by month 12.</p>
    <p>Break-even needs about <strong>${result.breakEvenCustomers}</strong> paying customers. Current cash implies a <strong>${runwayText}</strong> after acquisition spend.</p>
  `;
}

function weakestFactors(limit = 3) {
  return [...assessmentFactors]
    .sort((a, b) => state.scores[a.id] - state.scores[b.id])
    .slice(0, limit);
}

function renderReport() {
  const score = weightedScore();
  const result = calculateScenario();
  const v = verdict(score);
  const ideaName = state.idea || "Untitled startup idea";
  const customer = state.customer || "the target customer";
  const promise = state.promise || "a measurable improvement";
  const weak = weakestFactors();
  const strongestStakeholder = [...stakeholders].sort((a, b) => stakeholderScore(b) - stakeholderScore(a))[0];
  const weakestStakeholder = [...stakeholders].sort((a, b) => stakeholderScore(a) - stakeholderScore(b))[0];

  $("#reportCard").innerHTML = `
    <p class="eyebrow">Recommendation</p>
    <h3>${v.label}</h3>
    <p><strong>${ideaName}</strong> is being assessed for <strong>${customer}</strong> with a ${state.model} model and the promise of ${promise}.</p>
    <p>The overall viability score is <strong>${score}/100</strong>. ${v.text}</p>
    <ul>
      <li>Strongest stakeholder support: ${strongestStakeholder.name} (${stakeholderScore(strongestStakeholder)}/100).</li>
      <li>Most fragile stakeholder support: ${weakestStakeholder.name} (${stakeholderScore(weakestStakeholder)}/100).</li>
      <li>Break-even target: ${result.breakEvenCustomers} customers at ${formatMoney(state.scenario.price)} per month.</li>
      <li>Estimated runway: ${result.runway} months after acquisition spend.</li>
      <li>Blue ocean signal: ${blueOceanScore()}/100 based on crowding, innovation, differentiation, trust gap, and price gap.</li>
    </ul>
  `;

  $("#experimentList").innerHTML = weak.map((factor) => `
    <li><strong>${factor.label}:</strong> run a focused experiment to move this from ${state.scores[factor.id]}/10 to at least 7/10.</li>
  `).join("");

  $("#commitmentTable").innerHTML = stakeholders.map((stakeholder) => {
    const score = stakeholderScore(stakeholder);
    const status = stakeholderStatus(score);
    return `
      <div class="commitment-row">
        <div>
          <strong>${stakeholder.name}</strong>
          <span class="badge ${status.className}">${score}/100</span>
        </div>
        <p>${stakeholder.yes}</p>
        <p><strong>Proof:</strong> ${stakeholder.proof}</p>
      </div>
    `;
  }).join("");

  $("#decisionScript").innerHTML = proofGaps().slice(0, 4).map(({ stakeholder }) => `
    <div class="script-card">
      <strong>${stakeholder.name} may say:</strong>
      <p>"${stakeholder.objection}"</p>
      <strong>Respond with:</strong>
      <p>${stakeholder.pitch} Bring proof: ${evidenceForStakeholder(stakeholder.id)[0]?.proof || stakeholder.proof}</p>
    </div>
  `).join("");
}

function renderDashboard() {
  const score = weightedScore();
  const v = verdict(score);
  const riskLoad = Math.round(100 - state.scores.risk * 10);
  const avgStakeholder = Math.round(stakeholders.reduce((sum, item) => sum + stakeholderScore(item), 0) / stakeholders.length);
  const confidence = Math.round((state.scores.evidence * 0.55 + state.scores.pain * 0.25 + state.scores.distribution * 0.2) * 10);

  $("#overallScore").textContent = score;
  $("#scoreLabel").textContent = score >= 78 ? "Promising" : score >= 60 ? "Needs proof" : "Rework";
  $(".ring-meter").style.strokeDashoffset = 327 - (327 * score) / 100;
  $(".ring-meter").style.stroke = score >= 78 ? "var(--sage-strong)" : score >= 60 ? "var(--gold)" : "var(--rose)";
  $("#decisionBadge").textContent = v.label;
  $("#decisionBadge").className = `badge ${v.className}`;
  $("#decisionText").textContent = v.text;
  $("#confidenceScore").textContent = `${confidence}%`;
  $("#riskScore").textContent = `${riskLoad}%`;
  $("#stakeholderScore").textContent = `${avgStakeholder}%`;
}

function renderAll() {
  setFormValues();
  setLaunchValues();
  setPmfValues();
  renderDashboard();
  renderGateBoard();
  renderPlaybook();
  renderStakeholders();
  renderMarketAnalysis();
  renderProofGaps();
  renderNegotiation();
  renderMeetingAgenda();
  renderPortfolio();
  renderLaunchPlan();
  renderFitRoom();
  renderScenario();
  renderReport();
  saveState();
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2200);
}

function reportText() {
  const score = weightedScore();
  const v = verdict(score);
  const result = calculateScenario();
  const weak = weakestFactors().map((factor) => `${factor.label} (${state.scores[factor.id]}/10)`).join(", ");
  return [
    "Startup Viability Studio Report",
    `Idea: ${state.idea || "Untitled startup idea"}`,
    `Target customer: ${state.customer || "Not specified"}`,
    `Business model: ${state.model}`,
    `Core promise: ${state.promise || "Not specified"}`,
    `Decision: ${v.label}`,
    `Overall score: ${score}/100`,
    `Blue ocean signal: ${blueOceanScore()}/100`,
    `Stakeholder alignment: ${Math.round(stakeholders.reduce((sum, stakeholder) => sum + stakeholderAlignment(stakeholder), 0) / stakeholders.length)}/100`,
    `Break-even customers: ${result.breakEvenCustomers}`,
    `Runway: ${result.runway} months`,
    `Weakest assumptions: ${weak}`,
    `Recommendation: ${v.text}`,
  ].join("\n");
}

function bindEvents() {
  document.querySelectorAll(".nav-tab").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".nav-tab").forEach((tab) => tab.classList.remove("active"));
      document.querySelectorAll(".view").forEach((view) => view.classList.remove("active"));
      button.classList.add("active");
      $(`#${button.dataset.view}`).classList.add("active");
    });
  });

  ["idea", "customer", "model", "promise"].forEach((id) => {
    $(`#${id}`).addEventListener("input", (event) => {
      state[id] = event.target.value;
      renderAll();
    });
  });

  $("#sliderGrid").addEventListener("input", (event) => {
    const id = event.target.dataset.score;
    if (!id) return;
    state.scores[id] = Number(event.target.value);
    $(`#${id}Value`).textContent = event.target.value;
    renderDashboard();
    renderStakeholders();
    renderReport();
    saveState();
  });

  $("#scenarioInputs").addEventListener("input", (event) => {
    const id = event.target.dataset.scenario;
    if (!id) return;
    state.scenario[id] = Number(event.target.value);
    renderScenario();
    renderReport();
    saveState();
  });

  ["tam", "samPercent", "somPercent", "searchPhrase", "validationChannel", "reach", "signupTarget", "interviewTarget"].forEach((id) => {
    $(`#${id}`).addEventListener("input", (event) => {
      state.validation[id] = event.target.type === "number" ? Number(event.target.value) : event.target.value;
      renderLaunchPlan();
      saveState();
    });
  });

  ["veryDisappointed", "somewhatDisappointed", "notDisappointed", "noLongerUses"].forEach((id) => {
    $(`#${id}`).addEventListener("input", (event) => {
      state.pmf[id] = Number(event.target.value);
      renderFitRoom();
      saveState();
    });
  });

  $("#pmfSegment").addEventListener("input", (event) => {
    state.pmf.segment = event.target.value;
    renderFitRoom();
    saveState();
  });

  $("#pmfAlternative").addEventListener("input", (event) => {
    state.pmf.alternative = event.target.value;
    renderFitRoom();
    saveState();
  });

  $("#experimentType").addEventListener("change", (event) => {
    state.pmf.experimentType = event.target.value;
    renderFitRoom();
    saveState();
  });

  $("#competitorList").addEventListener("input", (event) => {
    const criterion = event.target.dataset.criterion;
    if (criterion) {
      state.competitorScores[criterion] = Number(event.target.value);
      $(`#${criterion}Score`).textContent = event.target.value;
      renderMarketAnalysis();
      renderReport();
      saveState();
      return;
    }

    const card = event.target.closest("[data-competitor]");
    const field = event.target.dataset.competitorField;
    if (!card || !field) return;
    state.competitors[Number(card.dataset.competitor)][field] = event.target.value;
    renderMarketAnalysis();
    saveState();
  });

  $("#competitorList").addEventListener("click", (event) => {
    const index = event.target.dataset.removeCompetitor;
    if (index === undefined) return;
    if (state.competitors.length <= 1) {
      showToast("Keep at least one alternative in the market map.");
      return;
    }
    state.competitors.splice(Number(index), 1);
    renderCompetitors();
    renderMarketAnalysis();
    saveState();
  });

  $("#addCompetitor").addEventListener("click", () => {
    state.competitors.push({
      name: "New competitor",
      segment: "Segment",
      price: "Pricing",
      strength: "What they do well.",
      weakness: "Where they leave room.",
    });
    renderCompetitors();
    renderMarketAnalysis();
    saveState();
  });

  $("#evidenceLedger").addEventListener("input", (event) => {
    const card = event.target.closest("[data-evidence]");
    const field = event.target.dataset.evidenceField;
    if (!card || !field) return;
    const index = Number(card.dataset.evidence);
    state.evidence[index][field] = field === "confidence" ? Number(event.target.value) : event.target.value;
    if (field === "confidence") {
      $(`#evidenceConfidence${index}`).textContent = `${event.target.value}/10`;
    }
    renderProofGaps();
    renderNegotiation();
    renderMeetingAgenda();
    renderReport();
    saveState();
  });

  $("#evidenceLedger").addEventListener("click", (event) => {
    const index = event.target.dataset.removeEvidence;
    if (index === undefined) return;
    if (state.evidence.length <= 1) {
      showToast("Keep at least one proof item in the ledger.");
      return;
    }
    state.evidence.splice(Number(index), 1);
    renderEvidenceLedger();
    renderProofGaps();
    renderNegotiation();
    renderMeetingAgenda();
    renderReport();
    saveState();
  });

  $("#addEvidence").addEventListener("click", () => {
    const weakest = proofGaps()[0]?.stakeholder || stakeholders[0];
    state.evidence.push({
      claim: `A key claim for ${weakest.name.toLowerCase()} is still unproven.`,
      stakeholder: weakest.id,
      method: "Experiment",
      proof: weakest.proof,
      confidence: 2,
    });
    renderEvidenceLedger();
    renderProofGaps();
    renderNegotiation();
    renderMeetingAgenda();
    renderReport();
    saveState();
  });

  $("#negotiationTable").addEventListener("input", (event) => {
    const stakeholderId = event.target.dataset.position;
    if (!stakeholderId) return;
    state.stakeholderPositions[stakeholderId] = Number(event.target.value);
    renderNegotiation();
    renderMeetingAgenda();
    renderProofGaps();
    renderReport();
    saveState();
  });

  $("#stakeholderFocus").addEventListener("change", (event) => {
    state.stakeholderFocus = event.target.value;
    renderPlaybook();
    saveState();
  });

  $("#gateBoard").addEventListener("click", (event) => {
    const button = event.target.closest("[data-focus]");
    if (!button) return;
    state.stakeholderFocus = button.dataset.focus;
    $("#stakeholderFocus").value = state.stakeholderFocus;
    renderPlaybook();
    saveState();
  });

  $("#loadExample").addEventListener("click", () => {
    Object.assign(state, {
      idea: "AI replenishment planner for independent grocery stores",
      customer: "Owner-operators of 1-10 location grocery stores",
      model: "subscription",
      promise: "reduce stockouts and food waste within 30 days",
      scores: {
        pain: 8,
        evidence: 6,
        market: 7,
        solution: 8,
        distribution: 6,
        economics: 7,
        team: 7,
        defensibility: 5,
        timing: 8,
        risk: 6,
      },
      scenario: {
        price: 89,
        customers: 240,
        grossMargin: 78,
        cac: 130,
        monthlyBurn: 26000,
        cash: 180000,
      },
      extraConcerns: [],
      stakeholderFocus: "customer",
      evidence: [
        {
          claim: "Store owners lose money from stockouts and expired inventory.",
          stakeholder: "customer",
          method: "Interview",
          proof: "Interview 12 owner-operators and quantify weekly waste plus missed sales.",
          confidence: 7,
        },
        {
          claim: "A focused grocery wedge is reachable without enterprise sales.",
          stakeholder: "founder",
          method: "Pilot",
          proof: "Recruit 5 stores through local associations and run a 14-day reorder pilot.",
          confidence: 6,
        },
        {
          claim: "The economics support a subscription business.",
          stakeholder: "investor",
          method: "Unit model",
          proof: "Show CAC under $180, monthly gross profit above $65 per store, and churn risk below 3%.",
          confidence: 5,
        },
        {
          claim: "Data handling is low-risk and auditable.",
          stakeholder: "regulator",
          method: "Policy review",
          proof: "Document data sources, consent, retention, and human override for recommendations.",
          confidence: 5,
        },
      ],
      stakeholderPositions: {
        founder: 7,
        investor: 5,
        customer: 6,
        team: 7,
        partner: 5,
        regulator: 5,
      },
      validation: {
        tam: 4200000000,
        samPercent: 8,
        somPercent: 1.5,
        searchPhrase: "reduce grocery inventory waste",
        validationChannel: "concierge pilot",
        reach: 300,
        signupTarget: 10,
        interviewTarget: 12,
      },
      pmf: {
        veryDisappointed: 12,
        somewhatDisappointed: 14,
        notDisappointed: 4,
        noLongerUses: 2,
        segment: "independent grocery owner-operators who reorder weekly",
        alternative: "spreadsheet plus POS reports",
        experimentType: "concierge",
      },
      competitors: [
        {
          name: "Inventory spreadsheet",
          segment: "Status quo",
          price: "Free",
          strength: "Every owner already knows how to use it.",
          weakness: "No forecasting, alerts, or ordering intelligence.",
        },
        {
          name: "Retail POS inventory module",
          segment: "Incumbent SaaS",
          price: "$99-299 per month",
          strength: "Integrated with checkout and purchasing data.",
          weakness: "Built for reporting, not proactive replenishment decisions.",
        },
        {
          name: "Local operations consultant",
          segment: "Service provider",
          price: "$1,000+ per project",
          strength: "Personalized recommendations and accountability.",
          weakness: "Costly and not continuously available.",
        },
      ],
      competitorScores: {
        saturation: 6,
        innovation: 7,
        differentiation: 7,
        trustGap: 6,
        priceGap: 7,
      },
    });
    renderAll();
    renderSliders();
    renderScenarioInputs();
    renderCompetitors();
    renderEvidenceLedger();
    showToast("Sample idea loaded");
  });

  $("#resetAll").addEventListener("click", () => {
    localStorage.removeItem("startup-viability-studio");
    window.location.reload();
  });

  $("#addConcern").addEventListener("click", () => {
    const target = prompt("Stakeholder id: founder, investor, customer, team, partner, regulator");
    if (!stakeholders.some((item) => item.id === target)) {
      showToast("Use one of the listed stakeholder ids.");
      return;
    }
    const text = prompt("What concern should be tracked?");
    if (!text) return;
    state.extraConcerns.push({ target, text });
    renderStakeholders();
    saveState();
  });

  $("#copyReport").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(reportText());
      showToast("Report copied");
    } catch {
      showToast("Copy failed. Select the report text manually.");
    }
  });

  $("#copyLaunchPlan").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(launchPlanText());
      showToast("Launch plan copied");
    } catch {
      showToast("Copy failed. Try from a secure browser context.");
    }
  });

  $("#copyPmfSurvey").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(pmfSurveyText());
      showToast("PMF survey copied");
    } catch {
      showToast("Copy failed. Try from a secure browser context.");
    }
  });

  $("#exportWorkspace").addEventListener("click", () => {
    downloadFile("startup-viability-workspace.json", JSON.stringify(state, null, 2));
    showToast("Workspace exported");
  });

  $("#importWorkspace").addEventListener("click", () => {
    $("#workspaceFile").click();
  });

  $("#workspaceFile").addEventListener("change", async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    try {
      const imported = JSON.parse(await file.text());
      Object.assign(state, imported);
      saveState();
      renderSliders();
      renderScenarioInputs();
      renderStakeholderFocusOptions();
      renderCompetitors();
      renderEvidenceLedger();
      renderAll();
      showToast("Workspace imported");
    } catch {
      showToast("Import failed. Use a valid JSON export.");
    } finally {
      event.target.value = "";
    }
  });

  $("#copyIssuePack").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(issuePackText());
      showToast("Issue pack copied");
    } catch {
      showToast("Copy failed. Try from a secure browser context.");
    }
  });

  $("#saveSnapshot").addEventListener("click", () => {
    state.snapshots.push(currentSnapshot());
    renderPortfolio();
    saveState();
    showToast("Idea snapshot saved");
  });

  $("#snapshotGrid").addEventListener("click", (event) => {
    const loadId = event.target.dataset.loadSnapshot;
    const deleteId = event.target.dataset.deleteSnapshot;
    if (loadId) {
      const snapshot = state.snapshots.find((item) => item.id === loadId);
      if (!snapshot) return;
      applySnapshot(snapshot);
      renderSliders();
      renderScenarioInputs();
      renderCompetitors();
      renderAll();
      showToast("Snapshot loaded");
    }
    if (deleteId) {
      state.snapshots = state.snapshots.filter((item) => item.id !== deleteId);
      renderPortfolio();
      saveState();
    }
  });
}

loadState();
renderSliders();
renderScenarioInputs();
renderStakeholderFocusOptions();
renderCompetitors();
renderEvidenceLedger();
renderExperimentOptions();
bindEvents();
renderAll();
