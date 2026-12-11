/**
 * In-browser stand-in for the NEXUS API, used only by the static demo build (VITE_DEMO=true, e.g. GitHub Pages).
 * It serves a small synthetic corpus (the same alpha/beta/gamma papers as docs/examples/sample_report.md) and
 * answers chat by extracting sentences, like the backend's offline mock LLM. Nothing leaves the browser and
 * state resets on reload. It exists so people can click through the UI without running the stack.
 */
import evaluationRaw from "../../../experiments/results/latest.json?raw";
import { DEMO_EMAIL, DEMO_PASSWORD } from "./demo";

type Json = Record<string, unknown>;

const NOW = () => new Date().toISOString();
const ago = (min: number) => new Date(Date.now() - min * 60_000).toISOString();
let seq = 100;
const nid = (p: string) => `${p}-${(++seq).toString(36)}`;


const ORG = "org-demo";
const users = [
  { id: "u-admin", org_id: ORG, email: DEMO_EMAIL, full_name: "Demo Admin", role: "admin", department: "Research", is_active: true },
  { id: "u-editor", org_id: ORG, email: "editor@nexus.ai", full_name: "Riya Sen", role: "editor", department: "Research", is_active: true },
  { id: "u-viewer", org_id: ORG, email: "viewer@nexus.ai", full_name: "Kabir Das", role: "viewer", department: "Product", is_active: true },
];
let me = users[0]!;

const collections = [
  { id: "col-papers", name: "Transformer papers", description: "Synthetic papers on attention variants", is_restricted: false },
  { id: "col-internal", name: "Internal notes", description: "Restricted lab notes", is_restricted: true },
];

interface Chunk { id: string; doc: string; page: number; section: string; text: string }
const docs = [
  { id: "doc-alpha", collection_id: "col-papers", title: "alpha", filename: "alpha.pdf", doc_type: "pdf", department: "Research", language: "en", status: "ready", current_version: 1, created_at: ago(4300) },
  { id: "doc-beta", collection_id: "col-papers", title: "beta", filename: "beta.pdf", doc_type: "pdf", department: "Research", language: "en", status: "ready", current_version: 1, created_at: ago(4200) },
  { id: "doc-gamma", collection_id: "col-papers", title: "gamma", filename: "gamma.pdf", doc_type: "pdf", department: "Research", language: "en", status: "ready", current_version: 1, created_at: ago(4100) },
  { id: "doc-notes", collection_id: "col-internal", title: "Q4 benchmark notes", filename: "q4-notes.md", doc_type: "md", department: "Research", language: "en", status: "ready", current_version: 2, created_at: ago(900) },
];
const chunks: Chunk[] = [
  { id: "ch-a1", doc: "doc-alpha", page: 1, section: "1. METHODS", text: "The Alpha Transformer uses sparse attention over local windows. We train on the WikiText dataset using the Adam optimizer." },
  { id: "ch-a2", doc: "doc-alpha", page: 2, section: "2. RESULTS", text: "Alpha Transformer reaches perplexity of 18.3 on WikiText." },
  { id: "ch-a3", doc: "doc-alpha", page: 2, section: "3. LIMITATIONS", text: "Alpha Transformer suffers from quadratic memory on very long sequences. Future work remains open for hardware efficient kernels." },
  { id: "ch-b1", doc: "doc-beta", page: 1, section: "1. METHODS", text: "The Beta Transformer builds on the Alpha Transformer with linear attention. We evaluate the Beta Transformer on the WikiText dataset." },
  { id: "ch-b2", doc: "doc-beta", page: 2, section: "2. RESULTS", text: "Beta Transformer reaches perplexity of 21.9 on WikiText." },
  { id: "ch-b3", doc: "doc-beta", page: 2, section: "3. LIMITATIONS", text: "A limitation of the Beta Transformer is reduced accuracy on copy tasks. Whether linear attention scales to billions of parameters is an open problem." },
  { id: "ch-g1", doc: "doc-gamma", page: 1, section: "1. METHODS", text: "The Gamma Transformer uses convolutional token mixing and the C4 corpus." },
  { id: "ch-g2", doc: "doc-gamma", page: 2, section: "2. RESULTS", text: "Gamma Transformer reaches accuracy of 71.2 percent on the GLUE benchmark." },
  { id: "ch-n1", doc: "doc-notes", page: 1, section: "Benchmarks", text: "Hybrid retrieval with reciprocal rank fusion beat dense-only search on the synthetic benchmark. Latency stayed under 20 ms per query." },
];
const docOf = (id: string) => docs.find((d) => d.id === id)!;

