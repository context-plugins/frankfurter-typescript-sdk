import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProviderRate = {
  /** Provider key */
  key: string;
  /** Provider observation date used for this entry */
  date: string;
  /** Provider's rate, rebased to the row's base */
  rate: number;
  /** Present and true when this entry did not contribute to the blended rate */
  excluded?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const providerRateProperties: s.Shape<ProviderRate> = {
  key: s.string(),
  date: s.dateOnly(),
  rate: s.float64(),
  excluded: s.optional(s.boolean()),
};

export const providerRateInternalSchema: Schema<ProviderRate> = s.object<ProviderRate>(
  providerRateProperties,
  { additionalProperties: s.json() },
);

export const providerRateSchema: Schema<ProviderRate> = s.lazySchema(() =>
  s.object<ProviderRate>(
    {
      ...providerRateProperties,
      rate: s.float64().check(s.gt(0)),
    },
    { additionalProperties: s.json() },
  ),
);
