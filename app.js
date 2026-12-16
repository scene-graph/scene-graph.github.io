const tracks = [
  {
    id: "parsing",
    num: "I",
    title: "Scene Graph Generation / Parsing",
    blurb: "From static 2D perception to universal cross-modal and 4D dynamic scene graphs.",
    papers: [
      {
        code: "4D-LLM",
        venue: "CVPR 2025 · Highlight",
        title: "Learning 4D Panoptic Scene Graph Generation from Rich 2D Visual Scene",
        tldr: "End-to-end 4D panoptic scene graph generation with a 4D LLM, chained open-vocabulary inference, and 2D-to-4D transfer learning against scarce 4D supervision.",
        modality: "4D",
        graph: {
          nodes: [["person", 22, 38], ["cup", 52, 18, 1], ["sofa", 30, 78], ["table", 78, 62]],
          edges: [[0, 1, "holding"], [0, 2, "sitting on"], [1, 3, "placed on"]],
          frames: true,
        },
        links: [
          { label: "Project", url: "https://sqwu.top/PSG-4D-LLM/" },
          { label: "Paper", url: "https://arxiv.org/abs/2503.15019" },
        ],
      },
      {
        code: "USG",
        venue: "CVPR 2025 · Highlight",
        title: "Universal Scene Graph Generation",
        tldr: "Universal Scene Graphs capture modality-invariant and modality-specific semantics for any combination of text, image, video and 3D inputs, parsed by USG-Par.",
        image: "assets/research/usg.webp",
        imageAlt: "Universal scene graph built from text, image, video and 3D point cloud views of the same scene.",
        links: [
          { label: "Project", url: "https://sqwu.top/USG/" },
          { label: "Paper", url: "https://arxiv.org/pdf/2503.15005" },
        ],
      },
    ],
  },
  {
    id: "reasoning",
    num: "II",
    title: "Scene-Graph-aided Cross-modal Comprehension / Reasoning",
    blurb: "Scene graphs as alignment scaffolds for video-language learning, 3D description, captioning, IE and translation.",
    papers: [
      {
        code: "Finsta",
        venue: "IEEE TPAMI 2024",
        title: "Enhancing Video-Language Representations with Structural Spatio-Temporal Alignment",
        tldr: "A plug-and-play scene graph framework that adds fine-grained spatial and temporal text-video alignment, improving 13 video-language models on 12 datasets.",
        modality: "Video + Text",
        graph: {
          nodes: [["man", 20, 30], ["horse", 50, 58, 1], ["field", 82, 78], ["hat", 52, 16]],
          edges: [[0, 1, "riding"], [1, 2, "running on"], [0, 3, "wearing"]],
          frames: true,
        },
        links: [{ label: "Paper", url: "https://arxiv.org/abs/2406.19255" }],
      },
      {
        code: "Go3D-S2G",
        venue: "ACL 2023",
        title: "Generating Visual Spatial Description via Holistic 3D Scene Understanding",
        tldr: "Target-centered 3D spatial scene graphs make visual spatial descriptions more faithful and diverse than 2D-only baselines.",
        modality: "3D",
        graph: {
          nodes: [["sofa", 46, 50, 1], ["lamp", 16, 22], ["table", 78, 76], ["window", 82, 20]],
          edges: [[1, 0, "left of"], [2, 0, "in front of"], [3, 0, "behind"]],
        },
        links: [
          { label: "Paper", url: "https://arxiv.org/abs/2305.11768" },
          { label: "Code", url: "https://github.com/zhaoyucs/VSD" },
        ],
      },
      {
        code: "Cross2StrA",
        venue: "ACL 2023",
        title: "Cross2StrA: Unpaired Cross-lingual Image Captioning with Cross-lingual Cross-modal Structure-pivoted Alignment",
        tldr: "Scene graphs and constituency trees serve as semantic and syntactic pivots to transfer captioning across modalities and languages.",
        modality: "Image + Text",
        graph: {
          nodes: [["dog", 22, 60, 1], ["frisbee", 56, 22], ["grass", 50, 84], ["EN ⇄ ZH", 84, 54, 2]],
          edges: [[0, 1, "catching"], [0, 2, "running on"], [1, 3, "pivot"]],
        },
        links: [{ label: "Paper", url: "https://arxiv.org/abs/2305.12260" }],
      },
      {
        code: "HostSG",
        venue: "ACM MM 2023",
        title: "Constructing Holistic Spatio-Temporal Scene Graph for Video Semantic Role Labeling",
        tldr: "A holistic spatio-temporal scene graph with a scene-event hierarchy improves salient event understanding for video semantic role labeling.",
        modality: "Video",
        graph: {
          nodes: [["cook (event)", 50, 16, 1], ["chef", 18, 56], ["onion", 50, 80], ["knife", 82, 56]],
          edges: [[0, 1, "agent"], [0, 2, "patient"], [0, 3, "instrument"]],
          frames: true,
        },
        links: [{ label: "Paper", url: "https://arxiv.org/abs/2308.05081" }],
      },
      {
        code: "MRE-ISE",
        venue: "ACL 2023 · Paper Award Nomination",
        title: "Information Screening whilst Exploiting! Multimodal Relation Extraction with Feature Denoising and Multimodal Topic Modeling",
        tldr: "Visual and textual scene graphs are fused into one cross-modal graph, denoised with a graph information bottleneck, and enriched with multimodal topics for relation extraction.",
        modality: "Image + Text",
        graph: {
          nodes: [["player", 20, 34, 1], ["team", 74, 26], ["trophy", 46, 76], ["noise", 86, 78, 3]],
          edges: [[0, 1, "member of"], [0, 2, "holding"], [2, 3, "pruned"]],
        },
        links: [
          { label: "Paper", url: "https://arxiv.org/abs/2305.11719" },
          { label: "Code", url: "https://github.com/ChocoWu/MRE-ISE" },
        ],
      },
      {
        code: "VSH",
        venue: "ACL 2023",
        title: "Scene Graph as Pivoting: Inference-time Image-free Unsupervised Multimodal Machine Translation with Visual Scene Hallucination",
        tldr: "Pseudo visual scene graphs are hallucinated from text, so multimodal translation runs without images at inference time.",
        modality: "Text → visual SG",
        graph: {
          nodes: [["girl", 20, 50, 1], ["umbrella", 54, 22], ["rain", 84, 40, 3], ["street", 58, 80, 3]],
          edges: [[0, 1, "holding"], [1, 2, "under"], [0, 3, "walking on"]],
        },
        links: [
          { label: "Paper", url: "https://arxiv.org/abs/2305.12256" },
          { label: "Code", url: "https://github.com/scofield7419/UMMT-VSH" },
        ],
      },
    ],
  },
  {
    id: "generation",
    num: "III",
    title: "Scene-Graph-aided Cross-modal Generation",
    blurb: "Scene structure as explicit guidance and imagination space for faithful text-to-image and text-to-video synthesis.",
    papers: [
      {
        code: "LayoutLLM-T2I",
        venue: "ACM MM 2023",
        title: "LayoutLLM-T2I: Eliciting Layout Guidance from LLM for Text-to-Image Generation",
        tldr: "An LLM plans scene layouts from the prompt, and object-interaction diffusion turns them into higher-faithfulness images.",
        modality: "Text → Image",
        graph: {
          nodes: [["cat", 26, 58, 1], ["sofa", 52, 80], ["lamp", 82, 30], ["cushion", 30, 22]],
          edges: [[0, 1, "lying on"], [2, 1, "beside"], [3, 0, "next to"]],
          boxes: true,
        },
        links: [
          { label: "Project", url: "https://layoutllm-t2i.github.io/" },
          { label: "Paper", url: "https://arxiv.org/pdf/2308.05095" },
        ],
      },
      {
        code: "Salad",
        venue: "NeurIPS 2024",
        title: "Imagine That! Abstract-to-Intricate Text-to-Image Synthesis with Scene Graph Hallucination Diffusion",
        tldr: "Scene graph hallucination expands abstract prompts into richer scene structures before structure-guided diffusion renders the image.",
        modality: "Text → Image",
        graph: {
          nodes: [["morning", 18, 30, 1], ["coffee", 50, 58, 3], ["table", 80, 82, 3], ["window", 78, 22, 3]],
          edges: [[0, 1, "evokes"], [1, 2, "on"], [0, 3, "light through"]],
        },
        links: [
          { label: "Paper", url: "https://openreview.net/forum?id=hSTaTBIUCj" },
          { label: "Code", url: "https://github.com/ChocoWu/T2I-Salad" },
        ],
      },
      {
        code: "Dysen-VDM",
        venue: "CVPR 2024",
        title: "Dysen-VDM: Empowering Dynamics-aware Text-to-Video Diffusion with LLMs",
        tldr: "LLM-planned dynamic scene graphs give text-to-video diffusion better action ordering, temporal coherence and motion.",
        modality: "Text → Video",
        graph: {
          nodes: [["boy", 16, 58, 1], ["ball", 48, 34], ["goal", 84, 56], ["grass", 46, 84]],
          edges: [[0, 1, "kicks"], [1, 2, "flies into"], [0, 3, "running on"]],
          frames: true,
        },
        links: [
          { label: "Project", url: "https://haofei.vip/Dysen-VDM/" },
          { label: "Paper", url: "https://arxiv.org/abs/2308.13812" },
        ],
      },
    ],
  },
];