// ---------- retrieval (lexical overlap, enough to make the demo answer on topic)
const STOP = new Set("the a an of on in and or to is are with for what which how does do we our by at as it its vs".split(" "));
const terms = (s: string) => s.toLowerCase().match(/[a-z0-9.]+/g)?.map((t) => t.replace(/\.$/, "")).filter((t) => t && !STOP.has(t)) ?? [];
function rank(query: string, k = 5) {
  const q = new Set(terms(query));
  const scored = chunks.map((c) => {
    const ts = terms(c.text + " " + docOf(c.doc).title);
    const hit = ts.filter((t) => q.has(t)).length;
    return { c, score: q.size ? hit / Math.sqrt(ts.length) : 0 };
  }).filter((x) => x.score > 0).sort((a, b) => b.score - a.score);
  return (scored.length ? scored : chunks.slice(0, 3).map((c) => ({ c, score: 0.05 }))).slice(0, k);
}
const sentences = (t: string) => t.split(/(?<=\.)\s+/).filter(Boolean);

function citation(c: Chunk, id: number, quote: string) {
  const d = docOf(c.doc);
  return { id, chunk_id: c.id, document_id: d.id, title: d.title, filename: d.filename, page_start: c.page, page_end: c.page, section: c.section, version: d.current_version, is_current: true, quote, quotes: [quote] };
}

const TRACE: [string, string, number][] = [
  ["classify", "orchestrator", 3], ["research", "research", 2], ["retrieve_branch", "retrieval", 11], ["graph_branch", "knowledge_graph", 7],
  ["fuse_rerank", "retrieval", 4], ["evaluate_evidence", "retrieval", 2], ["analyze", "analytical", 3], ["generate", "report", 18],
  ["verify_facts", "verification", 6], ["validate_citations", "verification", 2], ["quality", "quality_control", 2], ["finalize", "orchestrator", 1],
];

const runs: Json[] = [];
const conversations: { id: string; title: string; updated_at: string; messages: Json[] }[] = [];

function answer(query: string, conversationId?: string | null) {
  const top = rank(query, 4);
  const cits: ReturnType<typeof citation>[] = [];
  const parts: string[] = [];
  for (const { c } of top) {
    const s = sentences(c.text).find((x) => terms(x).some((t) => terms(query).includes(t))) ?? sentences(c.text)[0]!;
    if (cits.some((x) => x.quote === s)) continue;
    cits.push(citation(c, cits.length + 1, s));
    parts.push(`${s} [${cits.length}]`);
    if (cits.length === 3) break;
  }
  const conv = conversations.find((c) => c.id === conversationId) ?? (() => {
    const c = { id: nid("cv"), title: query.slice(0, 60), updated_at: NOW(), messages: [] as Json[] };
    conversations.unshift(c);
    return c;
  })();
  const run_id = nid("run");
  const result = {
    run_id, status: "completed", conversation_id: conv.id, answer: parts.join(" "), answer_status: "grounded", citations: cits,
    verification: { supported: cits.length, weak: 0, unsupported: 0, claims_total: cits.length, claims_kept: cits.length, citation_coverage: 1, judge_used: false,
      claims: cits.map((c, i) => ({ index: i, text: c.quote, status: "supported", reason: "quote_found_in_source", coverage: 1 })) },
    quality: { relevance: 0.82, completeness: 0.71, groundedness: 1, citation_coverage: 1, evidence_confidence: Math.min(0.95, 0.45 + (top[0]?.score ?? 0)), reasons: [] },
    analysis: {}, query_class: /compare|vs|differ/i.test(query) ? "comparison" : "factoid", intent: "answer_question", plan: { name: "hybrid" }, queries: [query],
    confidence: { score: 0.74, coverage: 0.86, top_score: Number((top[0]?.score ?? 0).toFixed(3)), margin: 0.12 },
    evidence: top.map(({ c, score }, i) => ({ chunk_id: c.id, document_id: c.doc, title: docOf(c.doc).title, page_start: c.page, section: c.section, version: 1,
      score: Number(score.toFixed(3)), scores: { dense: Number((score * 0.9).toFixed(3)), sparse: Number(score.toFixed(3)), rrf: Number((1 / (60 + i + 1)).toFixed(4)) }, ranks: { dense: i + 1, sparse: i + 1 }, snippet: c.text.slice(0, 140) })),
    graph: { seeds: [{ id: "e-alpha", name: "Alpha Transformer", type: "MODEL" }], edges: 3, documents: 2 }, injection_sanitized: 0, review: null, errors: [],
    trace: TRACE.map(([node, agent, ms]) => ({ node, agent, ms })), llm_usage: { calls: 1, prompt_tokens: 412, completion_tokens: 64, by_task: { generate: 1 } },
  };
  conv.updated_at = NOW();
  conv.messages.push({ id: nid("m"), role: "user", content: query, citations: [], verification: {}, created_at: NOW() });
  conv.messages.push({ id: nid("m"), role: "assistant", content: result.answer, citations: cits, verification: result.verification, created_at: NOW() });
  runs.unshift({ ...result, query, created_at: NOW(), error: null, next: [], state_keys: ["query", "evidence", "answer", "citations"], pending_review: null });
  return result;
}
answer("What dataset does the Alpha Transformer train on?");
answer("Compare the perplexity of Alpha and Beta on WikiText");

