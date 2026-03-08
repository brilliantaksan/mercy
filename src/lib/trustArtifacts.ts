import { type LocalizedText, type MockCase } from '@/data/mockCases';
import { localizeText, type LiveCaseMeta } from '@/lib/liveCases';

export type TrustArtifactTone = 'success' | 'warning' | 'danger' | 'muted';

export interface TrustArtifactField {
  label: LocalizedText;
  value: LocalizedText;
  monospace?: boolean;
}

export interface TrustArtifact {
  id: 'attestation' | 'key-release';
  tabLabel: LocalizedText;
  eyebrow: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  detail: LocalizedText;
  status: LocalizedText;
  tone: TrustArtifactTone;
  fields: TrustArtifactField[];
  checks: LocalizedText[];
}

export interface TrustPanelCopy {
  eyebrow: LocalizedText;
  title: LocalizedText;
  body: LocalizedText;
  detailLabel: LocalizedText;
  checksLabel: LocalizedText;
}

const PREVIEW_TIMESTAMP = '2026-03-08T09:42:11Z';

function hashSeed(seed: string): string {
  let hash = 2166136261;

  for (let index = 0; index < seed.length; index += 1) {
    hash ^= seed.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }

  return (hash >>> 0).toString(16).padStart(8, '0');
}

function digest(seed: string, segments = 4): string {
  return Array.from({ length: segments }, (_, index) => hashSeed(`${seed}:${index}`)).join('');
}

function formatMeasurement(seed: string): string {
  const value = digest(seed, 4);
  return `mr_enclave:${value.slice(0, 8)}-${value.slice(8, 16)}-${value.slice(16, 24)}-${value.slice(24, 32)}`;
}

function formatHex(seed: string, segments = 6): string {
  return digest(seed, segments);
}

function formatSigner(seed: string): string {
  return `mr_signer:${digest(`${seed}:signer`, 2)}`;
}

function formatLedger(seed: string): string {
  return `ledger:${digest(`${seed}:ledger`, 2)}`;
}

function getEffectiveTimestamp(liveMeta?: LiveCaseMeta): string {
  if (!liveMeta || liveMeta.updatedAt === new Date(0).toISOString()) {
    return PREVIEW_TIMESTAMP;
  }

  return liveMeta.updatedAt;
}

function getEffectiveRunId(caseData: MockCase, liveMeta?: LiveCaseMeta): string {
  if (liveMeta?.lastRunId) {
    return liveMeta.lastRunId;
  }

  return `preview-${caseData.id}-001`;
}

function getEvidenceScope(caseData: MockCase): string {
  const scope = caseData.evidence.slice(0, 4).map((item) => item.sourceRef);
  return scope.length > 0 ? scope.join(', ') : 'No exhibits mounted';
}

function getAttestationStatus(liveMeta?: LiveCaseMeta): {
  status: LocalizedText;
  detail: LocalizedText;
  tone: TrustArtifactTone;
  runtime: LocalizedText;
} {
  if (liveMeta?.status === 'running') {
    return {
      status: localizeText('Awaiting quote', 'クオート待ち'),
      detail: localizeText(
        'Mercy is holding case mounts and secret release until the runtime finishes attestation.',
        'Mercy は実行環境のアテステーション完了まで案件マウントとシークレット解放を保留しています。'
      ),
      tone: 'warning',
      runtime: localizeText('Runtime starting', '起動中ランタイム'),
    };
  }

  if (liveMeta?.status === 'failed') {
    return {
      status: localizeText('Quote rejected', 'クオート拒否'),
      detail: localizeText(
        'The run did not satisfy trust policy, so Mercy kept regulated evidence and secrets sealed.',
        'この実行は信頼ポリシーを満たさなかったため、Mercy は規制対象の証拠とシークレットを封印したままにしています。'
      ),
      tone: 'danger',
      runtime: localizeText('Rejected runtime', '拒否されたランタイム'),
    };
  }

  if (liveMeta?.source === 'blaxel' && liveMeta.status === 'ready') {
    return {
      status: localizeText('Verified runtime', '検証済みランタイム'),
      detail: localizeText(
        'Remote attestation proved the live workload before Mercy opened PHI-bearing evidence for analysis.',
        'リモートアテステーションがライブワークロードを証明してから、Mercy は PHI を含む証拠を分析用に開きました。'
      ),
      tone: 'success',
      runtime: localizeText('Blaxel attested runtime', 'Blaxel アテステッドランタイム'),
    };
  }

  return {
    status: localizeText('Preview envelope', 'プレビューエンベロープ'),
    detail: localizeText(
      'This prototype shows the attestation envelope Mercy expects before sensitive prompts and evidence are mounted in production.',
      'このプロトタイプは、本番環境で機密プロンプトと証拠をマウントする前に Mercy が要求するアテステーション情報を示します。'
    ),
    tone: 'muted',
    runtime: localizeText('Preview attestation envelope', 'プレビュー用アテステーション情報'),
  };
}

