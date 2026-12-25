// Preserve per-variant route order and deterministic report order while bounding browser contexts.
/** @template T,R
 * @param {readonly T[]} variants
 * @param {(variant:T)=>Promise<R>} run
 * @param {number} parallel
 * @returns {Promise<R[]>}
 */
export async function auditVariants(variants, run, parallel) {
  if (![1, 2].includes(parallel)) throw new RangeError('a11y: expected 1 or 2 concurrent variants');
  const reports = [];
  for (let i = 0; i < variants.length; i += parallel) {
    // All contexts in the current small group must close before failure propagates.
    const jobs = await Promise.allSettled(variants.slice(i, i + parallel).map(v => Promise.resolve().then(() => run(v))));
    const failed = jobs.find(j => j.status === 'rejected');
    if (failed?.status === 'rejected') throw failed.reason;
    for (const job of jobs) if (job.status === 'fulfilled') reports.push(job.value);
  }
  return reports;
}
