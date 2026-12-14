import type { ClientOptions } from "./client-options.js";
import { ApiError, type Declared, type Undeclared } from "./core/api-error.js";
import type { ApiPromise } from "./core/api-promise.js";
import type { RequestOptions } from "./core/api-request.js";
import { noneAuth } from "./core/auth/schemes.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import type { ErrorDecoders } from "./core/response-decoder.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { currencyDetailInternalSchema, type CurrencyDetail } from "./models/currency-detail.js";
import { currencySchema, type Currency } from "./models/currency.js";
import { expandSchema, type Expand } from "./models/expand.js";
import { groupSchema, type Group } from "./models/group.js";
import { notFoundModelSchema, type NotFoundModel } from "./models/not-found-model.js";
import { providerInternalSchema, type Provider } from "./models/provider.js";
import { rateInternalSchema, type Rate } from "./models/rate.js";
import { scopeSchema, type Scope } from "./models/scope.js";
import {
  serviceUnavailableModelSchema,
  type ServiceUnavailableModel,
} from "./models/service-unavailable-model.js";
import {
  unprocessableEntityModelSchema,
  type UnprocessableEntityModel,
} from "./models/unprocessable-entity-model.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Frankfurter is an open-source API for current and historical foreign exchange rates published by
 * central banks.
 */
