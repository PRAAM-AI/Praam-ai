// Industry explorer. The default view in industries.html shows the first industry from this same data.
(() => {
  const industries = {
    "healthcare": {
      "title": "Healthcare",
      "description": "ArokiyaMedX brings clinical intelligence into governed workflows where care teams need it.",
      "action": "Discuss healthcare workflows ↗",
      "image": "assets/industry-healthcare.webp",
      "alt": "Connected AI systems for healthcare",
      "uses": [
        {
          "text": "Clinical case review with physician sign-off",
          "product": "ArokiyaMedX",
          "status": "proto",
          "label": "Prototype"
        },
        {
          "text": "Mapping medical terms to standard ontologies",
          "product": "ArokiyaMedMap",
          "status": "proto",
          "label": "Prototype"
        },
        {
          "text": "Answers from clinical policies and guidelines, with citations",
          "product": "Knowledge Studio",
          "status": "pilot",
          "label": "Available for pilots"
        }
      ]
    },
    "manufacturing": {
      "title": "Manufacturing",
      "description": "PRISM turns sourcing inputs and production requirements into controlled procurement workflows.",
      "action": "Discuss manufacturing workflows ↗",
      "image": "assets/industry-manufacturing.webp",
      "alt": "Connected AI systems for manufacturing",
      "uses": [
        {
          "text": "Supplier RFQs and quote comparison from email",
          "product": "PRISM",
          "status": "pilot",
          "label": "Available for pilots"
        },
        {
          "text": "Plain-English questions and safe updates to production plans",
          "product": "Production Plan Copilot",
          "status": "mvp",
          "label": "MVP"
        },
        {
          "text": "Answers from SOPs and runbooks, with citations",
          "product": "Knowledge Studio",
          "status": "pilot",
          "label": "Available for pilots"
        }
      ]
    },
    "technology": {
      "title": "Technology",
      "description": "The Engineering Productivity Bot gives product and platform teams governed AI support across delivery.",
      "action": "Discuss engineering workflows ↗",
      "image": "assets/industry-technology.webp",
      "alt": "Connected AI systems for technology teams",
      "uses": [
        {
          "text": "Search across engineering docs and connected sources",
          "product": "Praam RAG",
          "status": "pilot",
          "label": "Available for pilots"
        },
        {
          "text": "Planned code changes delivered as draft pull requests",
          "product": "AgentX",
          "status": "proto",
          "label": "Prototype"
        },
        {
          "text": "Help across requirements, code, documentation, and testing",
          "product": "Engineering Productivity Bot",
          "status": "proto",
          "label": "Prototype"
        }
      ]
    },
    "education": {
      "title": "Education",
      "description": "Knowledge Studio gives learning and operations teams grounded answers from their own policies and content.",
      "action": "Discuss education workflows ↗",
      "image": "assets/industry-education.webp",
      "alt": "Connected AI workflow for education",
      "uses": [
        {
          "text": "Answers from policies and handbooks, with citations",
          "product": "Knowledge Studio",
          "status": "pilot",
          "label": "Available for pilots"
        },
        {
          "text": "Search across course and administrative documents",
          "product": "Praam RAG",
          "status": "pilot",
          "label": "Available for pilots"
        },
        {
          "text": "HR policy questions for staff",
          "product": "askHR",
          "status": "dev",
          "label": "In development"
        }
      ]
    },
    "finance": {
      "title": "Finance & lending",
      "description": "FinDoc AI turns financial documents into explainable eligibility decisions, with your own rules in control.",
      "action": "Discuss finance workflows ↗",
      "image": "assets/operations-outcomes.webp",
      "alt": "Illustration of documents, checks, and dashboards for financial workflows",
      "uses": [
        {
          "text": "Loan eligibility from uploaded financial documents",
          "product": "FinDoc AI",
          "status": "mvp",
          "label": "MVP"
        },
        {
          "text": "Answers from credit and compliance policies, with citations",
          "product": "Knowledge Studio",
          "status": "pilot",
          "label": "Available for pilots"
        },
        {
          "text": "Mapping financial terms to the FIBO ontology",
          "product": "ArokiyaMedMap",
          "status": "proto",
          "label": "Prototype"
        }
      ]
    },
    "logistics": {
      "title": "Logistics",
      "description": "Steer turns freight expertise and shipment history into fast, checkable decisions — the AI suggests, your team decides.",
      "action": "Discuss logistics workflows ↗",
      "image": "assets/services-ai-systems.webp",
      "alt": "Illustration of connected systems for logistics workflows",
      "uses": [
        {
          "text": "Freight decisions from shipment history",
          "product": "Steer",
          "status": "poc",
          "label": "Proof of concept"
        },
        {
          "text": "Purchasing and supplier RFQs from email",
          "product": "PRISM",
          "status": "pilot",
          "label": "Available for pilots"
        },
        {
          "text": "Search across contracts and shipping documents",
          "product": "Praam RAG",
          "status": "pilot",
          "label": "Available for pilots"
        }
      ]
    }
  };
  const buttons = document.querySelectorAll(".industry-selector__button");
  const title = document.getElementById("industry-title");
  const description = document.getElementById("industry-description");
  const link = document.getElementById("industry-link");
  const image = document.getElementById("industry-image");
  const features = document.getElementById("industry-features");

  const useItem = (use) => {
    const item = document.createElement("li");
    const text = document.createElement("span");
    text.className = "use-text";
    text.textContent = use.text;
    const product = document.createElement("span");
    product.className = "use-product";
    product.append(`${use.product} `);
    const badge = document.createElement("span");
    badge.className = `status-badge status-${use.status}`;
    badge.textContent = use.label;
    product.append(badge);
    item.append(text, product);
    return item;
  };

  buttons.forEach((button) => button.addEventListener("click", () => {
    const industry = industries[button.dataset.industry];
    buttons.forEach((item) => {
      item.classList.toggle("is-active", item === button);
      item.setAttribute("aria-pressed", item === button);
    });
    title.textContent = industry.title;
    description.textContent = industry.description;
    link.textContent = industry.action;
    image.src = industry.image;
    image.alt = industry.alt;
    features.replaceChildren(...industry.uses.map(useItem));
  }));
})();
