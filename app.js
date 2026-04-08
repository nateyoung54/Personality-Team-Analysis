const teamSizeSelect = document.querySelector("#team-size");
const teamMembersContainer = document.querySelector("#team-members");
const teamForm = document.querySelector("#team-form");
const resultsPanel = document.querySelector("#results-panel");
const resultsTitle = document.querySelector("#results-title");
const resultsSummary = document.querySelector("#results-summary");
const resultsGrid = document.querySelector("#results-grid");

const MBTI_TYPES = [
  {
    code: "INTJ",
    title: "Architect",
    strengths: ["long-range planning", "pattern recognition", "independent judgment"],
    risks: ["can dismiss emotions", "can appear rigid", "may over-trust their own model"],
    communication: "direct, sparse, and future-focused",
    workStyle: "prefers autonomy, competence, and strategic clarity",
  },
  {
    code: "INTP",
    title: "Logician",
    strengths: ["systems thinking", "idea generation", "finding hidden flaws"],
    risks: ["can drift into abstraction", "may delay decisions", "can detach from execution"],
    communication: "curious, probing, and logic-first",
    workStyle: "prefers room to think, challenge assumptions, and refine ideas",
  },
  {
    code: "ENTJ",
    title: "Commander",
    strengths: ["decisiveness", "strategic direction", "driving performance"],
    risks: ["can steamroll others", "may move too fast", "can underweight morale"],
    communication: "blunt, efficient, and outcome-driven",
    workStyle: "prefers momentum, ownership, and measurable progress",
  },
  {
    code: "ENTP",
    title: "Debater",
    strengths: ["creative problem-solving", "adaptability", "challenging stale thinking"],
    risks: ["can create churn", "may lose interest in follow-through", "can argue for sport"],
    communication: "fast, playful, and debate-oriented",
    workStyle: "prefers novelty, freedom, and room to experiment",
  },
  {
    code: "INFJ",
    title: "Advocate",
    strengths: ["pattern reading in people", "mission alignment", "quiet influence"],
    risks: ["can internalize tension", "may become idealistic", "can avoid direct conflict too long"],
    communication: "calm, intentional, and meaning-focused",
    workStyle: "prefers purpose, depth, and trust",
  },
  {
    code: "INFP",
    title: "Mediator",
    strengths: ["values clarity", "creative empathy", "individual understanding"],
    risks: ["can withdraw under pressure", "may personalize criticism", "can resist hard systems"],
    communication: "gentle, reflective, and personal",
    workStyle: "prefers authenticity, flexibility, and meaningful work",
  },
  {
    code: "ENFJ",
    title: "Protagonist",
    strengths: ["mobilizing people", "relationship management", "culture shaping"],
    risks: ["can overextend for harmony", "may over-involve themselves", "can push consensus too hard"],
    communication: "warm, persuasive, and people-centered",
    workStyle: "prefers collaboration, alignment, and visible impact",
  },
  {
    code: "ENFP",
    title: "Campaigner",
    strengths: ["energy", "possibility thinking", "connecting ideas and people"],
    risks: ["can scatter focus", "may avoid routine", "can overpromise"],
    communication: "energetic, expressive, and possibility-heavy",
    workStyle: "prefers variety, human connection, and creative freedom",
  },
  {
    code: "ISTJ",
    title: "Logistician",
    strengths: ["reliability", "process discipline", "operational consistency"],
    risks: ["can resist change", "may become overly strict", "can undervalue ambiguity"],
    communication: "clear, factual, and restrained",
    workStyle: "prefers structure, accountability, and known standards",
  },
  {
    code: "ISFJ",
    title: "Defender",
    strengths: ["follow-through", "support", "practical care for the team"],
    risks: ["can absorb too much", "may avoid pushing back", "can stick to known paths too long"],
    communication: "measured, considerate, and detail-aware",
    workStyle: "prefers clarity, steadiness, and dependable collaboration",
  },
  {
    code: "ESTJ",
    title: "Executive",
    strengths: ["execution", "clarity of standards", "driving order"],
    risks: ["can become controlling", "may undervalue nuance", "can push process over people"],
    communication: "firm, explicit, and decisive",
    workStyle: "prefers structure, role clarity, and visible results",
  },
  {
    code: "ESFJ",
    title: "Consul",
    strengths: ["social cohesion", "responsiveness", "keeping people aligned"],
    risks: ["can be approval-seeking", "may smooth over real tension", "can over-index on group comfort"],
    communication: "friendly, direct, and relationship-aware",
    workStyle: "prefers coordination, appreciation, and clear expectations",
  },
  {
    code: "ISTP",
    title: "Virtuoso",
    strengths: ["calm under pressure", "practical problem-solving", "fast technical adjustment"],
    risks: ["can disengage emotionally", "may resist control", "can under-communicate"],
    communication: "brief, practical, and situational",
    workStyle: "prefers autonomy, hands-on challenges, and low drama",
  },
  {
    code: "ISFP",
    title: "Adventurer",
    strengths: ["steady presence", "taste and instinct", "support through action"],
    risks: ["can avoid direct tension", "may resist rigid systems", "can hold reactions inside"],
    communication: "low-key, personal, and tactful",
    workStyle: "prefers flexibility, respect, and room to operate quietly",
  },
  {
    code: "ESTP",
    title: "Entrepreneur",
    strengths: ["fast action", "risk tolerance", "making things happen now"],
    risks: ["can skip reflection", "may provoke conflict", "can chase short-term wins"],
    communication: "confident, rapid, and blunt",
    workStyle: "prefers speed, freedom, and real-time problem-solving",
  },
  {
    code: "ESFP",
    title: "Entertainer",
    strengths: ["morale", "adaptability", "reading the room in real time"],
    risks: ["can lose focus", "may avoid unpleasant structure", "can under-plan"],
    communication: "engaging, spontaneous, and people-attuned",
    workStyle: "prefers momentum, interaction, and practical flexibility",
  },
];