// ---------- graph
const entities = [
  { id: "e-alpha", name: "Alpha Transformer", type: "MODEL", aliases: ["Alpha"], mentions: 4 },
  { id: "e-beta", name: "Beta Transformer", type: "MODEL", aliases: ["Beta"], mentions: 4 },
  { id: "e-gamma", name: "Gamma Transformer", type: "MODEL", aliases: ["Gamma"], mentions: 2 },
  { id: "e-wikitext", name: "WikiText", type: "DATASET", aliases: [], mentions: 4 },
  { id: "e-c4", name: "C4", type: "DATASET", aliases: ["C4 corpus"], mentions: 1 },
  { id: "e-glue", name: "GLUE", type: "BENCHMARK", aliases: [], mentions: 1 },
  { id: "e-sparse", name: "sparse attention", type: "METHOD", aliases: [], mentions: 1 },
  { id: "e-linear", name: "linear attention", type: "METHOD", aliases: [], mentions: 2 },
  { id: "e-adam", name: "Adam", type: "METHOD", aliases: ["Adam optimizer"], mentions: 1 },
];
const rel: [string, string, string, string][] = [
  ["e-alpha", "USES", "e-sparse", "ch-a1"], ["e-alpha", "TRAINED_ON", "e-wikitext", "ch-a1"], ["e-alpha", "USES", "e-adam", "ch-a1"],
  ["e-beta", "BUILDS_ON", "e-alpha", "ch-b1"], ["e-beta", "USES", "e-linear", "ch-b1"], ["e-beta", "EVALUATED_ON", "e-wikitext", "ch-b1"],
  ["e-gamma", "TRAINED_ON", "e-c4", "ch-g1"], ["e-gamma", "EVALUATED_ON", "e-glue", "ch-g2"],
];
const ent = (id: string) => entities.find((e) => e.id === id)!;
const chunk = (id: string) => chunks.find((c) => c.id === id)!;

