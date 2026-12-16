const tracks = [
  {
    id: "parsing",
    num: "I",
    title: "Scene Graph Generation / Parsing",
    blurb: "From static 2D perception to universal cross-modal and 4D dynamic scene graphs.",
    papers: [
      {
        code: "OmniSG",
        anchor: "omnisg",
        isNew: true,
        venue: "AAAI 2027 Workshop (GSR-VLM)",
        title: "OmniSG: Omni-modal Scene Graph Parser",
        tldr: "A training-free parser that produces grounded, open-vocabulary scene graphs for images, videos and 3D scenes, and also handles text and RGB-D input. Node-First parsing grounds every object before relations are predicted.",
        image: "assets/works/omnisg.webp",
        imageAlt: "Open-vocabulary scene graphs parsed by OmniSG from an image, a video with relation timelines, and a 3D point cloud.",
        fig: "Fig. 1",
        links: [
          { label: "Paper", url: "https://arxiv.org/abs/2612.16466" },
          { label: "Code", url: "https://github.com/scene-graph/OmniSG" },
        ],
      },
      {
        code: "4D-LLM",
        venue: "CVPR 2025 · Highlight",
        title: "Learning 4D Panoptic Scene Graph Generation from Rich 2D Visual Scene",
        tldr: "End-to-end 4D panoptic scene graph generation with a 4D LLM, chained open-vocabulary inference, and 2D-to-4D transfer learning against scarce 4D supervision.",
        image: "assets/works/4d-llm.webp",
        imageAlt: "4D panoptic scene graph: RGB-D video frames with panoptic masks above time-spanning relation triplets such as person-1 holding cup-1.",
        fig: "Fig. 1a",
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
        fig: "Fig. 1",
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
        image: "assets/works/finsta.webp",
        imageAlt: "A sentence parsed into a textual scene graph and a video parsed into per-frame dynamic scene graphs linked over time.",
        fig: "Fig. 1",
        links: [{ label: "Paper", url: "https://arxiv.org/abs/2406.19255" }],
      },
      {
        code: "Go3D-S2G",
        venue: "ACL 2023",
        title: "Generating Visual Spatial Description via Holistic 3D Scene Understanding",
        tldr: "Target-centered 3D spatial scene graphs make visual spatial descriptions more faithful and diverse than 2D-only baselines.",
        image: "assets/works/go3d-s2g.webp",
        imageAlt: "2D versus 3D spatial modeling of two cars, and a scene graph whose subgraphs yield diverse spatial descriptions.",
        fig: "Fig. 1",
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
        image: "assets/works/cross2stra.webp",
        imageAlt: "Pivot-based cross-lingual captioning errors, visual versus language scene graphs, and English versus Chinese constituency trees.",
        fig: "Fig. 1",
        links: [{ label: "Paper", url: "https://arxiv.org/abs/2305.12260" }],
      },
      {
        code: "HostSG",
        venue: "ACM MM 2023",
        title: "Constructing Holistic Spatio-Temporal Scene Graph for Video Semantic Role Labeling",
        tldr: "A holistic spatio-temporal scene graph with a scene-event hierarchy improves salient event understanding for video semantic role labeling.",
        image: "assets/works/hostsg.webp",
        imageAlt: "HostSG construction: video clips, key frames, per-clip dynamic scene graphs, merged and linked into one holistic spatio-temporal scene graph.",
        fig: "Fig. 2a",
        links: [{ label: "Paper", url: "https://arxiv.org/abs/2308.05081" }],
      },
      {
        code: "MRE-ISE",
        venue: "ACL 2023 · Paper Award Nomination",
        title: "Information Screening whilst Exploiting! Multimodal Relation Extraction with Feature Denoising and Multimodal Topic Modeling",
        tldr: "Visual and textual scene graphs are fused into one cross-modal graph, denoised with a graph information bottleneck, and enriched with multimodal topics for relation extraction.",
        image: "assets/works/mre-ise.webp",
        imageAlt: "A sentence and an image parsed into a textual scene graph and a visual scene graph with object, relation and attribute nodes.",
        fig: "Fig. 2",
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
        image: "assets/works/vsh.webp",
        imageAlt: "Training uses language and visual scene graphs; at test time the visual scene graph is hallucinated from the language scene graph.",
        fig: "Fig. 2",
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
        image: "assets/works/layoutllm-t2i.webp",
        imageAlt: "Framework: ChatGPT induces a layout from the prompt; text, relation and layout encoders condition a layout-aware diffusion U-Net.",
        fig: "Fig. 2",
        links: [
          { label: "Project", url: "https://layoutllm-t2i.github.io/" },
          { label: "Paper", url: "https://arxiv.org/pdf/2308.05095" },
        ],
      },
      {
        code: "Salad",
        venue: "NeurIPS 2023",
        title: "Imagine That! Abstract-to-Intricate Text-to-Image Synthesis with Scene Graph Hallucination Diffusion",
        tldr: "Scene graph hallucination expands abstract prompts into richer scene structures before structure-guided diffusion renders the image.",
        image: "assets/works/salad.webp",
        imageAlt: "Failures of enriched prompts beside the proposed pipeline: an initial scene graph is imagined into an enriched scene graph, then rendered.",
        fig: "Fig. 1",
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
        image: "assets/works/dysen-vdm.webp",
        imageAlt: "Dysen-VDM architecture: a dynamic scene manager plans actions and enriched dynamic scene graphs that condition a 3D-UNet video diffusion model.",
        fig: "Fig. 2",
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
          const media = `<a class="fig" href="${p.image}" data-zoom aria-label="Open ${esc(p.code)} ${esc(p.fig)} at full size"><img src="${p.image}" alt="${esc(p.imageAlt)}" loading="lazy" /></a><span class="fig__tag">${esc(p.fig)} · click to enlarge</span>`;
          const links = p.links
            .map((l, i) => `<a class="btn ${i === 0 ? "btn--solid" : ""}" href="${l.url}" target="_blank" rel="noreferrer">${l.label}</a>`)
            .join("");
          return `
          <article class="card card--paper${idx % 2 === 0 ? " is-flip" : ""}${p.isNew ? " card--new" : ""}"${p.anchor ? ` id="${p.anchor}"` : ""}>
            <span class="spine-node" aria-hidden="true"></span>
            <div class="card__media card__media--fig">${media}</div>
            <div class="card__body">
              <div class="badges"><span class="badge badge--code">${esc(p.code)}</span>${p.isNew ? '<span class="badge badge--coral">New</span>' : ""}<span class="badge">${esc(p.venue)}</span></div>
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

function figureZoom() {
  const dlg = document.createElement("dialog");
  dlg.className = "lightbox";
  dlg.innerHTML = `<button class="lightbox__close" type="button" aria-label="Close">&times;</button><img alt="" /><p class="lightbox__cap"></p>`;
  document.body.appendChild(dlg);
  if (typeof dlg.showModal !== "function") return;
  const img = dlg.querySelector("img");
  const cap = dlg.querySelector(".lightbox__cap");
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-zoom]");
    if (!a) return;
    e.preventDefault();
    const src = a.querySelector("img");
    img.src = a.getAttribute("href");
    img.alt = src ? src.alt : "";
    const card = a.closest(".card");
    const code = card ? card.querySelector(".badge--code") : null;
    const tag = card ? card.querySelector(".fig__tag") : null;
    cap.textContent = [code && code.textContent, tag && tag.textContent.split(" · ")[0]].filter(Boolean).join(" · ");
    dlg.showModal();
  });
  dlg.addEventListener("click", (e) => {
    if (e.target !== img) dlg.close();
  });
}

renderTracks();
heroGraph();
figureZoom();
activeNav();