const TYPE_OPTIONS = MBTI_TYPES.map((type) => ({
  value: type.code,
  label: `${type.code} - ${type.title}`,
}));

const TYPE_MAP = Object.fromEntries(MBTI_TYPES.map((type) => [type.code, type]));

const TEAM_SIZE_MIN = 2;
const TEAM_SIZE_MAX = 8;

for (let size = TEAM_SIZE_MIN; size <= TEAM_SIZE_MAX; size += 1) {
  const option = document.createElement("option");
  option.value = String(size);
  option.textContent = String(size);
  if (size === 4) {
    option.selected = true;
  }
  teamSizeSelect.append(option);
}

teamSizeSelect.addEventListener("change", () => {
  renderMemberRows(Number(teamSizeSelect.value));
});

teamForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const members = collectMembers();
  if (!members) {
    return;
  }

  renderResults(analyzeTeam(members));
});

renderMemberRows(Number(teamSizeSelect.value));

function renderMemberRows(teamSize) {
  teamMembersContainer.innerHTML = "";

  for (let index = 0; index < teamSize; index += 1) {
    const row = document.createElement("div");
    row.className = "member-row";

    const label = document.createElement("div");
    label.className = "member-index";
    label.textContent = `Person ${index + 1}`;

    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.placeholder = "Name";
    nameInput.maxLength = 40;
    nameInput.required = true;
    nameInput.className = "text-input";

    const typeSelect = document.createElement("select");
    typeSelect.required = true;
    typeSelect.className = "select-input";

    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Select type";
    placeholder.disabled = true;
    placeholder.selected = true;
    typeSelect.append(placeholder);

    TYPE_OPTIONS.forEach((typeOption) => {
      const option = document.createElement("option");
      option.value = typeOption.value;
      option.textContent = typeOption.label;
      typeSelect.append(option);
    });

    row.append(label, nameInput, typeSelect);
    teamMembersContainer.append(row);
  }
}

function collectMembers() {
  const rows = Array.from(teamMembersContainer.querySelectorAll(".member-row"));

  const members = rows.map((row, index) => {
    const name = row.querySelector('input[type="text"]').value.trim();
    const type = row.querySelector("select").value;

    if (!name || !type) {
      row.classList.add("member-row-error");
      return null;
    }

    row.classList.remove("member-row-error");
    return {
      id: `${name}-${index}`,
      name,
      type,
      profile: TYPE_MAP[type],
    };
  });

  return members.some((member) => member === null) ? null : members;
}

function analyzeTeam(members) {
  const counts = countDimensions(members);
  const duplicates = findDuplicateTypes(members);
  const pairInsights = buildPairInsights(members);
  const missingDimensions = findUnderrepresentedDimensions(counts);

  return {
    teamName: `${members.length}-person team`,
    snapshot: buildSnapshot(members, counts, duplicates),
    strengths: buildStrengths(members, counts, duplicates),
    weaknesses: buildWeaknesses(counts, duplicates, members.length),
    blindSpots: buildBlindSpots(missingDimensions),
    communication: buildCommunication(counts, members),
    decisions: buildDecisionStyle(counts),
    conflict: buildConflictPattern(counts, pairInsights.watchOutPairs),
    partnerships: pairInsights.bestPairs,
    tensionPairs: pairInsights.watchOutPairs,
    recommendations: buildRecommendations(counts, duplicates, pairInsights.watchOutPairs, members.length),
  };
}

