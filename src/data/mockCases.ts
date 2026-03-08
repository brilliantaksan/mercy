export type Locale = 'en' | 'ja';

export type LocalizedText = {
  en: string;
  ja: string;
};

export interface CaseMetric {
  evidenceCount: number;
  entityCount: number;
  flagCount: number;
  timelineCount: number;
}

export interface EvidenceItem {
  id: string;
  title: LocalizedText;
  kind: LocalizedText;
  status: LocalizedText;
  sensitivity: LocalizedText;
  summary: LocalizedText;
  sourceRef: string;
}

export interface EntityMapNode {
  id: string;
  label: LocalizedText;
  type: LocalizedText;
  excerpt: LocalizedText;
  evidenceRefs: string[];
  x: number;
  y: number;
}

export interface EntityMapEdge {
  source: string;
  target: string;
  label: LocalizedText;
}

export interface TimelineEvent {
  id: string;
  date: string;
  title: LocalizedText;
  detail: LocalizedText;
  evidenceRefs: string[];
}

export interface ActivityEntry {
  id: string;
  time: string;
  label: LocalizedText;
  detail: LocalizedText;
}

export interface ReviewItem {
  id: string;
  title: LocalizedText;
  decision: LocalizedText;
  owner: string;
}

export interface RedactionItem {
  id: string;
  file: string;
  reason: LocalizedText;
  status: LocalizedText;
}

export interface PacketItem {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  artifact: string;
}

export interface MockCase {
  id: string;
  title: LocalizedText;
  category: LocalizedText;
  status: 'ready' | 'review' | 'draft' | 'intake';
  phaseLabel: LocalizedText;
  oneLiner: LocalizedText;
  summary: LocalizedText;
  tip: LocalizedText;
  packetStatus: LocalizedText;
  openQuestions: LocalizedText[];
  metrics: CaseMetric;
  evidence: EvidenceItem[];
  graphNodes: EntityMapNode[];
  graphEdges: EntityMapEdge[];
  timeline: TimelineEvent[];
  activity: ActivityEntry[];
  reviewItems: ReviewItem[];
  redactions: RedactionItem[];
  packet: PacketItem[];
}

const text = (en: string, ja: string): LocalizedText => ({ en, ja });

