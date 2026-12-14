import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { providerRateInternalSchema, providerRateSchema, type ProviderRate } from "./provider-rate.js";

export type Rate = {
  /** The date of the rate */
  date: string;
  /** Base currency code */
  base: string;
  /** Quote currency code */
  quote: string;
  /** Exchange rate value */
  rate: number;
  /**
   * Per-provider rates for this pair. Present only when `expand=providers` is set. Each entry has
   * the provider's observation date and published rate (rebased to the row's base). Entries with
   * `excluded: true` did not contribute to the blended `rate` — either flagged as outliers by the
   * consensus filter, or overridden by a currency peg. Omitted on synthesized peg rows where no
   * provider published the quote.
   */
  providers?: ProviderRate[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const rateProperties: s.Shape<Rate> = {
  date: s.dateOnly(),
  base: s.string(),
  quote: s.string(),
  rate: s.float64(),
  providers: s.optional(s.array(s.lazy(() => providerRateInternalSchema))),
};

export const rateInternalSchema: Schema<Rate> = s.object<Rate>(rateProperties, {
  additionalProperties: s.json(),
});

export const rateSchema: Schema<Rate> = s.lazySchema(() =>
  s.object<Rate>(
    {
      ...rateProperties,
      rate: s.float64().check(s.gt(0)),
      providers: s.optional(s.array(s.lazy(() => providerRateSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