function countDimensions(members) {
  const counts = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
  members.forEach((member) => {
    member.type.split("").forEach((letter) => {
      counts[letter] += 1;
    });
  });
  return counts;
}

function buildSnapshot(members, counts, duplicates) {
  const lines = [];
  lines.push(`Composition: ${members.map((member) => `${member.name} (${member.type})`).join(", ")}.`);

  const dominantAxes = [
    buildAxisSummary("E", "I", counts, "outward-processing", "private-processing"),
    buildAxisSummary("S", "N", counts, "practical detail", "pattern and possibility"),
    buildAxisSummary("T", "F", counts, "logic-first decisions", "people-first decisions"),
    buildAxisSummary("J", "P", counts, "structure", "adaptability"),
  ].filter(Boolean);

  if (dominantAxes.length > 0) {
    lines.push(`Dominant pattern: ${dominantAxes.join("; ")}.`);
  }
  if (duplicates.length > 0) {
    lines.push(`Type concentration: ${duplicates.join("; ")}.`);
  }

  return lines;
}

function buildStrengths(members, counts, duplicates) {
  const items = [
    describeAxisStrength("E", "I", counts, "moves fast through discussion", "thinks before speaking", "gets both airtime and reflection"),
    describeAxisStrength("S", "N", counts, "anchors on facts and execution", "sees patterns and future moves", "blends strategy with reality"),
    describeAxisStrength("T", "F", counts, "can make hard calls without flinching", "protects trust and team buy-in", "balances logic with people impact"),
    describeAxisStrength("J", "P", counts, "drives closure and accountability", "stays flexible when reality shifts", "can both plan and adapt"),
  ];

  topRepeatedAttributes(members, "strengths").forEach((attribute) => {
    items.push(`Repeated edge: ${attribute}.`);
  });

  duplicates.forEach((entry) => {
    items.push(`Concentrated strength: ${entry} can create a clear operating style instead of mixed signals.`);
  });

  return dedupe(items).slice(0, 6);
}

function buildWeaknesses(counts, duplicates, teamSize) {
  const items = [];

  if (counts.E === teamSize) items.push("Nobody naturally slows the room down. Expect fast opinions, interruptions, and premature consensus.");
  if (counts.I === teamSize) items.push("The room may under-signal disagreement. Important concerns can stay unspoken until late.");
  if (counts.N === teamSize) items.push("This team can get drunk on possibilities and underbuild the operating detail.");
  if (counts.S === teamSize) items.push("This team can protect what works and miss the bigger shift coming.");
  if (counts.T === teamSize) items.push("The group can become technically right and relationally ineffective.");
  if (counts.F === teamSize) items.push("The group can avoid hard calls to preserve comfort.");
  if (counts.J === teamSize) items.push("The team may over-plan, close too early, and punish iteration.");
  if (counts.P === teamSize) items.push("The team may keep options open so long that accountability gets fuzzy.");

  duplicates.forEach((entry) => {
    items.push(`Type concentration risk: ${entry} can amplify the same blind spot instead of correcting it.`);
  });

  if (items.length === 0) {
    items.push("The team is not one-note, which helps. The risk is inconsistency: different people will want very different ways of working.");
  }

  return dedupe(items).slice(0, 5);
}

function buildBlindSpots(missingDimensions) {
  if (missingDimensions.length === 0) {
    return ["No single preference is missing outright. The blind spots are more about tension than absence."];
  }

  return missingDimensions.map((dimension) => {
    const lines = {
      I: "Very little private processing. The team may not leave enough space for people to think before committing.",
      E: "Very little external processing. The team may look aligned while important reactions stay hidden.",
      S: "Very little concrete detail orientation. Big ideas may outrun operational reality.",
      N: "Very little long-range or pattern-based thinking. The team may optimize the immediate and miss the strategic move.",
      T: "Very little detached analysis. Standards can get fuzzy when relationships are at stake.",
      F: "Very little relational buffering. Honest feedback may land harder than intended.",
      J: "Very little natural closure. The team may generate options without converting them into decisions.",
      P: "Very little flexibility. The team may force certainty even when the situation needs iteration.",
    };
    return lines[dimension];
  });
}