export const mockCases: MockCase[] = [
  {
    id: 'project-nightingale',
    title: text('Project Nightingale', 'Project Nightingale'),
    category: text('Healthcare billing fraud', '医療請求不正'),
    status: 'ready',
    phaseLabel: text('Export-ready packet', '出力可能パケット'),
    oneLiner: text(
      'Upcoding allegations tied to a shell vendor, claims spikes, and internal coding guidance.',
      'シェル業者、請求急増、内部コーディング指示に紐づくアップコーディング疑惑。'
    ),
    summary: text(
      'Mercy connects the whistleblower tip, claims exports, internal emails, and vendor contracts into a coherent allegation that a billing services intermediary drove systematic upcoding across two clinics in Q2 2024.',
      'Mercy は内部通報、請求エクスポート、社内メール、業者契約を結びつけ、2024年第2四半期に2つのクリニックで請求代行業者が体系的なアップコーディングを主導したという申立てを構成します。'
    ),
    tip: text(
      'Former revenue-cycle manager reports that Meridian Care hired Hollow Brook Analytics to “optimize” billing. Within six weeks, high-acuity claim codes spiked and internal staff were told to stop documenting prior authorization exceptions in email.',
      '元収益サイクル管理者によると、Meridian Care は請求最適化のため Hollow Brook Analytics を採用。6週間以内に高額コード請求が急増し、事前承認例外をメールで記録しないよう内部指示が出ました。'
    ),
    packetStatus: text('Ready for complaint drafting', '申立書ドラフト作成可能'),
    openQuestions: [
      text('Do additional patient interviews corroborate the coding guidance memo?', '追加の患者ヒアリングでコーディング指示メモは裏付けられるか。'),
      text('Was Hollow Brook compensated on recovered reimbursement volume?', 'Hollow Brook の報酬は回収請求額に連動していたか。')
    ],
    metrics: { evidenceCount: 43, entityCount: 18, flagCount: 4, timelineCount: 12 },
    evidence: [
      {
        id: 'e1',
        title: text('whistleblower_tip.txt', 'whistleblower_tip.txt'),
        kind: text('Tip memo', '通報メモ'),
        status: text('Reviewed', 'レビュー済み'),
        sensitivity: text('Restricted', '要制限'),
        summary: text('Narrative describing the vendor engagement and abrupt claims behavior change.', '業者契約と請求挙動の急変を説明する叙述メモ。'),
        sourceRef: 'EX-01'
      },
      {
        id: 'e2',
        title: text('claim_batch_q2_2024.xlsx', 'claim_batch_q2_2024.xlsx'),
        kind: text('Claims export', '請求データ'),
        status: text('Structured', '構造化済み'),
        sensitivity: text('PHI present', 'PHI 含む'),
        summary: text('2,814 rows with coding-level deltas and denial reversals.', 'コード差分と否認取消を含む2,814行。'),
        sourceRef: 'EX-04'
      },
      {
        id: 'e3',
        title: text('hollow_brook_msa.pdf', 'hollow_brook_msa.pdf'),
        kind: text('Vendor contract', '業者契約'),
        status: text('Reviewed', 'レビュー済み'),
        sensitivity: text('Internal', '内部'),
        summary: text('Master services agreement with incentive language around collections performance.', '回収実績に連動するインセンティブ文言を含む基本契約。'),
        sourceRef: 'EX-09'
      },
      {
        id: 'e4',
        title: text('coding_escalation_thread.eml', 'coding_escalation_thread.eml'),
        kind: text('Email thread', 'メールスレッド'),
        status: text('Flagged', '要確認'),
        sensitivity: text('PHI redacted', 'PHI 伏字済み'),
        summary: text('Escalation email instructing staff to move sensitive discussions off email.', '機微な議論をメール外で行うよう指示するエスカレーションメール。'),
        sourceRef: 'EX-13'
      }
    ],
    graphNodes: [
      { id: 'n1', label: text('Whistleblower Tip', '内部通報'), type: text('Source', '情報源'), excerpt: text('Initial allegation tying vendor onboarding to coding changes.', '業者導入とコード変更を結びつける初期申立て。'), evidenceRefs: ['EX-01'], x: 14, y: 34 },
      { id: 'n2', label: text('Meridian Care', 'Meridian Care'), type: text('Provider', '医療提供者'), excerpt: text('Primary clinic system named in claims spike.', '請求急増の中心となるクリニックシステム。'), evidenceRefs: ['EX-04', 'EX-09'], x: 36, y: 20 },
      { id: 'n3', label: text('Hollow Brook Analytics', 'Hollow Brook Analytics'), type: text('Vendor', '業者'), excerpt: text('Third-party billing intermediary with performance-linked terms.', '成果連動条項を持つ請求代行業者。'), evidenceRefs: ['EX-09'], x: 64, y: 24 },
      { id: 'n4', label: text('Claims Spike', '請求急増'), type: text('Pattern', 'パターン'), excerpt: text('High-acuity coding rates rise 31% in six weeks.', '6週間で高額コード率が31%上昇。'), evidenceRefs: ['EX-04'], x: 54, y: 54 },
      { id: 'n5', label: text('Coding Guidance Email', 'コーディング指示メール'), type: text('Communication', '連絡'), excerpt: text('Email asks staff to avoid documenting exceptions in writing.', '例外事項を文書化しないよう求めるメール。'), evidenceRefs: ['EX-13'], x: 82, y: 46 },
      { id: 'n6', label: text('Complaint Packet', '申立てパケット'), type: text('Output', '出力'), excerpt: text('Memo, timeline, exhibits, and redaction log.', 'メモ、タイムライン、証拠一覧、伏字ログ。'), evidenceRefs: ['EX-01', 'EX-04', 'EX-09', 'EX-13'], x: 58, y: 80 }
    ],
    graphEdges: [
      { source: 'n1', target: 'n2', label: text('names provider', '対象提供者') },
      { source: 'n2', target: 'n3', label: text('engages vendor', '業者契約') },
      { source: 'n3', target: 'n4', label: text('precedes', '先行') },
      { source: 'n5', target: 'n4', label: text('supports intent', '意図を補強') },
      { source: 'n4', target: 'n6', label: text('included in', 'パケット収録') },
      { source: 'n3', target: 'n6', label: text('evidence anchor', '証拠根拠') }
    ],
    timeline: [
      { id: 't1', date: '2024-03-05', title: text('Vendor MSA signed', '業者基本契約締結'), detail: text('Meridian Care signs Hollow Brook MSA.', 'Meridian Care が Hollow Brook と契約。'), evidenceRefs: ['EX-09'] },
      { id: 't2', date: '2024-03-21', title: text('Coding playbook circulated', 'コーディング指示共有'), detail: text('Internal managers distribute updated coding targets.', '内部管理者が新しいコーディング目標を共有。'), evidenceRefs: ['EX-13'] },
      { id: 't3', date: '2024-04-18', title: text('High-acuity billing jumps', '高額請求が急増'), detail: text('Claims export shows a 31% jump in high-acuity codes.', '請求データで高額コードが31%増加。'), evidenceRefs: ['EX-04'] },
      { id: 't4', date: '2024-06-02', title: text('Whistleblower tip arrives', '内部通報到着'), detail: text('Former manager provides narrative and supporting files.', '元管理者が説明メモと裏付け資料を提供。'), evidenceRefs: ['EX-01'] }
    ],
    activity: [
      { id: 'a1', time: '09:12', label: text('Entity extraction complete', 'エンティティ抽出完了'), detail: text('18 entities linked across 43 files.', '43ファイル横断で18エンティティを接続。') },
      { id: 'a2', time: '09:25', label: text('PHI spans flagged', 'PHI 区間を検出'), detail: text('14 patient identifiers held for review.', '14件の患者識別子をレビュー待ちに設定。') },
      { id: 'a3', time: '09:41', label: text('Timeline generated', 'タイムライン生成'), detail: text('12 events arranged from contract signature to tip receipt.', '契約締結から通報受領まで12イベントを配置。') }
    ],
    reviewItems: [
      { id: 'r1', title: text('Claims export contains patient names', '請求データに患者名を含む'), decision: text('Approved redaction before summary generation.', '要約前の伏字を承認。'), owner: 'A. Chen' },
      { id: 'r2', title: text('Email thread references prior authorization exceptions', 'メールが事前承認例外に言及'), decision: text('Keep full text in investigator-only view.', '調査担当者限定ビューでは全文保持。'), owner: 'A. Chen' }
    ],
    redactions: [
      { id: 'rd1', file: 'claim_batch_q2_2024.xlsx', reason: text('Patient identifiers', '患者識別子'), status: text('Sanitized for export', '出力用に伏字済み') },
      { id: 'rd2', file: 'coding_escalation_thread.eml', reason: text('Insurance member IDs', '保険加入者ID'), status: text('Sanitized for export', '出力用に伏字済み') }
    ],
    packet: [
      { id: 'p1', title: text('Allegation summary', '申立て概要'), summary: text('Concise memo describing the suspected upcoding scheme and involved actors.', 'アップコーディング疑惑と関係者を整理した簡潔なメモ。'), artifact: 'allegation-summary.html' },
      { id: 'p2', title: text('Timeline exhibit', 'タイムライン資料'), summary: text('Chronology linking vendor onboarding, coding guidance, and claims spikes.', '業者導入、指示共有、請求急増を結ぶ時系列。'), artifact: 'timeline-exhibit.html' },
      { id: 'p3', title: text('Exhibit list', '証拠一覧'), summary: text('Index of source files with sanitized export notes.', '伏字方針付きの出所ファイル一覧。'), artifact: 'exhibit-list.html' },
      { id: 'p4', title: text('Redaction log', '伏字ログ'), summary: text('Reviewer-approved record of what was sanitized and why.', '何をなぜ伏字化したかの承認済み記録。'), artifact: 'redaction-log.html' }
    ]
  }
];

export const featuredCaseId = 'project-nightingale';

export function getMockCase(caseId: string) {
  return mockCases.find((item) => item.id === caseId) ?? null;
}

export function getAdjacentCase(caseId: string, direction: 1 | -1) {
  if (mockCases.length <= 1) {
    return null;
  }

  const currentIndex = mockCases.findIndex((item) => item.id === caseId);
  if (currentIndex === -1) {
    return mockCases[0] ?? null;
  }

  const nextIndex = (currentIndex + direction + mockCases.length) % mockCases.length;
  return mockCases[nextIndex] ?? null;
}

export function pickText(value: LocalizedText, locale: Locale) {
  return value[locale];
}