const SVG_NS = "http://www.w3.org/2000/svg";

function esc(s) {
  return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
}

function curve(x1, y1, x2, y2, bend = 0.18) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const cx = mx - dy * bend;
  const cy = my + dx * bend;
  return { d: `M${x1},${y1} Q${cx},${cy} ${x2},${y2}`, lx: (x1 + 2 * cx + x2) / 4, ly: (y1 + 2 * cy + y2) / 4 };
}

function miniGraph(paper, idx) {
  const W = 480;
  const H = 300;
  const g = paper.graph;
  const px = (v) => 40 + (v / 100) * (W - 80);
  const py = (v) => 34 + (v / 100) * (H - 68);
  const nodes = g.nodes.map(([label, x, y, kind = 0]) => ({ label, x: px(x), y: py(y), kind }));
  let out = `<svg class="mini" viewBox="0 0 ${W} ${H}" role="img" aria-label="Schematic scene graph for ${esc(paper.code)}">`;
  out += `<defs><marker id="arr${idx}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="mini__arrow"/></marker></defs>`;
  if (g.frames) {
    for (let i = 0; i < 3; i++) {
      out += `<rect class="mini__frame" x="${W - 132 + i * 14}" y="${16 + i * 8}" width="96" height="60" rx="8" />`;
    }
  }
  if (g.boxes) {
    nodes.forEach((n) => {
      out += `<rect class="mini__box" x="${n.x - 46}" y="${n.y - 30}" width="92" height="60" rx="6" />`;
    });
  }
  g.edges.forEach(([a, b, rel]) => {
    const A = nodes[a];
    const B = nodes[b];
    const ang = Math.atan2(B.y - A.y, B.x - A.x);
    const r = 15;
    const c = curve(A.x + Math.cos(ang) * r, A.y + Math.sin(ang) * r, B.x - Math.cos(ang) * (r + 4), B.y - Math.sin(ang) * (r + 4));
    const dashed = A.kind === 3 || B.kind === 3 ? " mini__edge--dash" : "";
    out += `<path class="mini__edge${dashed}" d="${c.d}" marker-end="url(#arr${idx})" />`;
    const w = rel.length * 6.6 + 16;
    out += `<g class="mini__rel"><rect x="${c.lx - w / 2}" y="${c.ly - 11}" width="${w}" height="22" rx="11"/><text x="${c.lx}" y="${c.ly + 4}">${esc(rel)}</text></g>`;
  });
  nodes.forEach((n) => {
    const cls = ["mini__node", n.kind === 1 ? "is-focus" : "", n.kind === 2 ? "is-alt" : "", n.kind === 3 ? "is-ghost" : ""].join(" ");
    out += `<g class="${cls}"><circle cx="${n.x}" cy="${n.y}" r="12"/><circle class="core" cx="${n.x}" cy="${n.y}" r="4.5"/>`;
    const below = n.y < H / 2 ? n.y - 20 : n.y + 30;
    out += `<text x="${n.x}" y="${below}">${esc(n.label)}</text></g>`;
  });
  out += `</svg>`;
  return out;
}

