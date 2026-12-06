import "server-only";
import { getJson, presignGet } from "@/lib/storage/client";
import type { AuditReport } from "@/types/audit";
import * as repo from "./repository";

export const listScans = repo.listScans;

export async function getScanWithReport(id: string) {
  const scan = await repo.findScan(id);
  if (!scan) return null;
  const report = scan.reportKey ? await getJson<AuditReport>(scan.reportKey) : null;
  const reportUrl = scan.reportKey ? await presignGet(scan.reportKey) : null;
  return { scan, report, reportUrl };
}