function graphQuery(query: string, depth: number) {
  const q = query.toLowerCase();
  const seeds = entities.filter((e) => q.includes(e.name.toLowerCase().split(" ")[0]!.toLowerCase()) || e.aliases.some((a) => q.includes(a.toLowerCase())));
  const start = seeds.length ? seeds : [entities[0]!];
  const nodes: Record<string, Json> = {};
  start.forEach((s) => (nodes[s.id] = { id: s.id, name: s.name, type: s.type, depth: 0 }));
  const edges: Json[] = [];
  for (let d = 1; d <= depth; d++) {
    for (const [s, p, t, cid] of rel) {
      const sIn = s in nodes, tIn = t in nodes;
      if (!(sIn || tIn) || edges.some((e) => e["source_id"] === s && e["target_id"] === t)) continue;
      const other = sIn ? t : s;
      if (!(other in nodes)) nodes[other] = { id: other, name: ent(other).name, type: ent(other).type, depth: d };
      const c = chunk(cid);
      edges.push({ source_id: s, predicate: p, target_id: t, confidence: 0.9, depth: d, chunk_id: cid, document_id: c.doc, title: docOf(c.doc).title, page: c.page, evidence: c.text });
    }
  }
  const docIds = new Set(edges.map((e) => e["document_id"]));
  return {
    seeds: start.map(({ id, name, type }) => ({ id, name, type })), nodes, edges, documents: docIds.size,
    hits: rank(query, 3).map(({ c, score }) => ({ chunk_id: c.id, document_id: c.doc, title: docOf(c.doc).title, page_start: c.page, section: c.section, text: c.text, score })),
  };
}

// ---------- reports, memory, admin
const reportContent = {
  title: "Research report: transformer architectures", topic: "transformer architectures", generated_at: ago(600),
  documents: ["doc-beta", "doc-alpha", "doc-gamma"].map((id) => ({ document_id: id, title: docOf(id).title, filename: docOf(id).filename, versions: [1], pages: [1, 2] })),
  executive_summary: [
    { text: "The Gamma Transformer uses convolutional token mixing and the C4 corpus.", citations: [1] },
    { text: "We evaluate the Beta Transformer on the WikiText dataset.", citations: [3] },
    { text: "A limitation of the Beta Transformer is reduced accuracy on copy tasks.", citations: [5] },
  ],
  sections: [
    { id: "methods", title: "Methodologies and Architectures", blocks: [{ type: "list", items: [
      { text: "The Gamma Transformer uses convolutional token mixing and the C4 corpus.", citations: [1] },
      { text: "The Alpha Transformer uses sparse attention over local windows.", citations: [2] },
      { text: "The Beta Transformer builds on the Alpha Transformer with linear attention.", citations: [3] }] }] },
    { id: "results", title: "Reported Quantitative Results", blocks: [
      { type: "table", columns: ["Document", "Reported result (verbatim)", "Numbers", "Page"], rows: [
        { cells: ["alpha", "Alpha Transformer reaches perplexity of 18.3 on WikiText.", "18.3", "2"], citations: [7] },
        { cells: ["beta", "Beta Transformer reaches perplexity of 21.9 on WikiText.", "21.9", "2"], citations: [8] },
        { cells: ["gamma", "Gamma Transformer reaches accuracy of 71.2 percent on the GLUE benchmark.", "71.2", "2"], citations: [4] }] },
      { type: "note", text: "Results are quoted as written. Values from different datasets, metrics or settings are not normalised and may not be comparable." }] },
    { id: "limitations", title: "Limitations", blocks: [{ type: "list", items: [
      { text: "A limitation of the Beta Transformer is reduced accuracy on copy tasks.", citations: [5] },
      { text: "Alpha Transformer suffers from quadratic memory on very long sequences.", citations: [6] }] }] },
    { id: "gaps", title: "Research Gaps Stated in the Sources", blocks: [{ type: "list", items: [
      { text: "Future work remains open for hardware efficient kernels.", citations: [6] },
      { text: "Whether linear attention scales to billions of parameters is an open problem.", citations: [5] }] }] },
  ],
  citations: [
    citation(chunk("ch-g1"), 1, "The Gamma Transformer uses convolutional token mixing and the C4 corpus."),
    citation(chunk("ch-a1"), 2, "The Alpha Transformer uses sparse attention over local windows."),
    citation(chunk("ch-b1"), 3, "We evaluate the Beta Transformer on the WikiText dataset."),
    citation(chunk("ch-g2"), 4, "Gamma Transformer reaches accuracy of 71.2 percent on the GLUE benchmark."),
    citation(chunk("ch-b3"), 5, "A limitation of the Beta Transformer is reduced accuracy on copy tasks."),
    citation(chunk("ch-a3"), 6, "Alpha Transformer suffers from quadratic memory on very long sequences."),
    citation(chunk("ch-a2"), 7, "Alpha Transformer reaches perplexity of 18.3 on WikiText."),
    citation(chunk("ch-b2"), 8, "Beta Transformer reaches perplexity of 21.9 on WikiText."),
  ],
  verification: { claims_total: 14, claims_kept: 14, unsupported_removed: [], dropped_at_final_check: [] },
  coverage_notes: ["3 document(s) analysed from 3 with retrieved evidence."],
  method: { statement: "Extractive report built from retrieved, page-cited evidence; every number and quote checked against its source.", llm: "mock-llm", reranker: "lexical",
    warning: "Generated in offline mock mode: the language model only extracts sentences, so this report does not reflect real model quality." },
};
const reports: Json[] = [{ id: "rep-1", title: reportContent.title, topic: reportContent.topic, status: "completed",
  progress: [{ step: "retrieve", detail: "3 documents", at: ago(601) }, { step: "verify", detail: "14/14 claims kept", at: ago(600) }],
  error: null, content: reportContent, created_at: ago(602), updated_at: ago(600) }];

