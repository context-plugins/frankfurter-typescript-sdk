export { FrankfurterApiClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export { currencySchema, type Currency } from "./models/currency.js";
export { currencyDetailSchema, type CurrencyDetail } from "./models/currency-detail.js";
export { notFoundSchema, type NotFound } from "./models/not-found.js";
export { notFound1Schema, type NotFound1 } from "./models/not-found1.js";
export { pegSchema, type Peg } from "./models/peg.js";
export { providerSchema, type Provider } from "./models/provider.js";
export { provider2Schema, type Provider2 } from "./models/provider2.js";
export { PublishCadence, publishCadenceSchema } from "./models/publish-cadence.js";
export { rateSchema, type Rate } from "./models/rate.js";
export { serviceUnavailableSchema, type ServiceUnavailable } from "./models/service-unavailable.js";
export { serviceUnavailable1Schema, type ServiceUnavailable1 } from "./models/service-unavailable1.js";
export { unprocessableEntitySchema, type UnprocessableEntity } from "./models/unprocessable-entity.js";
export { unprocessableEntity1Schema, type UnprocessableEntity1 } from "./models/unprocessable-entity1.js";
export { Expand, expandSchema } from "./models/expand.js";
export { Group, groupSchema } from "./models/group.js";
export { Scope, scopeSchema } from "./models/scope.js";

export {
  CoreError as FrankfurterApiError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { ErrorPayload, Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded } from "./core/validation/schema.js";