function buildCommunication(counts, members) {
  const extroverts = members.filter((member) => member.type.includes("E")).map((member) => member.name);
  const introverts = members.filter((member) => member.type.includes("I")).map((member) => member.name);
  const thinkers = members.filter((member) => member.type.includes("T")).map((member) => member.name);
  const feelers = members.filter((member) => member.type.includes("F")).map((member) => member.name);
  const lines = [];

  if (counts.E > counts.I) {
    lines.push(`The room will process out loud. Expect ${formatNames(extroverts)} to shape the pace of conversation.`);
  } else if (counts.I > counts.E) {
    lines.push(`This team will not say everything in the moment. Expect ${formatNames(introverts)} to hold stronger views than they initially show.`);
  } else {
    lines.push("Communication should alternate between fast discussion and slower reflection if the team makes room for both.");
  }

  if (counts.T > counts.F) {
    lines.push(`The default language will lean blunt and analytical, especially from ${formatNames(thinkers)}.`);
  } else if (counts.F > counts.T) {
    lines.push(`The team will care about tone and buy-in, especially through ${formatNames(feelers)}.`);
  } else {
    lines.push("The team has both hard-edged logic and relationship awareness. If managed well, that is a strength instead of a fight.");
  }

  return lines;
}

function buildDecisionStyle(counts) {
  const lines = [];
  if (counts.N > counts.S) lines.push("Decision-making will start with patterns, options, and what could be true next.");
  else if (counts.S > counts.N) lines.push("Decision-making will start with facts, precedents, and what is already knowable.");
  else lines.push("The team can move between future bets and present-day evidence.");

  if (counts.J > counts.P) lines.push("Once the team sees a direction, it will want closure quickly.");
  else if (counts.P > counts.J) lines.push("The team will keep decisions open longer and may resist early lock-in.");
  else lines.push("There is enough tension between closure and flexibility to improve decisions if the group uses it deliberately.");

  return lines;
}

function buildConflictPattern(counts, watchOutPairs) {
  const lines = [];

  if (counts.T > counts.F) lines.push("Conflict will likely show up as bluntness, impatience, and low patience for emotional processing.");
  else if (counts.F > counts.T) lines.push("Conflict will likely show up as avoidance first, resentment second, and directness late.");
  else lines.push("The team has both blunt people and harmony-protecting people. Some members will surface tension while others try to smooth it over.");

  if (watchOutPairs.length > 0) {
    lines.push(`The sharpest friction is likely around ${watchOutPairs.map((pair) => `${pair.left} and ${pair.right}`).join("; ")}.`);
  }

  return lines;
}

function buildRecommendations(counts, duplicates, watchOutPairs, teamSize) {
  const items = ["Use a fixed input order in discussions so the loudest people do not become the default reality."];

  if (counts.N > counts.S) items.push("Force every major idea through one concrete question: what does this look like in execution next week?");
  if (counts.S > counts.N) items.push("Reserve time for second-order thinking. Otherwise the team will optimize what exists and miss what is changing.");
  if (counts.T > counts.F) items.push("Pressure-test decisions for relational fallout before rollout. Being right is not enough if buy-in collapses.");
  if (counts.F > counts.T) items.push("Name the decision owner and deadline. Otherwise comfort can quietly outrank clarity.");
  if (counts.J > counts.P) items.push("Add one explicit challenge step before final decisions so speed does not harden into certainty.");
  if (counts.P > counts.J) items.push("Turn open discussion into visible decisions with owners and dates before the meeting ends.");
  if (duplicates.length > 0) items.push("Do not let the most common type define the team norm by default. Make the minority voices structurally visible.");
  if (watchOutPairs.length > 0 && teamSize <= 5) items.push(`Have ${watchOutPairs[0].left} and ${watchOutPairs[0].right} align early on expectations around pace, detail, and feedback style.`);

  return dedupe(items).slice(0, 6);
}

function buildPairInsights(members) {
  const pairs = [];

  for (let leftIndex = 0; leftIndex < members.length; leftIndex += 1) {
    for (let rightIndex = leftIndex + 1; rightIndex < members.length; rightIndex += 1) {
      const left = members[leftIndex];
      const right = members[rightIndex];
      const leftLetters = left.type.split("");
      const rightLetters = right.type.split("");
      const differences = leftLetters.filter((letter, index) => letter !== rightLetters[index]);
      const similarity = 4 - differences.length;
      const tension = differences.reduce((score, _, index) => {
        const pair = `${leftLetters[index]}${rightLetters[index]}`;
        if (pair.includes("S") && pair.includes("N")) return score + 2;
        if (pair.includes("T") && pair.includes("F")) return score + 2;
        return score + 1;
      }, 0);

      pairs.push({
        left: left.name,
        right: right.name,
        compatibilityScore: similarity,
        tensionScore: tension,
        summary: describePair(left, right),
      });
    }
  }

  return {
    bestPairs: [...pairs]
      .sort((left, right) => right.compatibilityScore - left.compatibilityScore || left.tensionScore - right.tensionScore)
      .slice(0, Math.min(3, pairs.length)),
    watchOutPairs: [...pairs]
      .sort((left, right) => right.tensionScore - left.tensionScore || left.compatibilityScore - right.compatibilityScore)
      .slice(0, Math.min(3, pairs.length)),
  };
}

