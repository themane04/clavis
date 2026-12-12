import { BWO_AUTHORITIES, CANTON_CUSTOMS, MIETERVERBAND } from "../domain/customs/cantonCustoms";
import { allSources } from "../domain/holidays/allSources";
import type { Source } from "../domain/holidays/types";

/**
 * Every source the site relies on, each once: the rules for tenants, the termination dates, the authorities and
 * the holidays that move a deadline.
 * @returns The sources in that order.
 */
export const allCustomSources = (): Source[] => [
  ...new Map(
    [
      MIETERVERBAND,
      ...Object.values(CANTON_CUSTOMS).flatMap((custom) => custom.sources),
      BWO_AUTHORITIES,
      ...allSources(),
    ].map((source) => [source.url, source]),
  ).values(),
];
