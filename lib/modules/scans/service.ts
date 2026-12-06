import "server-only";
import { putJson } from "@/lib/storage/client";
import type { AuditReport } from "@/types/audit";
import type { ScanEngine } from "./engine";
import { getScanWithReport, listScans } from "./queries";
import * as repo from "./repository";
import type { CreateScanInput } from "./schema";
import { assertSafePublicUrl } from "./ssrf";

/** Creates the scan row, runs the engine, stores the full report in object storage. */
export async function createScan(input: CreateScanInput, engine?: ScanEngine) {
  // Perform SSRF & DNS check up front before creating or executing the scan
  await assertSafePublicUrl(input.url);

  const activeEngine = engine ?? (await import("./engine")).defaultEngine;
  const scan = await repo.insertScan(input.url, input.languageMode);
  try {
    await repo.markRunning(scan.id);
    const report = await activeEngine.run(input);
    const stored: AuditReport = { ...report, id: scan.id };
    const key = `reports/${scan.id}.json`;
    await putJson(key, stored);
    const completedScan = await repo.markCompleted(
      scan.id,
      stored.overallScore,
      stored.findings.length,
      key
    );
    return { scan: completedScan, report: stored };
  } catch (e) {
    await repo.markFailed(scan.id, e instanceof Error ? e.message : String(e));
    throw e;
  }
}

export { getScanWithReport, listScans };