const memory: Json[] = [
  { id: "mem-1", kind: "preference", scope_id: "u-admin", key: "answer_style", value: "concise", expires_at: null, updated_at: ago(1200) },
  { id: "mem-2", kind: "preference", scope_id: "u-admin", key: "default_collection", value: "Transformer papers", expires_at: null, updated_at: ago(1100) },
];
const contexts = [{ id: "ctx-1", name: "Attention efficiency survey", goal: "Collect evidence on memory cost of attention variants", pinned: ["doc-alpha", "doc-beta"],
  findings: [{ id: "f-1", hidden: false, title: "alpha", quote: "Alpha Transformer suffers from quadratic memory on very long sequences.", note: "Key motivation", page_start: 2, document_id: "doc-alpha", chunk_id: "ch-a3" }] as Json[] }];

const audit = [
  ["auth.login", "u-admin", null, 5], ["document.upload", "u-editor", "doc-notes", 900], ["report.create", "u-admin", "rep-1", 602],
  ["collection.access_grant", "u-admin", "col-internal", 1500], ["policy.pii_redacted", null, "doc-notes", 899],
].map(([action, user_id, resource, m], i) => ({ id: `au-${i}`, action, user_id, resource, detail: {}, created_at: ago(m as number) }));

const connectorsList = [{ id: "con-drive", name: "Research Drive", kind: "google_drive", collection_id: "col-papers", acl_mode: "strict", enabled: true, interval_minutes: 60,
  last_sync_at: ago(45), has_cursor: true, last_run: { id: "cr-1", status: "completed", stats: { added: 3, updated: 0, deleted: 0, skipped: 1 }, error: null, started_at: ago(46), finished_at: ago(45) } }];

function agenticRun(goal: string) {
  const top = rank(goal, 2);
  const steps = [
    { id: "s1", wave: 1, tool: "search", purpose: "Find evidence for the goal", args: { query: goal }, depends_on: [], ok: true, error: null, ms: 12, summary: `${top.length} passages` },
    { id: "s2", wave: 1, tool: "graph", purpose: "Find related entities", args: { query: goal, depth: 2 }, depends_on: [], ok: true, error: null, ms: 8, summary: "3 relations" },
    { id: "s3", wave: 2, tool: "calculator", purpose: "Compare reported numbers", args: { expression: "21.9 - 18.3" }, depends_on: ["s1"], ok: true, error: null, ms: 1, summary: "3.6" },
  ];
  const cits = top.map(({ c }, i) => ({ id: i + 1, title: docOf(c.doc).title, filename: docOf(c.doc).filename, page_start: c.page, quote: sentences(c.text)[0]! }));
  return { id: nid("ag"), goal, status: "completed", error: null, result: {
    answer: cits.map((c) => `${c.quote} [${c.id}]`).join(" "), answer_status: "grounded", citations: cits, steps, planner: ["rule"], stopped_reason: "goal_answered",
    budget: { steps_used: 3, max_steps: 8, waves_used: 2, max_waves: 4 }, computations: [{ expression: "21.9 - 18.3", result: 3.6 }] } };
}

// ---------- router
class Reply { constructor(public status: number, public body?: unknown) {} }
const ok = (b: unknown) => new Reply(200, b);
const notFound = () => new Reply(404, { error: { code: "not_found", message: "Not found in the demo dataset" } });
const readOnly = () => new Reply(403, { error: { code: "demo_read_only", message: "This action is disabled in the static demo. Run the full stack to try it." } });