function getKeyReleaseStatus(liveMeta?: LiveCaseMeta): {
  status: LocalizedText;
  detail: LocalizedText;
  tone: TrustArtifactTone;
  secrets: LocalizedText;
} {
  if (liveMeta?.status === 'running') {
    return {
      status: localizeText('Keys withheld', '鍵を保留中'),
      detail: localizeText(
        'The key broker is waiting for an approved quote before unsealing case and model material.',
        '鍵ブローカーは承認済みクオートを待っており、案件鍵とモデルシークレットをまだ復号していません。'
      ),
      tone: 'warning',
      secrets: localizeText('Not yet released', '未解放'),
    };
  }

  if (liveMeta?.status === 'failed') {
    return {
      status: localizeText('Release denied', '解放拒否'),
      detail: localizeText(
        'Policy kept the secrets locked because the runtime failed trust checks.',
        'ランタイムが信頼チェックに失敗したため、ポリシーによりシークレットはロックされたままです。'
      ),
      tone: 'danger',
      secrets: localizeText('Denied by policy', 'ポリシーで拒否'),
    };
  }

  if (liveMeta?.source === 'blaxel' && liveMeta.status === 'ready') {
    return {
      status: localizeText('Released after proof', '証明後に解放'),
      detail: localizeText(
        'Mercy released only the case and model secrets required for this run after attestation matched policy.',
        'Mercy はアテステーションがポリシーに一致した後、この実行に必要な案件鍵とモデルシークレットのみを解放しました。'
      ),
      tone: 'success',
      secrets: localizeText('Case key + model session key', '案件鍵 + モデルセッション鍵'),
    };
  }

  return {
    status: localizeText('Preview release path', 'プレビュー解放パス'),
    detail: localizeText(
      'The prototype shows the release decision Mercy would execute once attestation and policy checks pass.',
      'このプロトタイプは、アテステーションとポリシーチェック通過後に Mercy が実行する鍵解放判断を示します。'
    ),
    tone: 'muted',
    secrets: localizeText('Preview-only artifact', 'プレビュー用アーティファクト'),
  };
}

export function getTrustPanelCopy(context: 'demo' | 'workspace'): TrustPanelCopy {
  if (context === 'demo') {
    return {
      eyebrow: localizeText('Trust artifacts', '信頼アーティファクト'),
      title: localizeText('Inspect the security proof behind this step.', 'このステップの裏にあるセキュリティ証跡を確認。'),
      body: localizeText(
        'Switch between the attestation report and the key release log to show how Mercy proves the runtime before opening sensitive material.',
        'アテステーションレポートと鍵解放ログを切り替え、Mercy が機密データを開く前にどのように実行環境を証明するかを示します。'
      ),
      detailLabel: localizeText('Selected artifact', '選択中のアーティファクト'),
      checksLabel: localizeText('What Mercy verified', 'Mercy が検証した内容'),
    };
  }

  return {
    eyebrow: localizeText('Security proof', 'セキュリティ証跡'),
    title: localizeText('Case trust boundary', '案件の信頼境界'),
    body: localizeText(
      'This panel turns the TEE, attestation, and secure key release path into artifacts an analyst or buyer can inspect.',
      'このパネルは、TEE、アテステーション、セキュア鍵解放の流れを、アナリストや顧客が確認できる証跡として見せます。'
    ),
    detailLabel: localizeText('Artifact detail', 'アーティファクト詳細'),
    checksLabel: localizeText('Policy and audit checks', 'ポリシーと監査チェック'),
  };
}

