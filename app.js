const profileForm = document.getElementById("profileForm");
const emptyState = document.getElementById("emptyState");
const results = document.getElementById("results");
const segmentsEl = document.getElementById("segments");
const insightsEl = document.getElementById("insights");
const actionsEl = document.getElementById("actions");

const valueBand = (aov) => {
  if (aov >= 1000) return "high";
  if (aov >= 200) return "mid";
  return "low";
};

const scaleBand = (customers) => {
  if (customers >= 100000) return "mass";
  if (customers >= 10000) return "broad";
  return "focused";
};

const churnRisk = (goal, stage) => {
  const risk = goal === "Increase retention" ? "high" : "moderate";
  if (stage === "Enterprise" && risk === "moderate") return "low";
  return risk;
};

const buildSegments = (profile) => {
  const vb = valueBand(profile.aov);
  const sb = scaleBand(profile.customers);

  const segments = [
    {
      title: "Core Revenue Drivers",
      description: `Customers with ${vb} basket value and repeat behavior. Prioritize expansion revenue and loyalty programs.`,
      size: sb === "mass" ? "30-40%" : "20-30%",
    },
    {
      title: "Growth Opportunity Accounts",
      description: `Customers with clear product fit but underutilized features. Create lifecycle nudges and education campaigns.`,
      size: sb === "focused" ? "25-35%" : "15-25%",
    },
    {
      title: "At-Risk / Price-Sensitive",
      description: `Users likely to churn from pricing pressure or poor onboarding. Offer targeted onboarding and flexible packaging.`,
      size: "20-30%",
    },
  ];

  if (profile.businessModel === "B2B") {
    segments.push({
      title: "Strategic Enterprise Prospects",
      description: "High-potential accounts requiring multi-stakeholder selling and account-based marketing.",
      size: "10-15%",
    });
  }

  if (profile.industry === "E-commerce") {
    segments.push({
      title: "Seasonal High Intent Buyers",
      description: "Customers with campaign-driven spikes in intent. Use event-based bundling and timed promotions.",
      size: "10-20%",
    });
  }

  return segments;
};

const buildInsights = (profile) => {
  const revenuePerCustomer = profile.revenue / profile.customers;
  const potentialLift = Math.round(profile.revenue * 0.12);

  return [
    `Estimated annual revenue per customer is $${Math.round(revenuePerCustomer).toLocaleString()}.`,
    `Retention risk is ${churnRisk(profile.goal, profile.stage)} based on your current goal and stage.`,
    `A focused segmentation strategy could unlock around $${potentialLift.toLocaleString()} incremental annual revenue.`
  ];
};

const buildActions = (profile) => {
  const actions = [
    "Create a segmentation dashboard tracking conversion, retention, and CLV by segment.",
    "Launch one personalized campaign per segment and compare uplift against generic messaging.",
    "Align product, marketing, and sales on one shared segment definition document.",
  ];

  if (profile.goal === "Increase retention") {
    actions.push("Implement a 30/60/90-day customer health scoring model and trigger save offers proactively.");
  }

  if (profile.goal === "Expand into new market") {
    actions.push("Run a geo-based pilot with a dedicated acquisition budget before full rollout.");
  }

  return actions;
};

profileForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const profile = {
    industry: document.getElementById("industry").value,
    businessModel: document.getElementById("businessModel").value,
    stage: document.getElementById("stage").value,
    revenue: Number(document.getElementById("revenue").value),
    customers: Number(document.getElementById("customers").value),
    aov: Number(document.getElementById("aov").value),
    goal: document.getElementById("goal").value,
  };

  const segments = buildSegments(profile);
  const insights = buildInsights(profile);
  const actions = buildActions(profile);

  segmentsEl.innerHTML = segments
    .map(
      (segment) => `
      <article class="segment">
        <h4>${segment.title}</h4>
        <p>${segment.description}</p>
        <strong>Estimated size:</strong> ${segment.size}
      </article>
    `
    )
    .join("");

  insightsEl.innerHTML = insights.map((item) => `<li>${item}</li>`).join("");
  actionsEl.innerHTML = actions.map((item) => `<li>${item}</li>`).join("");

  emptyState.classList.add("hidden");
  results.classList.remove("hidden");
});
