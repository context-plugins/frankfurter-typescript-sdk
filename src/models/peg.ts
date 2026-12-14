import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Peg metadata, present only for pegged currencies */
export type Peg = {
  base?: string;
  rate?: number;
  authority?: string;
  source?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const pegProperties: s.Shape<Peg> = {
  base: s.optional(s.string()),
  rate: s.optional(s.float64()),
  authority: s.optional(s.string()),
  source: s.optional(s.string()),
};

export const pegInternalSchema: Schema<Peg> = s.object<Peg>(pegProperties, {
  additionalProperties: s.json(),
});

export const pegSchema: Schema<Peg> = s.lazySchema(() =>
  s.object<Peg>(
    {
      ...pegProperties,
      source: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