export function buildTrustArtifacts(caseData: MockCase, liveMeta?: LiveCaseMeta): TrustArtifact[] {
  const attestationState = getAttestationStatus(liveMeta);
  const keyReleaseState = getKeyReleaseStatus(liveMeta);
  const runId = getEffectiveRunId(caseData, liveMeta);
  const timestamp = getEffectiveTimestamp(liveMeta);
  const measurement = formatMeasurement(`${caseData.id}:${runId}:${liveMeta?.source ?? 'mock'}`);
  const mrTd = formatHex(`${caseData.id}:${runId}:mr_td`, 6);
  const rtMr3 = formatHex(`${caseData.id}:${runId}:rt_mr3`, 6);
  const reportData = formatHex(`${caseData.id}:${runId}:report_data`, 6);
  const teeTcbSvn = '0601030000000000';
  const signer = formatSigner(caseData.id);
  const auditAnchor = formatLedger(`${caseData.id}:${runId}`);
  const evidenceScope = getEvidenceScope(caseData);

  return [
    {
      id: 'attestation',
      tabLabel: localizeText('Attestation report', 'アテステーションレポート'),
      eyebrow: localizeText('Remote attestation', 'リモートアテステーション'),
      title: localizeText(
        'Mercy verified the enclave measurement before opening sensitive evidence.',
        'Mercy は機密証拠を開く前にエンクレーブ測定値を検証しました。'
      ),
      summary: localizeText(
        'A compact quote view modeled around the fields teams actually inspect during TEE verification.',
        'TEE 検証で実際に確認する代表的なフィールドに絞ったコンパクトなクオート表示です。'
      ),
      detail: attestationState.detail,
      status: attestationState.status,
      tone: attestationState.tone,
      fields: [
        { label: localizeText('tee_tcb_svn', 'tee_tcb_svn'), value: localizeText(teeTcbSvn, teeTcbSvn), monospace: true },
        { label: localizeText('mr_td', 'mr_td'), value: localizeText(mrTd, mrTd), monospace: true },
        { label: localizeText('rt_mr3', 'rt_mr3'), value: localizeText(rtMr3, rtMr3), monospace: true },
        { label: localizeText('report_data', 'report_data'), value: localizeText(reportData, reportData), monospace: true },
        { label: localizeText('Runtime', 'ランタイム'), value: attestationState.runtime },
        { label: localizeText('Verified at', '検証時刻'), value: localizeText(timestamp, timestamp), monospace: true },
        { label: localizeText('Quote reference', 'クオート参照'), value: localizeText(`${signer} · ${measurement}`, `${signer} · ${measurement}`), monospace: true },
      ],
      checks: [
        localizeText('`mr_td` matched the expected trust-domain boot measurement.', '`mr_td` が期待されたトラストドメイン起動測定値と一致しました。'),
        localizeText('`rt_mr3` stayed bound to the application configuration and key path.', '`rt_mr3` はアプリケーション構成と鍵経路に結び付けられたままでした。'),
        localizeText('`report_data` bound the quote to Mercy’s run-specific challenge.', '`report_data` は Mercy の実行ごとのチャレンジにクオートを結び付けました。'),
      ],
    },
    {
      id: 'key-release',
      tabLabel: localizeText('Key release log', '鍵解放ログ'),
      eyebrow: localizeText('Secure key release', 'セキュア鍵解放'),
      title: localizeText(
        'Mercy released only the secrets this case needed.',
        'Mercy はこの案件に必要なシークレットだけを解放しました。'
      ),
      summary: localizeText(
        'Policy decision, evidence scope, and the exact secret classes unlocked for this run.',
        'この実行で解放されたポリシー判断、証拠スコープ、シークレット種別。'
      ),
      detail: keyReleaseState.detail,
      status: keyReleaseState.status,
      tone: keyReleaseState.tone,
      fields: [
        { label: localizeText('Release policy', '解放ポリシー'), value: localizeText(`${caseData.id}-secure-release`, `${caseData.id}-secure-release`), monospace: true },
        { label: localizeText('Secrets granted', '解放されたシークレット'), value: keyReleaseState.secrets },
        { label: localizeText('Evidence scope', '証拠スコープ'), value: localizeText(evidenceScope, evidenceScope), monospace: true },
        { label: localizeText('Model profile', 'モデルプロファイル'), value: localizeText('mercy-complaint-packet', 'mercy-complaint-packet'), monospace: true },
        { label: localizeText('Run ID', '実行 ID'), value: localizeText(runId, runId), monospace: true },
        { label: localizeText('Decision log', '判断ログ'), value: localizeText(auditAnchor, auditAnchor), monospace: true },
      ],
      checks: [
        localizeText('The case key remained scoped to this investigation and run ID.', '案件鍵はこの調査と実行 ID に限定されました。'),
        localizeText('Model access stayed limited to graphing, summarization, and packet generation.', 'モデルアクセスはグラフ化、要約、パケット生成に限定されました。'),
        localizeText('The release decision was logged without an operator-side override.', '鍵解放判断はオペレーター側の上書きなしで記録されました。'),
      ],
    },
  ];
}