function renderTracks() {
  const root = document.getElementById("track-root");
  if (!root) return;
  let idx = 0;
  root.innerHTML = tracks
    .map((track) => {
      const counter = document.getElementById(`count-${track.id}`);
      if (counter) counter.textContent = track.papers.length;
      const cards = track.papers
        .map((p) => {
          idx += 1;
          const media = p.image
            ? `<img src="${p.image}" alt="${esc(p.imageAlt)}" loading="lazy" />`
            : `${miniGraph(p, idx)}<span class="mini__tag">${esc(p.modality)} · schematic</span>`;
          const links = p.links
            .map((l, i) => `<a class="btn ${i === 0 ? "btn--solid" : ""}" href="${l.url}" target="_blank" rel="noreferrer">${l.label}</a>`)
            .join("");
          return `
          <article class="card card--paper ${idx % 2 === 0 ? "is-flip" : ""}">
            <span class="spine-node" aria-hidden="true"></span>
            <div class="card__media ${p.image ? "card__media--img" : "card__media--graph"}">${media}</div>
            <div class="card__body">
              <div class="badges"><span class="badge badge--code">${esc(p.code)}</span><span class="badge">${esc(p.venue)}</span></div>
              <h3>${esc(p.title)}</h3>
              <p class="justify">${esc(p.tldr)}</p>
              <div class="actions">${links}</div>
            </div>
          </article>`;
        })
        .join("");
      return `
      <div class="track" id="track-${track.id}">
        <div class="section-head">
          <span class="section-node section-node--num" aria-hidden="true">${track.num}</span>
          <div>
            <p class="eyebrow"><span class="dot"></span> Track ${track.num}</p>
            <h2>${esc(track.title)}</h2>
            <p class="section-blurb">${esc(track.blurb)}</p>
          </div>
        </div>
        <div class="spine">${cards}</div>
      </div>`;
    })
    .join("");
}

