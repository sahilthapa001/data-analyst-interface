import { useState, useMemo } from "react";
import {
  BarChart2,
  FileText,
  Database,
  Search,
  ChevronRight,
  ChevronDown,
  Folder,
  FolderOpen,
  File,
  FlaskConical,
  TestTube,
  Microscope,
  Activity,
  Bell,
  User,
  LogOut,
  Download,
  Filter,
  RefreshCw,
  TrendingUp,
  TrendingDown,
  Minus,
  Table,
  PieChart,
  BarChart,
  X,
  Eye,
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart as ReBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  ScatterChart,
  Scatter,
  ReferenceLine,
} from "recharts";

type NavSection = "explorer" | "analytics" | "reports" | "query";

const ANALYST = { name: "Marcus Delacroix", id: "DA-1093", role: "Principal Data Analyst" };

function cn(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(" ");
}

// ─── Tree Data ────────────────────────────────────────────────────────────────

type TreeNode = {
  id: string;
  label: string;
  type: "study" | "experiment" | "sample-group" | "result-group" | "report-group" | "sample" | "result" | "report";
  meta?: string;
  status?: "active" | "complete" | "flagged" | "archived";
  children?: TreeNode[];
};

const TREE_DATA: TreeNode[] = [
  {
    id: "study-alg4521",
    label: "ALG-4521 / Phase II",
    type: "study",
    status: "active",
    children: [
      {
        id: "exp-alg4521-01",
        label: "EXP-2024-0041 — Dose-Response (Cat Dander)",
        type: "experiment",
        meta: "Started 2024-03-12",
        status: "complete",
        children: [
          {
            id: "sg-alg4521-01",
            label: "Samples (n=40)",
            type: "sample-group",
            children: [
              { id: "smp-001", label: "SMP-20240312-001 · Serum · PT-9912", type: "sample", status: "complete" },
              { id: "smp-002", label: "SMP-20240312-002 · Plasma · PT-8831", type: "sample", status: "complete" },
              { id: "smp-003", label: "SMP-20240312-003 · Whole Blood · PT-7720", type: "sample", status: "flagged" },
              { id: "smp-004", label: "SMP-20240312-004 · Serum · PT-9205", type: "sample", status: "complete" },
              { id: "smp-005", label: "SMP-20240312-005 · Plasma · PT-6614", type: "sample", status: "complete" },
            ],
          },
          {
            id: "rg-alg4521-01",
            label: "Results (ELISA / IgE)",
            type: "result-group",
            children: [
              { id: "res-001", label: "RES-20240325-001 · IgE Reduction 48%", type: "result", status: "complete" },
              { id: "res-002", label: "RES-20240325-002 · IgE Reduction 52%", type: "result", status: "complete" },
              { id: "res-003", label: "RES-20240325-003 · Inconclusive", type: "result", status: "flagged" },
            ],
          },
          {
            id: "rpg-alg4521-01",
            label: "Reports",
            type: "report-group",
            children: [
              { id: "rpt-001", label: "RPT-Q1-2024 · Interim Analysis", type: "report", status: "complete" },
            ],
          },
        ],
      },
      {
        id: "exp-alg4521-02",
        label: "EXP-2024-0058 — 12-Week Follow-up (Birch Pollen)",
        type: "experiment",
        meta: "Started 2024-05-01",
        status: "active",
        children: [
          {
            id: "sg-alg4521-02",
            label: "Samples (n=28)",
            type: "sample-group",
            children: [
              { id: "smp-010", label: "SMP-20240501-010 · Nasal Lavage · PT-4401", type: "sample", status: "complete" },
              { id: "smp-011", label: "SMP-20240501-011 · Serum · PT-3312", type: "sample", status: "active" },
            ],
          },
          {
            id: "rg-alg4521-02",
            label: "Results (Luminex Multiplex)",
            type: "result-group",
            children: [
              { id: "res-010", label: "RES-20240620-010 · IL-4 Reduction 31%", type: "result", status: "active" },
            ],
          },
          { id: "rpg-alg4521-02", label: "Reports", type: "report-group", children: [] },
        ],
      },
    ],
  },
  {
    id: "study-alg4522",
    label: "ALG-4522 / Pre-clinical",
    type: "study",
    status: "active",
    children: [
      {
        id: "exp-alg4522-01",
        label: "EXP-2024-0019 — PBMC Stimulation (Dust Mite)",
        type: "experiment",
        meta: "Started 2024-01-08",
        status: "complete",
        children: [
          {
            id: "sg-alg4522-01",
            label: "Samples (n=60)",
            type: "sample-group",
            children: [
              { id: "smp-020", label: "SMP-20240108-020 · PBMC · PT-5501", type: "sample", status: "complete" },
              { id: "smp-021", label: "SMP-20240108-021 · PBMC · PT-6602", type: "sample", status: "complete" },
            ],
          },
          {
            id: "rg-alg4522-01",
            label: "Results (Flow Cytometry)",
            type: "result-group",
            children: [
              { id: "res-020", label: "RES-20240220-020 · Basophil Act. -67%", type: "result", status: "complete" },
              { id: "res-021", label: "RES-20240220-021 · Cell Viability 96.2%", type: "result", status: "complete" },
            ],
          },
          {
            id: "rpg-alg4522-01",
            label: "Reports",
            type: "report-group",
            children: [
              { id: "rpt-010", label: "RPT-PreClin-2024 · Safety Assessment", type: "report", status: "complete" },
              { id: "rpt-011", label: "RPT-PreClin-2024 · Efficacy Summary", type: "report", status: "complete" },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "study-alg5001",
    label: "ALG-5001 / Discovery",
    type: "study",
    status: "active",
    children: [
      {
        id: "exp-alg5001-01",
        label: "EXP-2024-0071 — Peanut Allergen Screening",
        type: "experiment",
        meta: "Started 2024-06-10",
        status: "active",
        children: [
          { id: "sg-alg5001-01", label: "Samples (n=12)", type: "sample-group", children: [
            { id: "smp-030", label: "SMP-20240610-030 · Serum · PT-1101", type: "sample", status: "active" },
          ]},
          { id: "rg-alg5001-01", label: "Results (RAST Score)", type: "result-group", children: [] },
          { id: "rpg-alg5001-01", label: "Reports", type: "report-group", children: [] },
        ],
      },
    ],
  },
  {
    id: "study-ctrl",
    label: "CTRL Archive / Historical",
    type: "study",
    status: "archived",
    children: [
      {
        id: "exp-ctrl-01",
        label: "EXP-2023-0005 — Baseline IgE Survey",
        type: "experiment",
        meta: "Completed 2023-11-30",
        status: "archived",
        children: [
          { id: "sg-ctrl-01", label: "Samples (n=120)", type: "sample-group", children: [] },
          { id: "rg-ctrl-01", label: "Results (ELISA)", type: "result-group", children: [] },
          { id: "rpg-ctrl-01", label: "Reports", type: "report-group", children: [
            { id: "rpt-ctrl-01", label: "RPT-2023-Annual · Baseline Reference", type: "report", status: "archived" },
          ]},
        ],
      },
    ],
  },
];

// ─── Chart data ───────────────────────────────────────────────────────────────

const IgE_TREND = [
  { week: "W0", control: 142, alg4521: 140, alg4522: 138 },
  { week: "W2", control: 139, alg4521: 118, alg4522: 121 },
  { week: "W4", control: 141, alg4521: 96, alg4522: 103 },
  { week: "W6", control: 144, alg4521: 82, alg4522: 91 },
  { week: "W8", control: 140, alg4521: 74, alg4522: 86 },
  { week: "W10", control: 143, alg4521: 68, alg4522: 81 },
  { week: "W12", control: 141, alg4521: 63, alg4522: 77 },
];

const INHIBITION_DATA = [
  { compound: "ALG-4521", dose5: 28, dose10: 48, dose20: 61, dose50: 74 },
  { compound: "ALG-4522", dose5: 22, dose10: 39, dose20: 55, dose50: 68 },
  { compound: "ALG-5001", dose5: 14, dose10: 28, dose20: 40, dose50: 53 },
];

const CYTOKINE_SCATTER = [
  { il4: 12.1, igE: 148, compound: "Control" },
  { il4: 9.8, igE: 118, compound: "ALG-4521" },
  { il4: 7.2, igE: 89, compound: "ALG-4521" },
  { il4: 5.1, igE: 71, compound: "ALG-4521" },
  { il4: 10.4, igE: 125, compound: "ALG-4522" },
  { il4: 8.1, igE: 103, compound: "ALG-4522" },
  { il4: 6.4, igE: 88, compound: "ALG-4522" },
  { il4: 11.9, igE: 139, compound: "Control" },
  { il4: 12.4, igE: 151, compound: "Control" },
];

const SAMPLE_COUNTS = [
  { month: "Jan", serum: 34, plasma: 22, wholeBlood: 18, other: 8 },
  { month: "Feb", serum: 41, plasma: 28, wholeBlood: 21, other: 12 },
  { month: "Mar", serum: 55, plasma: 35, wholeBlood: 27, other: 15 },
  { month: "Apr", serum: 48, plasma: 31, wholeBlood: 24, other: 11 },
  { month: "May", serum: 62, plasma: 40, wholeBlood: 31, other: 18 },
  { month: "Jun", serum: 44, plasma: 27, wholeBlood: 19, other: 9 },
];

// ─── Tree Node Icon ───────────────────────────────────────────────────────────

function nodeIcon(type: TreeNode["type"], open?: boolean) {
  if (type === "study") return open ? <FolderOpen className="w-3.5 h-3.5 text-amber-500 shrink-0" /> : <Folder className="w-3.5 h-3.5 text-amber-500 shrink-0" />;
  if (type === "experiment") return open ? <FolderOpen className="w-3.5 h-3.5 text-primary shrink-0" /> : <Folder className="w-3.5 h-3.5 text-primary shrink-0" />;
  if (type === "sample-group") return open ? <FolderOpen className="w-3.5 h-3.5 text-accent shrink-0" /> : <Folder className="w-3.5 h-3.5 text-accent shrink-0" />;
  if (type === "result-group") return open ? <FolderOpen className="w-3.5 h-3.5 text-violet-400 shrink-0" /> : <Folder className="w-3.5 h-3.5 text-violet-400 shrink-0" />;
  if (type === "report-group") return open ? <FolderOpen className="w-3.5 h-3.5 text-muted-foreground shrink-0" /> : <Folder className="w-3.5 h-3.5 text-muted-foreground shrink-0" />;
  if (type === "sample") return <TestTube className="w-3 h-3 text-accent shrink-0" />;
  if (type === "result") return <Microscope className="w-3 h-3 text-violet-400 shrink-0" />;
  if (type === "report") return <FileText className="w-3 h-3 text-muted-foreground shrink-0" />;
  return <File className="w-3 h-3 shrink-0" />;
}

function statusDot(status?: TreeNode["status"]) {
  if (!status) return null;
  const map: Record<string, string> = {
    active: "bg-emerald-400",
    complete: "bg-primary",
    flagged: "bg-amber-400",
    archived: "bg-muted-foreground",
  };
  return <span className={cn("w-1.5 h-1.5 rounded-full shrink-0 ml-auto", map[status] || "bg-muted-foreground")} />;
}

// ─── Tree Node Component ──────────────────────────────────────────────────────

function TreeNodeRow({
  node,
  depth,
  selected,
  onSelect,
}: {
  node: TreeNode;
  depth: number;
  selected: string | null;
  onSelect: (id: string, node: TreeNode) => void;
}) {
  const hasChildren = node.children && node.children.length > 0;
  const [open, setOpen] = useState(depth < 1);
  const isLeaf = !hasChildren;
  const isSelected = selected === node.id;

  const handleClick = () => {
    if (hasChildren) setOpen((o) => !o);
    onSelect(node.id, node);
  };

  return (
    <div>
      <div
        onClick={handleClick}
        className={cn(
          "flex items-center gap-1.5 py-[5px] pr-2 rounded cursor-pointer select-none group transition-colors",
          isSelected ? "bg-primary/10 text-primary" : "hover:bg-muted text-foreground",
        )}
        style={{ paddingLeft: `${8 + depth * 14}px` }}
      >
        {/* Expand chevron */}
        <span className="w-3 shrink-0">
          {hasChildren ? (
            open ? <ChevronDown className="w-3 h-3 text-muted-foreground" /> : <ChevronRight className="w-3 h-3 text-muted-foreground" />
          ) : null}
        </span>
        {nodeIcon(node.type, open)}
        <span className={cn("text-xs truncate flex-1", isLeaf ? "font-normal" : "font-medium")}>{node.label}</span>
        {statusDot(node.status)}
      </div>
      {open && hasChildren && (
        <div>
          {node.children!.map((child) => (
            <TreeNodeRow key={child.id} node={child} depth={depth + 1} selected={selected} onSelect={onSelect} />
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Tree Panel ───────────────────────────────────────────────────────────────

function TreePanel({
  selected,
  onSelect,
}: {
  selected: string | null;
  onSelect: (id: string, node: TreeNode) => void;
}) {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    if (!search.trim()) return TREE_DATA;
    const q = search.toLowerCase();
    function filterNode(node: TreeNode): TreeNode | null {
      const match = node.label.toLowerCase().includes(q) || node.id.toLowerCase().includes(q);
      const filteredChildren = (node.children || []).map(filterNode).filter(Boolean) as TreeNode[];
      if (match || filteredChildren.length > 0) return { ...node, children: filteredChildren };
      return null;
    }
    return TREE_DATA.map(filterNode).filter(Boolean) as TreeNode[];
  }, [search]);

  return (
    <div className="flex flex-col h-full border-r border-border bg-card" style={{ width: 288, minWidth: 240 }}>
      <div className="px-3 py-3 border-b border-border">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-2">Database Explorer</p>
        <div className="relative">
          <Search className="w-3 h-3 absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
          <input
            className="w-full pl-7 pr-3 py-1.5 text-xs bg-muted border border-border rounded focus:outline-none focus:ring-1 focus:ring-ring/30 focus:border-primary transition-all"
            placeholder="Search studies, samples…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button onClick={() => setSearch("")} className="absolute right-2 top-1/2 -translate-y-1/2">
              <X className="w-3 h-3 text-muted-foreground hover:text-foreground" />
            </button>
          )}
        </div>
      </div>

      {/* Legend */}
      <div className="px-3 py-2 border-b border-border flex items-center gap-3 flex-wrap">
        {[
          { color: "bg-emerald-400", label: "Active" },
          { color: "bg-primary", label: "Complete" },
          { color: "bg-amber-400", label: "Flagged" },
          { color: "bg-muted-foreground", label: "Archived" },
        ].map(({ color, label }) => (
          <span key={label} className="flex items-center gap-1">
            <span className={cn("w-1.5 h-1.5 rounded-full", color)} />
            <span className="text-[10px] text-muted-foreground">{label}</span>
          </span>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto py-1 px-1">
        {filtered.length === 0 ? (
          <p className="text-xs text-muted-foreground text-center py-8">No results</p>
        ) : (
          filtered.map((node) => (
            <TreeNodeRow key={node.id} node={node} depth={0} selected={selected} onSelect={onSelect} />
          ))
        )}
      </div>
    </div>
  );
}

// ─── Detail pane for selected record ─────────────────────────────────────────

const DETAIL_MAP: Record<string, Record<string, string>> = {
  "smp-001": { "Sample ID": "SMP-20240312-001", "Patient": "PT-9912", "Type": "Serum", "Volume": "2.5 mL", "Concentration": "8.42 mg/mL", "pH": "7.38", "Storage": "-80°C", "Allergen": "Cat Dander", "Collected": "2024-03-12 08:45", "Status": "Processed" },
  "smp-002": { "Sample ID": "SMP-20240312-002", "Patient": "PT-8831", "Type": "Plasma", "Volume": "3.0 mL", "Concentration": "6.18 mg/mL", "pH": "7.41", "Storage": "-80°C", "Allergen": "Cat Dander", "Collected": "2024-03-12 09:12", "Status": "Processed" },
  "smp-003": { "Sample ID": "SMP-20240312-003", "Patient": "PT-7720", "Type": "Whole Blood", "Volume": "5.0 mL", "Concentration": "N/A", "pH": "7.35", "Storage": "4°C", "Allergen": "Cat Dander", "Collected": "2024-03-12 09:30", "Status": "⚑ Flagged — Hemolysis detected" },
  "res-001": { "Result ID": "RES-20240325-001", "Sample Ref": "SMP-20240312-001", "Method": "ELISA (IgE)", "IgE Level": "74.3 IU/mL (baseline: 142.0)", "% Inhibition": "47.7%", "Histamine Release": "18.2%", "Cell Viability": "97.4%", "Operator": "Dr. E. Vasquez", "Outcome": "Positive Response", "Confidence": "High (>95%)" },
  "rpt-001": { "Report ID": "RPT-Q1-2024", "Title": "Interim Analysis — ALG-4521 Phase II Q1", "Author": "Marcus Delacroix", "Date": "2024-04-15", "Pages": "34", "Status": "Approved", "Summary": "Statistically significant IgE reduction at all dose levels. Primary endpoint met at W12." },
};

function DetailPane({ node }: { node: TreeNode | null }) {
  if (!node) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground gap-3 p-8">
        <Database className="w-8 h-8 opacity-20" />
        <p className="text-sm">Select a record from the explorer to view details</p>
      </div>
    );
  }

  const details = DETAIL_MAP[node.id];
  const isFolder = ["study", "experiment", "sample-group", "result-group", "report-group"].includes(node.type);

  return (
    <div className="flex-1 overflow-y-auto p-6">
      <div className="max-w-xl">
        <div className="flex items-start justify-between mb-5">
          <div>
            <div className="flex items-center gap-2 mb-1">
              {nodeIcon(node.type, false)}
              <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">{node.type.replace("-", " ")}</span>
              {node.status && (
                <span className={cn("text-[10px] font-mono px-1.5 py-0.5 rounded",
                  node.status === "active" ? "bg-emerald-50 text-emerald-700" :
                  node.status === "complete" ? "bg-primary/10 text-primary" :
                  node.status === "flagged" ? "bg-amber-50 text-amber-700" :
                  "bg-muted text-muted-foreground"
                )}>{node.status}</span>
              )}
            </div>
            <h2 className="text-base font-semibold text-foreground leading-snug">{node.label}</h2>
            {node.meta && <p className="text-xs text-muted-foreground mt-0.5 font-mono">{node.meta}</p>}
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1.5 text-xs px-3 py-1.5 bg-muted rounded border border-border hover:bg-secondary transition-colors text-muted-foreground">
              <Eye className="w-3.5 h-3.5" /> Preview
            </button>
            <button className="flex items-center gap-1.5 text-xs px-3 py-1.5 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors">
              <Download className="w-3.5 h-3.5" /> Export
            </button>
          </div>
        </div>

        {details ? (
          <div className="bg-card border border-border rounded divide-y divide-border">
            {Object.entries(details).map(([k, v]) => (
              <div key={k} className="flex px-4 py-2.5 gap-4">
                <span className="text-xs text-muted-foreground w-36 shrink-0 pt-0.5 font-medium">{k}</span>
                <span className="text-xs text-foreground font-mono flex-1 break-words">{v}</span>
              </div>
            ))}
          </div>
        ) : isFolder ? (
          <div className="bg-card border border-border rounded p-5 text-center">
            <p className="text-sm text-muted-foreground">
              {(node.children?.length ?? 0) === 0 ? "This folder is empty." : `Contains ${node.children?.length} items. Expand to browse.`}
            </p>
          </div>
        ) : (
          <div className="bg-card border border-border rounded p-5 text-center">
            <p className="text-sm text-muted-foreground">No detailed record available for this entry.</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Analytics ────────────────────────────────────────────────────────────────

const TOOLTIP_STYLE = { fontSize: 11, borderRadius: 4, border: "1px solid rgba(15,25,35,0.1)", boxShadow: "none" };

function Analytics() {
  const [activeChart, setActiveChart] = useState<"ige" | "inhibition" | "scatter" | "samples">("ige");

  const CHART_TABS = [
    { id: "ige" as const, label: "IgE Trend", Icon: TrendingDown },
    { id: "inhibition" as const, label: "Dose-Response", Icon: BarChart },
    { id: "scatter" as const, label: "Cytokine Correlation", Icon: PieChart },
    { id: "samples" as const, label: "Sample Volume", Icon: Table },
  ];

  const KPI = [
    { label: "Avg IgE Reduction (W12)", value: "55.3%", delta: "+8.1% vs baseline", trend: "up" },
    { label: "Flagged Samples", value: "3", delta: "0.7% of total", trend: "neutral" },
    { label: "Active Patients", value: "68", delta: "across 3 studies", trend: "neutral" },
    { label: "ALG-4521 Inhibition", value: "74%", delta: "at 50 μg/mL", trend: "up" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold">Analytics Overview</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Cross-study immunological data · Updated 23 Jun 2026 07:00</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {KPI.map(({ label, value, delta, trend }) => (
          <div key={label} className="bg-card border border-border rounded p-4">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{label}</p>
            <p className="text-2xl font-light text-foreground mt-1">{value}</p>
            <div className="flex items-center gap-1 mt-1">
              {trend === "up" ? <TrendingUp className="w-3 h-3 text-primary" /> : trend === "down" ? <TrendingDown className="w-3 h-3 text-destructive" /> : <Minus className="w-3 h-3 text-muted-foreground" />}
              <p className="text-[11px] text-muted-foreground font-mono">{delta}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Chart area */}
      <div className="bg-card border border-border rounded">
        <div className="flex items-center border-b border-border px-5 py-0 gap-0">
          {CHART_TABS.map(({ id, label, Icon }) => (
            <button
              key={id}
              onClick={() => setActiveChart(id)}
              className={cn(
                "flex items-center gap-2 px-4 py-3.5 text-xs font-medium border-b-2 transition-colors -mb-px",
                activeChart === id
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon className="w-3.5 h-3.5" />
              {label}
            </button>
          ))}
          <div className="ml-auto flex items-center gap-2 py-3.5">
            <button className="flex items-center gap-1.5 text-xs px-3 py-1.5 bg-muted rounded border border-border hover:bg-secondary transition-colors text-muted-foreground">
              <Download className="w-3 h-3" /> CSV
            </button>
          </div>
        </div>

        <div className="p-6 h-80">
          {activeChart === "ige" && (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={IgE_TREND} margin={{ top: 4, right: 8, bottom: 0, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(15,25,35,0.06)" />
                <XAxis dataKey="week" tick={{ fontSize: 10, fontFamily: "DM Mono" }} />
                <YAxis tick={{ fontSize: 10, fontFamily: "DM Mono" }} domain={[50, 160]} unit=" IU" />
                <Tooltip contentStyle={TOOLTIP_STYLE} />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
                <ReferenceLine y={100} stroke="rgba(15,25,35,0.15)" strokeDasharray="4 4" />
                <Line type="monotone" dataKey="control" name="Control" stroke="#B0BEC5" strokeWidth={1.5} dot={false} />
                <Line type="monotone" dataKey="alg4521" name="ALG-4521" stroke="#006D77" strokeWidth={2} dot={{ r: 3, fill: "#006D77" }} />
                <Line type="monotone" dataKey="alg4522" name="ALG-4522" stroke="#83C5BE" strokeWidth={2} dot={{ r: 3, fill: "#83C5BE" }} />
              </LineChart>
            </ResponsiveContainer>
          )}

          {activeChart === "inhibition" && (
            <ResponsiveContainer width="100%" height="100%">
              <ReBarChart data={INHIBITION_DATA} margin={{ top: 4, right: 8, bottom: 0, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(15,25,35,0.06)" />
                <XAxis dataKey="compound" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10, fontFamily: "DM Mono" }} unit="%" />
                <Tooltip contentStyle={TOOLTIP_STYLE} />
                <Legend iconType="rect" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="dose5" name="5 μg/mL" fill="#EDF6F9" radius={[2, 2, 0, 0]} />
                <Bar dataKey="dose10" name="10 μg/mL" fill="#83C5BE" radius={[2, 2, 0, 0]} />
                <Bar dataKey="dose20" name="20 μg/mL" fill="#006D77" radius={[2, 2, 0, 0]} />
                <Bar dataKey="dose50" name="50 μg/mL" fill="#004D55" radius={[2, 2, 0, 0]} />
              </ReBarChart>
            </ResponsiveContainer>
          )}

          {activeChart === "scatter" && (
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 4, right: 8, bottom: 0, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(15,25,35,0.06)" />
                <XAxis dataKey="il4" name="IL-4 (pg/mL)" type="number" tick={{ fontSize: 10, fontFamily: "DM Mono" }} label={{ value: "IL-4 pg/mL", position: "insideBottom", offset: -2, fontSize: 10 }} />
                <YAxis dataKey="igE" name="IgE (IU/mL)" type="number" tick={{ fontSize: 10, fontFamily: "DM Mono" }} unit=" IU" />
                <Tooltip contentStyle={TOOLTIP_STYLE} cursor={{ strokeDasharray: "3 3" }} />
                <Scatter name="Control" data={CYTOKINE_SCATTER.filter(d => d.compound === "Control")} fill="#B0BEC5" />
                <Scatter name="ALG-4521" data={CYTOKINE_SCATTER.filter(d => d.compound === "ALG-4521")} fill="#006D77" />
                <Scatter name="ALG-4522" data={CYTOKINE_SCATTER.filter(d => d.compound === "ALG-4522")} fill="#83C5BE" />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
              </ScatterChart>
            </ResponsiveContainer>
          )}

          {activeChart === "samples" && (
            <ResponsiveContainer width="100%" height="100%">
              <ReBarChart data={SAMPLE_COUNTS} margin={{ top: 4, right: 8, bottom: 0, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(15,25,35,0.06)" />
                <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10, fontFamily: "DM Mono" }} />
                <Tooltip contentStyle={TOOLTIP_STYLE} />
                <Legend iconType="rect" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="serum" name="Serum" fill="#006D77" stackId="a" />
                <Bar dataKey="plasma" name="Plasma" fill="#83C5BE" stackId="a" />
                <Bar dataKey="wholeBlood" name="Whole Blood" fill="#E29578" stackId="a" />
                <Bar dataKey="other" name="Other" fill="#EDF0F3" stackId="a" radius={[2, 2, 0, 0]} />
              </ReBarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Reports ──────────────────────────────────────────────────────────────────

const REPORTS = [
  { id: "RPT-Q1-2024", title: "Q1 2024 Interim Analysis — ALG-4521", study: "ALG-4521 Phase II", author: "Marcus Delacroix", date: "2024-04-15", pages: 34, status: "Approved" },
  { id: "RPT-PreClin-A", title: "Pre-clinical Safety Assessment — ALG-4522", study: "ALG-4522 Pre-clinical", author: "Marcus Delacroix", date: "2024-03-01", pages: 22, status: "Approved" },
  { id: "RPT-PreClin-B", title: "Pre-clinical Efficacy Summary — ALG-4522", study: "ALG-4522 Pre-clinical", author: "Marcus Delacroix", date: "2024-03-12", pages: 18, status: "Approved" },
  { id: "RPT-2023-Annual", title: "2023 Annual Baseline IgE Reference", study: "CTRL Archive", author: "S. Nakamura", date: "2023-12-20", pages: 61, status: "Archived" },
  { id: "RPT-DRAFT-001", title: "ALG-5001 Discovery Phase — Screening Summary", study: "ALG-5001 Discovery", author: "Marcus Delacroix", date: "2024-06-18", pages: 8, status: "Draft" },
];

function Reports() {
  const [filter, setFilter] = useState("All");
  const FILTERS = ["All", "Approved", "Draft", "Archived"];
  const shown = filter === "All" ? REPORTS : REPORTS.filter(r => r.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-xl font-semibold">Reports</h1>
          <p className="text-sm text-muted-foreground mt-0.5">{REPORTS.length} documents across all studies</p>
        </div>
        <div className="flex items-center gap-1.5 bg-card border border-border rounded p-1">
          {FILTERS.map((f) => (
            <button key={f} onClick={() => setFilter(f)}
              className={cn("text-xs px-3 py-1.5 rounded transition-colors", filter === f ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground")}
            >{f}</button>
          ))}
        </div>
      </div>

      <div className="bg-card border border-border rounded divide-y divide-border">
        <div className="grid px-4 py-2.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground" style={{ gridTemplateColumns: "1fr 200px 120px 80px 80px" }}>
          <span>Report</span><span>Study</span><span>Author</span><span>Date</span><span>Status</span>
        </div>
        {shown.map((r) => (
          <div key={r.id} className="grid px-4 py-3 items-center hover:bg-muted/40 transition-colors group" style={{ gridTemplateColumns: "1fr 200px 120px 80px 80px" }}>
            <div>
              <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">{r.title}</p>
              <p className="text-[10px] font-mono text-muted-foreground mt-0.5">{r.id} · {r.pages}pp</p>
            </div>
            <span className="text-xs text-muted-foreground">{r.study}</span>
            <span className="text-xs text-muted-foreground">{r.author}</span>
            <span className="text-xs font-mono text-muted-foreground">{r.date.slice(0, 7)}</span>
            <span className={cn("text-[11px] font-mono px-1.5 py-0.5 rounded w-fit",
              r.status === "Approved" ? "bg-primary/10 text-primary" :
              r.status === "Draft" ? "bg-amber-50 text-amber-700" :
              "bg-muted text-muted-foreground"
            )}>{r.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Query Builder ────────────────────────────────────────────────────────────

const QUERY_RESULTS = [
  { sampleId: "SMP-20240312-001", patient: "PT-9912", allergen: "Cat Dander", compound: "ALG-4521", igE: "74.3", inhibition: "47.7%", outcome: "Positive" },
  { sampleId: "SMP-20240312-002", patient: "PT-8831", allergen: "Cat Dander", compound: "ALG-4521", igE: "68.1", inhibition: "52.1%", outcome: "Positive" },
  { sampleId: "SMP-20240501-010", patient: "PT-4401", allergen: "Birch Pollen", compound: "ALG-4521", igE: "96.4", inhibition: "31.2%", outcome: "Partial" },
  { sampleId: "SMP-20240108-020", patient: "PT-5501", allergen: "House Dust Mite", compound: "ALG-4522", igE: "44.7", inhibition: "67.4%", outcome: "Positive" },
  { sampleId: "SMP-20240108-021", patient: "PT-6602", allergen: "House Dust Mite", compound: "ALG-4522", igE: "38.2", inhibition: "72.1%", outcome: "Positive" },
];

function QueryBuilder() {
  const [filters, setFilters] = useState({ compound: "", allergen: "", outcome: "", minInhibition: "" });
  const [ran, setRan] = useState(false);

  const setF = (k: string) => (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) =>
    setFilters(f => ({ ...f, [k]: e.target.value }));

  const run = () => setRan(true);
  const reset = () => { setFilters({ compound: "", allergen: "", outcome: "", minInhibition: "" }); setRan(false); };

  const results = ran ? QUERY_RESULTS.filter(r => {
    if (filters.compound && !r.compound.includes(filters.compound)) return false;
    if (filters.allergen && !r.allergen.toLowerCase().includes(filters.allergen.toLowerCase())) return false;
    if (filters.outcome && r.outcome !== filters.outcome) return false;
    if (filters.minInhibition && parseFloat(r.inhibition) < parseFloat(filters.minInhibition)) return false;
    return true;
  }) : [];

  const selectCls = "w-full px-3 py-2 text-xs bg-input-background border border-border rounded focus:outline-none focus:ring-1 focus:ring-ring/30 focus:border-primary transition-colors appearance-none";
  const inputCls = "w-full px-3 py-2 text-xs bg-input-background border border-border rounded focus:outline-none focus:ring-1 focus:ring-ring/30 focus:border-primary transition-colors font-mono";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold">Query Builder</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Filter and export across all study records</p>
      </div>

      <div className="bg-card border border-border rounded p-5 space-y-4">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Filter Criteria</p>
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Compound</label>
            <select className={selectCls} value={filters.compound} onChange={setF("compound")}>
              <option value="">Any</option>
              {["ALG-4521", "ALG-4522", "ALG-5001", "CTRL-PLACEBO"].map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Allergen</label>
            <input className={inputCls} placeholder="e.g. Cat Dander" value={filters.allergen} onChange={setF("allergen")} />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Outcome</label>
            <select className={selectCls} value={filters.outcome} onChange={setF("outcome")}>
              <option value="">Any</option>
              {["Positive", "Partial", "Negative", "Inconclusive"].map(o => <option key={o}>{o}</option>)}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Min Inhibition (%)</label>
            <input type="number" min="0" max="100" className={inputCls} placeholder="0" value={filters.minInhibition} onChange={setF("minInhibition")} />
          </div>
        </div>
        <div className="flex gap-2 pt-1">
          <button onClick={run} className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground text-xs font-medium rounded hover:bg-primary/90 transition-colors">
            <Filter className="w-3.5 h-3.5" /> Run Query
          </button>
          <button onClick={reset} className="flex items-center gap-2 px-4 py-2 bg-muted text-muted-foreground text-xs rounded hover:bg-secondary transition-colors border border-border">
            <RefreshCw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>
      </div>

      {ran && (
        <div className="bg-card border border-border rounded">
          <div className="px-4 py-3 border-b border-border flex items-center justify-between">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{results.length} result{results.length !== 1 ? "s" : ""}</p>
            <button className="flex items-center gap-1.5 text-xs px-3 py-1.5 bg-muted rounded border border-border hover:bg-secondary transition-colors text-muted-foreground">
              <Download className="w-3 h-3" /> Export CSV
            </button>
          </div>
          {results.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-10">No records match the selected criteria.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-border bg-muted/40">
                    {["Sample ID", "Patient", "Allergen", "Compound", "IgE (IU/mL)", "Inhibition", "Outcome"].map(h => (
                      <th key={h} className="px-4 py-2.5 text-left font-semibold text-muted-foreground uppercase tracking-wider text-[10px]">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {results.map((r) => (
                    <tr key={r.sampleId} className="hover:bg-muted/30 transition-colors">
                      <td className="px-4 py-2.5 font-mono text-muted-foreground">{r.sampleId}</td>
                      <td className="px-4 py-2.5 font-mono">{r.patient}</td>
                      <td className="px-4 py-2.5 text-foreground">{r.allergen}</td>
                      <td className="px-4 py-2.5 font-mono font-medium text-primary">{r.compound}</td>
                      <td className="px-4 py-2.5 font-mono">{r.igE}</td>
                      <td className="px-4 py-2.5 font-mono font-medium">{r.inhibition}</td>
                      <td className="px-4 py-2.5">
                        <span className={cn("px-1.5 py-0.5 rounded font-mono",
                          r.outcome === "Positive" ? "bg-primary/10 text-primary" :
                          r.outcome === "Partial" ? "bg-amber-50 text-amber-700" :
                          "bg-muted text-muted-foreground"
                        )}>{r.outcome}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────

const NAV = [
  { id: "explorer", label: "DB Explorer", Icon: Database },
  { id: "analytics", label: "Analytics", Icon: BarChart2 },
  { id: "reports", label: "Reports", Icon: FileText },
  { id: "query", label: "Query Builder", Icon: Filter },
];

function Sidebar({ active, onNav }: { active: NavSection; onNav: (s: NavSection) => void }) {
  return (
    <aside className="flex flex-col w-56 shrink-0 bg-sidebar text-sidebar-foreground border-r border-sidebar-border h-full">
      <div className="px-5 py-5 border-b border-sidebar-border">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded bg-sidebar-primary flex items-center justify-center">
            <BarChart2 className="w-4 h-4 text-sidebar-primary-foreground" />
          </div>
          <div>
            <p className="text-white text-sm font-semibold tracking-tight leading-none">AllerGen Labs</p>
            <p className="text-sidebar-foreground text-[10px] mt-0.5 font-mono tracking-widest uppercase opacity-60">Data Analytics</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {NAV.map(({ id, label, Icon }) => (
          <button key={id} onClick={() => onNav(id as NavSection)}
            className={cn("w-full flex items-center gap-3 px-3 py-2.5 rounded text-sm transition-colors text-left",
              active === id ? "bg-sidebar-accent text-white" : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-white"
            )}
          >
            <Icon className="w-4 h-4 shrink-0" />
            <span>{label}</span>
            {active === id && <ChevronRight className="w-3.5 h-3.5 ml-auto opacity-50" />}
          </button>
        ))}
      </nav>

      <div className="px-4 py-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-sidebar-primary/30 flex items-center justify-center shrink-0">
            <User className="w-4 h-4 text-sidebar-primary" />
          </div>
          <div className="min-w-0">
            <p className="text-white text-xs font-medium truncate">{ANALYST.name}</p>
            <p className="text-sidebar-foreground text-[10px] font-mono opacity-60">{ANALYST.id}</p>
          </div>
          <button className="ml-auto text-sidebar-foreground hover:text-white transition-colors">
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [section, setSection] = useState<NavSection>("explorer");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedNode, setSelectedNode] = useState<TreeNode | null>(null);

  const TITLES: Record<NavSection, string> = {
    explorer: "Database Explorer",
    analytics: "Analytics",
    reports: "Reports",
    query: "Query Builder",
  };

  const handleSelect = (id: string, node: TreeNode) => {
    setSelectedId(id);
    setSelectedNode(node);
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-background" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Sidebar active={section} onNav={(s) => { setSection(s); }} />

      <div className="flex flex-col flex-1 min-w-0">
        {/* Topbar */}
        <header className="h-14 shrink-0 bg-card border-b border-border flex items-center px-6 gap-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>AllerGen Labs</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-foreground font-medium">{TITLES[section]}</span>
          </div>
          <div className="ml-auto flex items-center gap-3">
            <span className="text-xs font-mono text-muted-foreground border border-border px-2 py-1 rounded bg-muted">Read-only mode</span>
            <button className="relative p-2 rounded hover:bg-muted transition-colors">
              <Bell className="w-4 h-4 text-muted-foreground" />
            </button>
            <div className="w-7 h-7 rounded-full bg-primary/15 flex items-center justify-center">
              <Activity className="w-3.5 h-3.5 text-primary" />
            </div>
          </div>
        </header>

        {/* Body */}
        <div className="flex flex-1 min-h-0">
          {/* Tree panel — only visible in explorer mode */}
          {section === "explorer" && (
            <TreePanel selected={selectedId} onSelect={handleSelect} />
          )}

          {/* Main content */}
          <div className="flex flex-1 min-w-0">
            {section === "explorer" && (
              <DetailPane node={selectedNode} />
            )}
            {section === "analytics" && (
              <div className="flex-1 overflow-y-auto p-8"><Analytics /></div>
            )}
            {section === "reports" && (
              <div className="flex-1 overflow-y-auto p-8"><Reports /></div>
            )}
            {section === "query" && (
              <div className="flex-1 overflow-y-auto p-8"><QueryBuilder /></div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