function route(method: string, path: string, q: URLSearchParams, body: Json): Reply | Response {
  const m = (re: RegExp) => re.exec(path);
  let r: RegExpExecArray | null;
  const G = method === "GET", P = method === "POST";

  if (P && path === "/auth/login") {
    const u = users.find((x) => x.email === body["email"]);
    if (!u) return new Reply(401, { error: { code: "invalid_credentials", message: `Use ${DEMO_EMAIL} / ${DEMO_PASSWORD}` } });
    me = u;
    return ok({ access_token: `demo.${u.id}`, token_type: "bearer", expires_in: 3600 });
  }
  if (P && path === "/auth/register") return readOnly();
  if (G && path === "/auth/me") return ok(me);
  if (P && path === "/auth/users") return readOnly();

  if (G && path === "/collections") return ok(collections);
  if (P && (path === "/collections" || /\/access$/.test(path))) return readOnly();
  if (G && path === "/documents") return ok(docs.filter((d) => !q.get("collection_id") || d.collection_id === q.get("collection_id")));
  if ((r = m(/^\/documents\/([^/]+)$/))) return G ? (docs.some((d) => d.id === r![1]) ? ok(docOf(r[1]!)) : notFound()) : readOnly();
  if (G && (r = m(/^\/documents\/([^/]+)\/job$/))) return ok({ id: `job-${r[1]}`, document_id: r[1], status: "succeeded", stage: "done", attempts: 1, max_attempts: 3, error: null });
  if (G && (r = m(/^\/documents\/([^/]+)\/chunks$/))) {
    let off = 0;
    return ok(chunks.filter((c) => c.doc === r![1]).map((c, i) => {
      const start = off; off += c.text.length + 1;
      return { id: c.id, level: "child", kind: "text", ordinal: i, text: c.text, page_start: c.page, page_end: c.page, section: c.section,
        char_start: start, char_end: start + c.text.length, token_count: terms(c.text).length + 4, version: 1, is_current: true };
    }));
  }
  if (G && m(/^\/documents\/[^/]+\/figures$/)) return ok([]);
  if (P && m(/^\/collections\/[^/]+\/documents$/)) return readOnly();

  if (P && path === "/search") {
    const query = String(body["query"] ?? "");
    return ok({ mode: String(body["mode"] ?? "hybrid"), collections_searched: collections.length, timings_ms: { dense: 4.1, sparse: 2.3, fuse: 0.4, total: 7.2 }, candidates: { dense: 9, sparse: 6 },
      hits: rank(query, Number(body["top_k"] ?? 5)).map(({ c, score }, i) => { const d = docOf(c.doc); return { chunk_id: c.id, document_id: d.id, collection_id: d.collection_id, title: d.title, filename: d.filename,
        version: 1, is_current: true, page_start: c.page, page_end: c.page, section: c.section, text: c.text, parent_text: null, kind: "text", score, scores: { rrf: score }, ranks: { dense: i + 1, sparse: i + 1 } }; }) });
  }

  if (G && path === "/graph/entities") { const s = (q.get("q") ?? "").toLowerCase(); return ok(entities.filter((e) => e.name.toLowerCase().includes(s))); }
  if (G && (r = m(/^\/graph\/entities\/([^/]+)$/))) {
    const e = entities.find((x) => x.id === r![1]); if (!e) return notFound();
    const es = rel.filter(([s, , t]) => s === e.id || t === e.id);
    return ok({ ...e, mentions: es.map(([, , , cid]) => { const c = chunk(cid); return { chunk_id: cid, document_id: c.doc, page: c.page, section: c.section, title: docOf(c.doc).title }; }),
      edges: es.map(([s, p, t, cid]) => { const c = chunk(cid); return { source: ent(s).name, predicate: p, target: ent(t).name, confidence: 0.9, document_id: c.doc, title: docOf(c.doc).title, page: c.page, evidence: c.text }; }) });
  }
  if (P && path === "/graph/query") return ok(graphQuery(String(body["query"] ?? ""), Number(body["depth"] ?? 2)));

  if (P && path === "/chat") {
    const res = answer(String(body["message"] ?? ""), body["conversation_id"] as string | null);
    if (!body["stream"]) return ok(res);
    return sse(res);
  }
  if (G && path === "/agents/runs") return ok(runs.map((x) => ({ run_id: x["run_id"], status: x["status"], query: x["query"], conversation_id: x["conversation_id"], created_at: x["created_at"] })));
  if (G && (r = m(/^\/agents\/runs\/([^/]+)$/))) { const x = runs.find((y) => y["run_id"] === r![1]); return x ? ok(x) : notFound(); }
  if (m(/^\/agents\/runs\/[^/]+\/resume$/)) return readOnly();
  if (G && path === "/conversations") return ok(conversations.map(({ id, title, updated_at }) => ({ id, title, updated_at })));
  if (G && (r = m(/^\/conversations\/([^/]+)\/messages$/))) return ok(conversations.find((c) => c.id === r![1])?.messages ?? []);
  if (method === "DELETE" && (r = m(/^\/conversations\/([^/]+)$/))) { const i = conversations.findIndex((c) => c.id === r![1]); if (i >= 0) conversations.splice(i, 1); return new Reply(204); }
  if (P && path === "/feedback") return ok({ run_id: body["run_id"], rating: body["rating"], comment: body["comment"] ?? "" });
  if (G && (r = m(/^\/feedback\/([^/]+)$/))) return ok({ run_id: r[1], rating: null, comment: "" });

  if (G && path === "/memory") return ok(memory.filter((x) => !q.get("kind") || x["kind"] === q.get("kind")));
  if (method === "PUT" && (r = m(/^\/memory\/preferences\/(.+)$/))) {
    const key = decodeURIComponent(r[1]!); const ex = memory.find((x) => x["key"] === key);
    if (ex) { ex["value"] = body["value"]; ex["updated_at"] = NOW(); } else memory.push({ id: nid("mem"), kind: "preference", scope_id: me.id, key, value: body["value"], expires_at: null, updated_at: NOW() });
    return ok({ key, value: body["value"] });
  }
  if (method === "DELETE" && (r = m(/^\/memory\/items\/([^/]+)$/))) { const i = memory.findIndex((x) => x["id"] === r![1]); if (i >= 0) memory.splice(i, 1); return new Reply(204); }
  if (method === "DELETE" && path === "/memory") { const n = memory.length; memory.length = 0; return ok({ deleted_items: n, deleted_conversations: 0 }); }
  if (G && path === "/memory/documents/recent") return ok(docs.slice(0, 3).map((d, i) => ({ document_id: d.id, title: d.title, filename: d.filename, action: "viewed", count: 3 - i, last_at: ago(30 * (i + 1)) })));
  if (G && path === "/memory/research-contexts") return ok(contexts.map((c) => ({ id: c.id, name: c.name, goal: c.goal, pinned_documents: c.pinned.length })));
  if (P && path === "/memory/research-contexts") {
    const c = { id: nid("ctx"), name: String(body["name"]), goal: String(body["goal"] ?? ""), pinned: [] as string[], findings: [] as Json[] };
    contexts.push(c); return ok({ id: c.id, name: c.name, goal: c.goal });
  }
  if ((r = m(/^\/memory\/research-contexts\/([^/]+)(\/findings|\/pin)?$/))) {
    const c = contexts.find((x) => x.id === r![1]); if (!c) return notFound();
    if (G) return ok({ id: c.id, name: c.name, goal: c.goal, pinned_documents: c.pinned, findings: c.findings });
    if (method === "DELETE") { contexts.splice(contexts.indexOf(c), 1); return new Reply(204); }
    if (r[2] === "/pin") { c.pinned.push(String(body["document_id"])); return new Reply(204); }
    const ch = chunk(String(body["chunk_id"]));
    if (ch) c.findings.push({ id: nid("f"), hidden: false, title: docOf(ch.doc).title, quote: ch.text, note: String(body["note"] ?? ""), page_start: ch.page, document_id: ch.doc, chunk_id: ch.id });
    return ok({});
  }

  if (G && path === "/reports") return ok(reports.map(({ id, title, topic, status, created_at }) => ({ id, title, topic, status, created_at })));
  if (G && (r = m(/^\/reports\/([^/]+)$/))) { const x = reports.find((y) => y["id"] === r![1]); return x ? ok(x) : notFound(); }
  if (m(/^\/reports/)) return readOnly();

  if (G && path === "/admin/overview") return ok({
    counts: { users: users.length, collections: collections.length, chunks: chunks.length, conversations: conversations.length },
    documents: { ready: docs.length }, ingestion_jobs: { succeeded: docs.length + 1 }, agent_runs: { completed: runs.length }, reports: { completed: reports.length },
    graph: { entities: entities.length, relations: rel.length, mentions: 20 }, feedback: { up: 3, down: 1 },
    runtime: { env: "demo", llm: "mock-llm (in browser)", embedder: "hashing-v1:128", reranker: "lexical", graph_extractor: "rule", human_review_mode: "never", max_retrieval_loops: 2 },
  });
  if (G && path === "/admin/users") return ok(users);
  if (m(/^\/admin\/users\//)) return readOnly();
  if (G && path === "/admin/audit") return ok(audit);
  if (G && path === "/admin/jobs") return ok(docs.map((d) => ({ id: `job-${d.id}`, document_id: d.id, status: "succeeded", stage: "done", attempts: 1, max_attempts: 3, error: null, title: d.title, updated_at: d.created_at })));
  if (P && path === "/agentic/runs") return ok(agenticRun(String(body["goal"] ?? "")));
  if (G && path === "/connectors") return ok(connectorsList);
  if (G && m(/^\/connectors\/[^/]+\/items$/)) return ok([
    { external_id: "drive:1", name: "alpha.pdf", status: "synced", detail: null, document_id: "doc-alpha" },
    { external_id: "drive:2", name: "beta.pdf", status: "synced", detail: null, document_id: "doc-beta" },
    { external_id: "drive:9", name: "budget.xlsx", status: "skipped", detail: "ACL: not shared with this organization", document_id: null }]);
  if (P && m(/^\/connectors\/[^/]+\/sync/)) return ok({ status: "queued" });
  if (G && path === "/evaluation/results") return ok(JSON.parse(evaluationRaw));
  if (G && path === "/health/ready") return ok({ status: "ok" });
  return notFound();
}

function sse(result: ReturnType<typeof answer>): Response {
  const enc = new TextEncoder();
  const ev = (event: string, data: unknown) => enc.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
  const sleep = (ms: number) => new Promise((res) => setTimeout(res, ms));
  const stream = new ReadableStream<Uint8Array>({
    async start(ctl) {
      ctl.enqueue(ev("run", { run_id: result.run_id, conversation_id: result.conversation_id }));
      for (const t of result.trace) {
        await sleep(180);
        ctl.enqueue(ev("agent", { node: t.node, agent: t.agent, ms: t.ms, detail: {} }));
        if (t.node === "fuse_rerank") ctl.enqueue(ev("evidence", { count: result.evidence.length, documents: new Set(result.evidence.map((e) => e.document_id)).size }));
      }
      for (const word of result.answer.split(/(?<= )/)) { await sleep(25); ctl.enqueue(ev("delta", { text: word })); }
      ctl.enqueue(ev("done", { result }));
      ctl.close();
    },
  });
  return new Response(stream, { status: 200, headers: { "content-type": "text/event-stream" } });
}

/** Drop-in replacement for window.fetch used by ApiClient in the demo build. */
export const demoFetch: typeof fetch = async (input, init) => {
  const url = new URL(typeof input === "string" ? input : input instanceof URL ? input.href : input.url, location.origin);
  const path = url.pathname.replace(/^.*?\/api(?=\/)/, "");
  let body: Json = {};
  if (typeof init?.body === "string") { try { body = JSON.parse(init.body) as Json; } catch { /* not JSON */ } }
  await new Promise((r) => setTimeout(r, 120));
  const out = route((init?.method ?? "GET").toUpperCase(), path, url.searchParams, body);
  if (out instanceof Response) return out;
  return out.status === 204 ? new Response(null, { status: 204 }) : new Response(JSON.stringify(out.body), { status: out.status, headers: { "content-type": "application/json" } });
};