function describePair(left, right) {
  const issues = [];
  if ((left.type.includes("S") && right.type.includes("N")) || (left.type.includes("N") && right.type.includes("S"))) issues.push("one will want proof while the other wants possibility");
  if ((left.type.includes("T") && right.type.includes("F")) || (left.type.includes("F") && right.type.includes("T"))) issues.push("one will prioritize logic while the other tracks human impact");
  if ((left.type.includes("J") && right.type.includes("P")) || (left.type.includes("P") && right.type.includes("J"))) issues.push("one will want closure while the other wants flexibility");
  if ((left.type.includes("E") && right.type.includes("I")) || (left.type.includes("I") && right.type.includes("E"))) issues.push("they will differ on how fast to process in the room");

  if (issues.length === 0) {
    return `${left.name} and ${right.name} will likely read each other quickly because they approach work in nearly the same way.`;
  }

  return `${issues.join("; ")}.`;
}

function findDuplicateTypes(members) {
  const counts = members.reduce((result, member) => {
    result[member.type] = (result[member.type] || 0) + 1;
    return result;
  }, {});

  return Object.entries(counts)
    .filter(([, count]) => count > 1)
    .map(([type, count]) => `${count}x ${type}`);
}

function findUnderrepresentedDimensions(counts) {
  return Object.entries(counts)
    .filter(([, count]) => count <= 1)
    .map(([letter]) => letter);
}

function renderResults(analysis) {
  resultsPanel.classList.remove("hidden");
  resultsTitle.textContent = `${analysis.teamName} diagnostic`;
  resultsSummary.innerHTML = `
    <div class="summary-card">
      <p class="summary-label">Team snapshot</p>
      ${analysis.snapshot.map((item) => `<p>${item}</p>`).join("")}
    </div>
  `;

  const sections = [
    ["Core strengths", analysis.strengths],
    ["Likely weaknesses", analysis.weaknesses],
    ["Blind spots", analysis.blindSpots],
    ["Communication style", analysis.communication],
    ["Decision-making style", analysis.decisions],
    ["Conflict pattern", analysis.conflict],
    ["Best natural partnerships", analysis.partnerships.map((pair) => `${pair.left} + ${pair.right}: ${pair.summary}`)],
    ["Watch-out pairings", analysis.tensionPairs.map((pair) => `${pair.left} + ${pair.right}: ${pair.summary}`)],
    ["What this team needs", analysis.recommendations],
  ];

  resultsGrid.innerHTML = sections.map(([title, items]) => `
    <article class="result-card">
      <h3>${title}</h3>
      <ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>
    </article>
  `).join("");

  resultsPanel.scrollIntoView({ behavior: "smooth", block: "start" });
}

function buildAxisSummary(primary, secondary, counts, primaryLabel, secondaryLabel) {
  if (counts[primary] === counts[secondary]) return "";
  return counts[primary] > counts[secondary] ? `${primaryLabel} leads` : `${secondaryLabel} leads`;
}

function describeAxisStrength(primary, secondary, counts, primaryText, secondaryText, mixedText) {
  if (counts[primary] > counts[secondary]) return `Natural advantage: this team ${primaryText}.`;
  if (counts[secondary] > counts[primary]) return `Natural advantage: this team ${secondaryText}.`;
  return `Natural advantage: this team ${mixedText}.`;
}

function topRepeatedAttributes(members, key) {
  const counts = {};
  members.forEach((member) => {
    member.profile[key].forEach((value) => {
      counts[value] = (counts[value] || 0) + 1;
    });
  });

  return Object.entries(counts)
    .filter(([, count]) => count > 1)
    .sort((left, right) => right[1] - left[1])
    .slice(0, 2)
    .map(([attribute]) => attribute);
}

function formatNames(names) {
  if (names.length === 0) return "nobody in particular";
  if (names.length === 1) return names[0];
  if (names.length === 2) return `${names[0]} and ${names[1]}`;
  return `${names.slice(0, -1).join(", ")}, and ${names[names.length - 1]}`;
}

function dedupe(items) {
  return [...new Set(items)];
}