function heroGraph() {
  const svg = document.getElementById("hero-graph");
  if (!svg) return;
  const W = 560;
  const H = 400;
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  const nodes = [
    { id: "cyclist", x: 84, y: 150, k: 0, up: 1 },
    { id: "bicycle", x: 104, y: 312, k: 0 },
    { id: "traffic light", x: 206, y: 70, k: 1, up: 1 },
    { id: "tree", x: 336, y: 124, k: 0, up: 1 },
    { id: "car", x: 236, y: 236, k: 0 },
    { id: "woman", x: 444, y: 214, k: 0, up: 1 },
    { id: "leash", x: 384, y: 296, k: 1 },
    { id: "dog", x: 268, y: 346, k: 1 },
    { id: "bench", x: 486, y: 342, k: 0 },
    { id: "lamppost", x: 488, y: 84, k: 0, up: 1 },
  ];
  const edges = [
    [0, 1, "riding"],
    [2, 3, "near"],
    [4, 3, "parked by"],
    [5, 6, "holding"],
    [6, 7, "tied to"],
    [7, 8, "next to"],
    [9, 5, "above"],
    [0, 4, "passing"],
    [3, 9, "beside"],
  ];
  nodes.forEach((n, i) => {
    n.bx = n.x;
    n.by = n.y;
    n.ph = i * 1.7;
    n.amp = 6 + (i % 3) * 2;
  });
  const mk = (tag, attrs, parent = svg) => {
    const el = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    parent.appendChild(el);
    return el;
  };
  const defs = mk("defs", {});
  const grad = mk("radialGradient", { id: "halo" }, defs);
  mk("stop", { offset: "0%", "stop-color": "currentColor", "stop-opacity": "0.35" }, grad);
  mk("stop", { offset: "100%", "stop-color": "currentColor", "stop-opacity": "0" }, grad);
  const mark = mk("marker", { id: "hero-arr", viewBox: "0 0 10 10", refX: "9", refY: "5", markerWidth: "6", markerHeight: "6", orient: "auto-start-reverse" }, defs);
  mk("path", { d: "M0,0 L10,5 L0,10 z", class: "hg__arrow" }, mark);

  const eLayer = mk("g", { class: "hg__edges" });
  const lLayer = mk("g", { class: "hg__labels" });
  const nLayer = mk("g", { class: "hg__nodes" });
  const eEls = edges.map(([a, b, rel], i) => {
    const path = mk("path", { class: "hg__edge" + (i % 3 === 1 ? " is-coral" : ""), "marker-end": "url(#hero-arr)" }, eLayer);
    const g = mk("g", { class: "hg__rel" }, lLayer);
    const w = rel.length * 7 + 18;
    const rect = mk("rect", { width: w, height: 22, rx: 11 }, g);
    const text = mk("text", {}, g);
    text.textContent = rel;
    return { a, b, path, rect, text, w };
  });
  const nEls = nodes.map((n) => {
    const g = mk("g", { class: "hg__node" + (n.k ? " is-coral" : ""), tabindex: "0" }, nLayer);
    const halo = mk("circle", { r: 30, class: "halo", fill: "url(#halo)" }, g);
    const ring = mk("circle", { r: 15, class: "ring" }, g);
    const core = mk("circle", { r: 6, class: "core" }, g);
    const label = mk("text", { class: "lbl" }, g);
    label.textContent = n.id;
    return { g, halo, ring, core, label };
  });

  const draw = (t) => {
    nodes.forEach((n, i) => {
      n.x = n.bx + Math.sin(t / 2600 + n.ph) * n.amp;
      n.y = n.by + Math.cos(t / 3100 + n.ph * 0.8) * n.amp * 0.8;
      const e = nEls[i];
      [e.halo, e.ring, e.core].forEach((c) => {
        c.setAttribute("cx", n.x.toFixed(1));
        c.setAttribute("cy", n.y.toFixed(1));
      });
      e.label.setAttribute("x", n.x.toFixed(1));
      e.label.setAttribute("y", (n.y + (n.up ? -24 : 34)).toFixed(1));
    });
    eEls.forEach((e) => {
      const A = nodes[e.a];
      const B = nodes[e.b];
      const ang = Math.atan2(B.y - A.y, B.x - A.x);
      const c = curve(A.x + Math.cos(ang) * 17, A.y + Math.sin(ang) * 17, B.x - Math.cos(ang) * 20, B.y - Math.sin(ang) * 20, 0.14);
      e.path.setAttribute("d", c.d);
      e.rect.setAttribute("x", (c.lx - e.w / 2).toFixed(1));
      e.rect.setAttribute("y", (c.ly - 11).toFixed(1));
      e.text.setAttribute("x", c.lx.toFixed(1));
      e.text.setAttribute("y", (c.ly + 4).toFixed(1));
    });
  };

  nEls.forEach((e, i) => {
    const on = () => {
      svg.classList.add("is-focus");
      e.g.classList.add("is-lit");
      eEls.forEach((ed) => {
        if (ed.a === i || ed.b === i) {
          ed.path.classList.add("is-lit");
          ed.rect.parentNode.classList.add("is-lit");
          nEls[ed.a === i ? ed.b : ed.a].g.classList.add("is-lit");
        }
      });
    };
    const off = () => {
      svg.classList.remove("is-focus");
      svg.querySelectorAll(".is-lit").forEach((el) => el.classList.remove("is-lit"));
    };
    e.g.addEventListener("mouseenter", on);
    e.g.addEventListener("mouseleave", off);
    e.g.addEventListener("focus", on);
    e.g.addEventListener("blur", off);
  });

  draw(0);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reduce.matches) return;
  let visible = true;
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
    }).observe(svg);
  }
  const loop = (t) => {
    if (visible && !reduce.matches) draw(t);
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

function activeNav() {
  const links = [...document.querySelectorAll(".nav a")];
  const targets = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if (!("IntersectionObserver" in window)) return;
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${en.target.id}`));
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  targets.forEach((t) => obs.observe(t));
}

renderTracks();
heroGraph();
activeNav();