export class FrankfurterApiClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "FRANKFURTER_API_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "FrankfurterApiClient/2.1.1 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "2.1.1", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);
  }

  /**
   * Get available currencies
   *
   * @remarks
   * Returns available currencies with their names and date ranges. By default, only active
   * currencies are included.
   *
   * @returns Available currencies
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link FrankfurterApiError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCurrencies(
    request: FrankfurterApiClient.GetCurrenciesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Currency[], ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/currencies"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "scope", value: request.scope, schema: s.optional(s.lazy(() => scopeSchema)) },
          { name: "providers", value: request.providers, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => currencySchema)) },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get a single currency
   *
   * @remarks
   * Returns details for a single currency, including provider information or peg metadata.
   *
   * @returns Currency details
   *
   * @throws {@link FrankfurterApiClient.GetCurrencyError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link FrankfurterApiError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCurrency(
    request: FrankfurterApiClient.GetCurrencyRequest,
    options?: RequestOptions,
  ): ApiPromise<CurrencyDetail, FrankfurterApiClient.GetCurrencyError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/currency/{code}"),
        auth: noneAuth,
        pathParams: [{ name: "code", value: request.code, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: currencyDetailInternalSchema },
        errorFactory: FrankfurterApiClient.GetCurrencyError,
      },
      options,
    );
  }

  /**
   * Get available data providers
   *
   * @remarks
   * Returns available exchange rate data providers with their base currency.
   *
   * @returns Available providers
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link FrankfurterApiError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getProviders(options?: RequestOptions): ApiPromise<Provider[], ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/providers"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => providerInternalSchema)) },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get a single exchange rate pair
   *
   * @remarks
   * Returns the blended exchange rate for a single currency pair. Without a date param, returns the
   * latest rate. A same-currency pair returns the identity rate of 1.
   *
   * @returns Exchange rate
   *
   * @throws {@link FrankfurterApiClient.GetRateError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link FrankfurterApiError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRate(
    request: FrankfurterApiClient.GetRateRequest,
    options?: RequestOptions,
  ): ApiPromise<Rate, FrankfurterApiClient.GetRateError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/rate/{base}/{quote}"),
        auth: noneAuth,
        pathParams: [
          { name: "base", value: request.base, schema: s.string() },
          { name: "quote", value: request.quote, schema: s.string() },
        ],
        query: [
          { name: "date", value: request.date, schema: s.optional(s.dateOnly()) },
          { name: "providers", value: request.providers, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: rateInternalSchema },
        errorFactory: FrankfurterApiClient.GetRateError,
      },
      options,
    );
  }

  /**
   * Get exchange rates
   *
   * @remarks
   * Returns exchange rates blended across providers. Without date params, returns the latest rates.
   * Each record is a single currency pair. The response includes an identity record for the base
   * currency (base equals quote, rate 1), subject to the quotes filter like any other record. Daily
   * date ranges of any length are served, including full history. Limit: requests using `providers`
   * or `expand=providers` recompute the blend per date, so at daily granularity they return 422 for
   * ranges longer than 5 years. With `providers` naming at most 5 providers, a `quotes` list of at
   * most 5 currencies lifts the cap; without `providers`, `expand=providers` ranges compute every
   * currency regardless of `quotes`, so aggregate with `group=week` or `group=month`, add
   * `providers`, or split the range into shorter requests.
   *
   * @returns Exchange rates
   *
   * @throws {@link FrankfurterApiClient.GetRatesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link FrankfurterApiError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRates(
    request: FrankfurterApiClient.GetRatesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Rate[], FrankfurterApiClient.GetRatesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/rates"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "date", value: request.date, schema: s.optional(s.dateOnly()) },
          { name: "from", value: request.from, schema: s.optional(s.dateOnly()) },
          { name: "to", value: request.to, schema: s.optional(s.dateOnly()) },
          { name: "base", value: request.base, schema: s.defaulted(s.string(), "EUR") },
          { name: "quotes", value: request.quotes, schema: s.optional(s.string()) },
          { name: "providers", value: request.providers, schema: s.optional(s.string()) },
          { name: "group", value: request.group, schema: s.optional(s.lazy(() => groupSchema)) },
          { name: "expand", value: request.expand, schema: s.optional(s.lazy(() => expandSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => rateInternalSchema)) },
        errorFactory: FrankfurterApiClient.GetRatesError,
      },
      options,
    );
  }
}

export namespace FrankfurterApiClient {
  export type GetCurrenciesRequest = {
    /** Set to 'all' to include legacy currencies */
    scope?: Scope;
    /** Comma-separated list of data providers to include */
    providers?: string;
  };

  export type GetCurrencyRequest = {
    code: string;
  };

  export class GetCurrencyError extends ApiError {
    declare readonly payload: Declared<"notFoundModel", NotFoundModel> | Undeclared;

    static readonly errors: ErrorDecoders<GetCurrencyError> = [
      { on: 404, kind: "notFoundModel", decode: { kind: "json", schema: notFoundModelSchema } },
    ];
  }

  export type GetRateRequest = {
    base: string;
    quote: string;
    /** Specific date (YYYY-MM-DD). Cannot be combined with from/to. */
    date?: string;
    /** Comma-separated list of data providers to include */
    providers?: string;
  };

  export class GetRateError extends ApiError {
    declare readonly payload:
      | Declared<"unprocessableEntityModel", UnprocessableEntityModel>
      | Declared<"notFoundModel", NotFoundModel>
      | Declared<"serviceUnavailableModel", ServiceUnavailableModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRateError> = [
      {
        on: 422,
        kind: "unprocessableEntityModel",
        decode: { kind: "json", schema: unprocessableEntityModelSchema },
      },
      { on: 404, kind: "notFoundModel", decode: { kind: "json", schema: notFoundModelSchema } },
      {
        on: 503,
        kind: "serviceUnavailableModel",
        decode: { kind: "json", schema: serviceUnavailableModelSchema },
      },
    ];
  }

  export type GetRatesRequest = {
    /** Specific date (YYYY-MM-DD). Cannot be combined with from/to. */
    date?: string;
    /** Start of date range (YYYY-MM-DD) */
    from?: string;
    /** End of date range (YYYY-MM-DD). Defaults to today. */
    to?: string;
    /** Base currency (default: EUR) @default "EUR" */
    base?: string;
    /** Comma-separated list of quote currencies to include */
    quotes?: string;
    /** Comma-separated list of data providers to include */
    providers?: string;
    /** Downsample rates by time period. Only applies to date ranges. */
    group?: Group;
    /**
     * Comma-separated list of optional fields to include per record. Currently supports
     * `providers`, which adds an array of `{ key, date, rate }` objects per record showing each
     * provider's individual observation date and rate. Outliers excluded from the blend (and
     * providers whose rate was overridden by a currency peg) are flagged with `excluded: true`. The
     * field is omitted on synthesized peg rows where no provider published the quote. In CSV
     * output, the `providers` column is encoded as `KEY:RATE` pairs joined by `|`, with a trailing
     * `*` on excluded entries (e.g. `ECB:0.92|FED:1.50*`).
     */
    expand?: Expand;
  };

  export class GetRatesError extends ApiError {
    declare readonly payload:
      | Declared<"unprocessableEntityModel", UnprocessableEntityModel>
      | Declared<"notFoundModel", NotFoundModel>
      | Declared<"serviceUnavailableModel", ServiceUnavailableModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRatesError> = [
      {
        on: 422,
        kind: "unprocessableEntityModel",
        decode: { kind: "json", schema: unprocessableEntityModelSchema },
      },
      { on: 404, kind: "notFoundModel", decode: { kind: "json", schema: notFoundModelSchema } },
      {
        on: 503,
        kind: "serviceUnavailableModel",
        decode: { kind: "json", schema: serviceUnavailableModelSchema },
      },
    ];
  }
}
