import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pegInternalSchema, pegSchema, type Peg } from "./peg.js";

export type CurrencyDetail = {
  /** ISO 4217 currency code */
  isoCode: string;
  /** ISO 4217 numeric code */
  isoNumeric?: string | null;
  /** Full currency name */
  name: string;
  /** Currency symbol */
  symbol?: string | null;
  /** Provider keys that publish this currency */
  providers?: string[];
  /** Peg metadata, present only for pegged currencies */
  peg?: Peg;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const currencyDetailProperties: s.Shape<CurrencyDetail> = {
  isoCode: s.string(),
  isoNumeric: s.optionalNullable(s.string()),
  name: s.string(),
  symbol: s.optionalNullable(s.string()),
  providers: s.optional(s.array(s.string())),
  peg: s.optional(s.lazy(() => pegInternalSchema)),
  _keysMap: {
    isoCode: "iso_code",
    isoNumeric: "iso_numeric",
  },
};

export const currencyDetailInternalSchema: Schema<CurrencyDetail> = s.object<CurrencyDetail>(
  currencyDetailProperties,
  { additionalProperties: s.json() },
);

export const currencyDetailSchema: Schema<CurrencyDetail> = s.lazySchema(() =>
  s.object<CurrencyDetail>(
    {
      ...currencyDetailProperties,
      peg: s.optional(s.lazy(() => pegSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
