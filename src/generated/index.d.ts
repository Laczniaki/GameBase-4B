
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Uzytkownik
 * 
 */
export type Uzytkownik = $Result.DefaultSelection<Prisma.$UzytkownikPayload>
/**
 * Model Gra
 * 
 */
export type Gra = $Result.DefaultSelection<Prisma.$GraPayload>
/**
 * Model Ocena
 * 
 */
export type Ocena = $Result.DefaultSelection<Prisma.$OcenaPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Uzytkowniks
 * const uzytkowniks = await prisma.uzytkownik.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Uzytkowniks
   * const uzytkowniks = await prisma.uzytkownik.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.uzytkownik`: Exposes CRUD operations for the **Uzytkownik** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Uzytkowniks
    * const uzytkowniks = await prisma.uzytkownik.findMany()
    * ```
    */
  get uzytkownik(): Prisma.UzytkownikDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.gra`: Exposes CRUD operations for the **Gra** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Gras
    * const gras = await prisma.gra.findMany()
    * ```
    */
  get gra(): Prisma.GraDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.ocena`: Exposes CRUD operations for the **Ocena** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Ocenas
    * const ocenas = await prisma.ocena.findMany()
    * ```
    */
  get ocena(): Prisma.OcenaDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.19.3
   * Query Engine version: c2990dca591cba766e3b7ef5d9e8a84796e47ab7
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Uzytkownik: 'Uzytkownik',
    Gra: 'Gra',
    Ocena: 'Ocena'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "uzytkownik" | "gra" | "ocena"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Uzytkownik: {
        payload: Prisma.$UzytkownikPayload<ExtArgs>
        fields: Prisma.UzytkownikFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UzytkownikFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UzytkownikPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UzytkownikFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UzytkownikPayload>
          }
          findFirst: {
            args: Prisma.UzytkownikFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UzytkownikPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UzytkownikFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UzytkownikPayload>
          }
          findMany: {
            args: Prisma.UzytkownikFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UzytkownikPayload>[]
          }
          create: {
            args: Prisma.UzytkownikCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UzytkownikPayload>
          }
          createMany: {
            args: Prisma.UzytkownikCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UzytkownikCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UzytkownikPayload>[]
          }
          delete: {
            args: Prisma.UzytkownikDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UzytkownikPayload>
          }
          update: {
            args: Prisma.UzytkownikUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UzytkownikPayload>
          }
          deleteMany: {
            args: Prisma.UzytkownikDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UzytkownikUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UzytkownikUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UzytkownikPayload>[]
          }
          upsert: {
            args: Prisma.UzytkownikUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UzytkownikPayload>
          }
          aggregate: {
            args: Prisma.UzytkownikAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUzytkownik>
          }
          groupBy: {
            args: Prisma.UzytkownikGroupByArgs<ExtArgs>
            result: $Utils.Optional<UzytkownikGroupByOutputType>[]
          }
          count: {
            args: Prisma.UzytkownikCountArgs<ExtArgs>
            result: $Utils.Optional<UzytkownikCountAggregateOutputType> | number
          }
        }
      }
      Gra: {
        payload: Prisma.$GraPayload<ExtArgs>
        fields: Prisma.GraFieldRefs
        operations: {
          findUnique: {
            args: Prisma.GraFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GraPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.GraFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GraPayload>
          }
          findFirst: {
            args: Prisma.GraFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GraPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.GraFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GraPayload>
          }
          findMany: {
            args: Prisma.GraFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GraPayload>[]
          }
          create: {
            args: Prisma.GraCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GraPayload>
          }
          createMany: {
            args: Prisma.GraCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.GraCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GraPayload>[]
          }
          delete: {
            args: Prisma.GraDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GraPayload>
          }
          update: {
            args: Prisma.GraUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GraPayload>
          }
          deleteMany: {
            args: Prisma.GraDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.GraUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.GraUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GraPayload>[]
          }
          upsert: {
            args: Prisma.GraUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GraPayload>
          }
          aggregate: {
            args: Prisma.GraAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateGra>
          }
          groupBy: {
            args: Prisma.GraGroupByArgs<ExtArgs>
            result: $Utils.Optional<GraGroupByOutputType>[]
          }
          count: {
            args: Prisma.GraCountArgs<ExtArgs>
            result: $Utils.Optional<GraCountAggregateOutputType> | number
          }
        }
      }
      Ocena: {
        payload: Prisma.$OcenaPayload<ExtArgs>
        fields: Prisma.OcenaFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OcenaFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OcenaPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OcenaFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OcenaPayload>
          }
          findFirst: {
            args: Prisma.OcenaFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OcenaPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OcenaFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OcenaPayload>
          }
          findMany: {
            args: Prisma.OcenaFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OcenaPayload>[]
          }
          create: {
            args: Prisma.OcenaCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OcenaPayload>
          }
          createMany: {
            args: Prisma.OcenaCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.OcenaCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OcenaPayload>[]
          }
          delete: {
            args: Prisma.OcenaDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OcenaPayload>
          }
          update: {
            args: Prisma.OcenaUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OcenaPayload>
          }
          deleteMany: {
            args: Prisma.OcenaDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OcenaUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.OcenaUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OcenaPayload>[]
          }
          upsert: {
            args: Prisma.OcenaUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OcenaPayload>
          }
          aggregate: {
            args: Prisma.OcenaAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOcena>
          }
          groupBy: {
            args: Prisma.OcenaGroupByArgs<ExtArgs>
            result: $Utils.Optional<OcenaGroupByOutputType>[]
          }
          count: {
            args: Prisma.OcenaCountArgs<ExtArgs>
            result: $Utils.Optional<OcenaCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    uzytkownik?: UzytkownikOmit
    gra?: GraOmit
    ocena?: OcenaOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type UzytkownikCountOutputType
   */

  export type UzytkownikCountOutputType = {
    oceny: number
  }

  export type UzytkownikCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    oceny?: boolean | UzytkownikCountOutputTypeCountOcenyArgs
  }

  // Custom InputTypes
  /**
   * UzytkownikCountOutputType without action
   */
  export type UzytkownikCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UzytkownikCountOutputType
     */
    select?: UzytkownikCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UzytkownikCountOutputType without action
   */
  export type UzytkownikCountOutputTypeCountOcenyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OcenaWhereInput
  }


  /**
   * Count Type GraCountOutputType
   */

  export type GraCountOutputType = {
    oceny: number
  }

  export type GraCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    oceny?: boolean | GraCountOutputTypeCountOcenyArgs
  }

  // Custom InputTypes
  /**
   * GraCountOutputType without action
   */
  export type GraCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GraCountOutputType
     */
    select?: GraCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * GraCountOutputType without action
   */
  export type GraCountOutputTypeCountOcenyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OcenaWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Uzytkownik
   */

  export type AggregateUzytkownik = {
    _count: UzytkownikCountAggregateOutputType | null
    _avg: UzytkownikAvgAggregateOutputType | null
    _sum: UzytkownikSumAggregateOutputType | null
    _min: UzytkownikMinAggregateOutputType | null
    _max: UzytkownikMaxAggregateOutputType | null
  }

  export type UzytkownikAvgAggregateOutputType = {
    id: number | null
  }

  export type UzytkownikSumAggregateOutputType = {
    id: number | null
  }

  export type UzytkownikMinAggregateOutputType = {
    id: number | null
    email: string | null
    haslo: string | null
    rola: string | null
  }

  export type UzytkownikMaxAggregateOutputType = {
    id: number | null
    email: string | null
    haslo: string | null
    rola: string | null
  }

  export type UzytkownikCountAggregateOutputType = {
    id: number
    email: number
    haslo: number
    rola: number
    _all: number
  }


  export type UzytkownikAvgAggregateInputType = {
    id?: true
  }

  export type UzytkownikSumAggregateInputType = {
    id?: true
  }

  export type UzytkownikMinAggregateInputType = {
    id?: true
    email?: true
    haslo?: true
    rola?: true
  }

  export type UzytkownikMaxAggregateInputType = {
    id?: true
    email?: true
    haslo?: true
    rola?: true
  }

  export type UzytkownikCountAggregateInputType = {
    id?: true
    email?: true
    haslo?: true
    rola?: true
    _all?: true
  }

  export type UzytkownikAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Uzytkownik to aggregate.
     */
    where?: UzytkownikWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Uzytkowniks to fetch.
     */
    orderBy?: UzytkownikOrderByWithRelationInput | UzytkownikOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UzytkownikWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Uzytkowniks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Uzytkowniks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Uzytkowniks
    **/
    _count?: true | UzytkownikCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UzytkownikAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UzytkownikSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UzytkownikMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UzytkownikMaxAggregateInputType
  }

  export type GetUzytkownikAggregateType<T extends UzytkownikAggregateArgs> = {
        [P in keyof T & keyof AggregateUzytkownik]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUzytkownik[P]>
      : GetScalarType<T[P], AggregateUzytkownik[P]>
  }




  export type UzytkownikGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UzytkownikWhereInput
    orderBy?: UzytkownikOrderByWithAggregationInput | UzytkownikOrderByWithAggregationInput[]
    by: UzytkownikScalarFieldEnum[] | UzytkownikScalarFieldEnum
    having?: UzytkownikScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UzytkownikCountAggregateInputType | true
    _avg?: UzytkownikAvgAggregateInputType
    _sum?: UzytkownikSumAggregateInputType
    _min?: UzytkownikMinAggregateInputType
    _max?: UzytkownikMaxAggregateInputType
  }

  export type UzytkownikGroupByOutputType = {
    id: number
    email: string
    haslo: string
    rola: string
    _count: UzytkownikCountAggregateOutputType | null
    _avg: UzytkownikAvgAggregateOutputType | null
    _sum: UzytkownikSumAggregateOutputType | null
    _min: UzytkownikMinAggregateOutputType | null
    _max: UzytkownikMaxAggregateOutputType | null
  }

  type GetUzytkownikGroupByPayload<T extends UzytkownikGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UzytkownikGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UzytkownikGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UzytkownikGroupByOutputType[P]>
            : GetScalarType<T[P], UzytkownikGroupByOutputType[P]>
        }
      >
    >


  export type UzytkownikSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    haslo?: boolean
    rola?: boolean
    oceny?: boolean | Uzytkownik$ocenyArgs<ExtArgs>
    _count?: boolean | UzytkownikCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["uzytkownik"]>

  export type UzytkownikSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    haslo?: boolean
    rola?: boolean
  }, ExtArgs["result"]["uzytkownik"]>

  export type UzytkownikSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    haslo?: boolean
    rola?: boolean
  }, ExtArgs["result"]["uzytkownik"]>

  export type UzytkownikSelectScalar = {
    id?: boolean
    email?: boolean
    haslo?: boolean
    rola?: boolean
  }

  export type UzytkownikOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "email" | "haslo" | "rola", ExtArgs["result"]["uzytkownik"]>
  export type UzytkownikInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    oceny?: boolean | Uzytkownik$ocenyArgs<ExtArgs>
    _count?: boolean | UzytkownikCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UzytkownikIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UzytkownikIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UzytkownikPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Uzytkownik"
    objects: {
      oceny: Prisma.$OcenaPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      email: string
      haslo: string
      rola: string
    }, ExtArgs["result"]["uzytkownik"]>
    composites: {}
  }

  type UzytkownikGetPayload<S extends boolean | null | undefined | UzytkownikDefaultArgs> = $Result.GetResult<Prisma.$UzytkownikPayload, S>

  type UzytkownikCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UzytkownikFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UzytkownikCountAggregateInputType | true
    }

  export interface UzytkownikDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Uzytkownik'], meta: { name: 'Uzytkownik' } }
    /**
     * Find zero or one Uzytkownik that matches the filter.
     * @param {UzytkownikFindUniqueArgs} args - Arguments to find a Uzytkownik
     * @example
     * // Get one Uzytkownik
     * const uzytkownik = await prisma.uzytkownik.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UzytkownikFindUniqueArgs>(args: SelectSubset<T, UzytkownikFindUniqueArgs<ExtArgs>>): Prisma__UzytkownikClient<$Result.GetResult<Prisma.$UzytkownikPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Uzytkownik that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UzytkownikFindUniqueOrThrowArgs} args - Arguments to find a Uzytkownik
     * @example
     * // Get one Uzytkownik
     * const uzytkownik = await prisma.uzytkownik.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UzytkownikFindUniqueOrThrowArgs>(args: SelectSubset<T, UzytkownikFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UzytkownikClient<$Result.GetResult<Prisma.$UzytkownikPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Uzytkownik that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UzytkownikFindFirstArgs} args - Arguments to find a Uzytkownik
     * @example
     * // Get one Uzytkownik
     * const uzytkownik = await prisma.uzytkownik.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UzytkownikFindFirstArgs>(args?: SelectSubset<T, UzytkownikFindFirstArgs<ExtArgs>>): Prisma__UzytkownikClient<$Result.GetResult<Prisma.$UzytkownikPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Uzytkownik that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UzytkownikFindFirstOrThrowArgs} args - Arguments to find a Uzytkownik
     * @example
     * // Get one Uzytkownik
     * const uzytkownik = await prisma.uzytkownik.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UzytkownikFindFirstOrThrowArgs>(args?: SelectSubset<T, UzytkownikFindFirstOrThrowArgs<ExtArgs>>): Prisma__UzytkownikClient<$Result.GetResult<Prisma.$UzytkownikPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Uzytkowniks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UzytkownikFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Uzytkowniks
     * const uzytkowniks = await prisma.uzytkownik.findMany()
     * 
     * // Get first 10 Uzytkowniks
     * const uzytkowniks = await prisma.uzytkownik.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const uzytkownikWithIdOnly = await prisma.uzytkownik.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UzytkownikFindManyArgs>(args?: SelectSubset<T, UzytkownikFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UzytkownikPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Uzytkownik.
     * @param {UzytkownikCreateArgs} args - Arguments to create a Uzytkownik.
     * @example
     * // Create one Uzytkownik
     * const Uzytkownik = await prisma.uzytkownik.create({
     *   data: {
     *     // ... data to create a Uzytkownik
     *   }
     * })
     * 
     */
    create<T extends UzytkownikCreateArgs>(args: SelectSubset<T, UzytkownikCreateArgs<ExtArgs>>): Prisma__UzytkownikClient<$Result.GetResult<Prisma.$UzytkownikPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Uzytkowniks.
     * @param {UzytkownikCreateManyArgs} args - Arguments to create many Uzytkowniks.
     * @example
     * // Create many Uzytkowniks
     * const uzytkownik = await prisma.uzytkownik.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UzytkownikCreateManyArgs>(args?: SelectSubset<T, UzytkownikCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Uzytkowniks and returns the data saved in the database.
     * @param {UzytkownikCreateManyAndReturnArgs} args - Arguments to create many Uzytkowniks.
     * @example
     * // Create many Uzytkowniks
     * const uzytkownik = await prisma.uzytkownik.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Uzytkowniks and only return the `id`
     * const uzytkownikWithIdOnly = await prisma.uzytkownik.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UzytkownikCreateManyAndReturnArgs>(args?: SelectSubset<T, UzytkownikCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UzytkownikPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Uzytkownik.
     * @param {UzytkownikDeleteArgs} args - Arguments to delete one Uzytkownik.
     * @example
     * // Delete one Uzytkownik
     * const Uzytkownik = await prisma.uzytkownik.delete({
     *   where: {
     *     // ... filter to delete one Uzytkownik
     *   }
     * })
     * 
     */
    delete<T extends UzytkownikDeleteArgs>(args: SelectSubset<T, UzytkownikDeleteArgs<ExtArgs>>): Prisma__UzytkownikClient<$Result.GetResult<Prisma.$UzytkownikPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Uzytkownik.
     * @param {UzytkownikUpdateArgs} args - Arguments to update one Uzytkownik.
     * @example
     * // Update one Uzytkownik
     * const uzytkownik = await prisma.uzytkownik.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UzytkownikUpdateArgs>(args: SelectSubset<T, UzytkownikUpdateArgs<ExtArgs>>): Prisma__UzytkownikClient<$Result.GetResult<Prisma.$UzytkownikPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Uzytkowniks.
     * @param {UzytkownikDeleteManyArgs} args - Arguments to filter Uzytkowniks to delete.
     * @example
     * // Delete a few Uzytkowniks
     * const { count } = await prisma.uzytkownik.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UzytkownikDeleteManyArgs>(args?: SelectSubset<T, UzytkownikDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Uzytkowniks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UzytkownikUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Uzytkowniks
     * const uzytkownik = await prisma.uzytkownik.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UzytkownikUpdateManyArgs>(args: SelectSubset<T, UzytkownikUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Uzytkowniks and returns the data updated in the database.
     * @param {UzytkownikUpdateManyAndReturnArgs} args - Arguments to update many Uzytkowniks.
     * @example
     * // Update many Uzytkowniks
     * const uzytkownik = await prisma.uzytkownik.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Uzytkowniks and only return the `id`
     * const uzytkownikWithIdOnly = await prisma.uzytkownik.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UzytkownikUpdateManyAndReturnArgs>(args: SelectSubset<T, UzytkownikUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UzytkownikPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Uzytkownik.
     * @param {UzytkownikUpsertArgs} args - Arguments to update or create a Uzytkownik.
     * @example
     * // Update or create a Uzytkownik
     * const uzytkownik = await prisma.uzytkownik.upsert({
     *   create: {
     *     // ... data to create a Uzytkownik
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Uzytkownik we want to update
     *   }
     * })
     */
    upsert<T extends UzytkownikUpsertArgs>(args: SelectSubset<T, UzytkownikUpsertArgs<ExtArgs>>): Prisma__UzytkownikClient<$Result.GetResult<Prisma.$UzytkownikPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Uzytkowniks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UzytkownikCountArgs} args - Arguments to filter Uzytkowniks to count.
     * @example
     * // Count the number of Uzytkowniks
     * const count = await prisma.uzytkownik.count({
     *   where: {
     *     // ... the filter for the Uzytkowniks we want to count
     *   }
     * })
    **/
    count<T extends UzytkownikCountArgs>(
      args?: Subset<T, UzytkownikCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UzytkownikCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Uzytkownik.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UzytkownikAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UzytkownikAggregateArgs>(args: Subset<T, UzytkownikAggregateArgs>): Prisma.PrismaPromise<GetUzytkownikAggregateType<T>>

    /**
     * Group by Uzytkownik.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UzytkownikGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UzytkownikGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UzytkownikGroupByArgs['orderBy'] }
        : { orderBy?: UzytkownikGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UzytkownikGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUzytkownikGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Uzytkownik model
   */
  readonly fields: UzytkownikFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Uzytkownik.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UzytkownikClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    oceny<T extends Uzytkownik$ocenyArgs<ExtArgs> = {}>(args?: Subset<T, Uzytkownik$ocenyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OcenaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Uzytkownik model
   */
  interface UzytkownikFieldRefs {
    readonly id: FieldRef<"Uzytkownik", 'Int'>
    readonly email: FieldRef<"Uzytkownik", 'String'>
    readonly haslo: FieldRef<"Uzytkownik", 'String'>
    readonly rola: FieldRef<"Uzytkownik", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Uzytkownik findUnique
   */
  export type UzytkownikFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Uzytkownik
     */
    select?: UzytkownikSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Uzytkownik
     */
    omit?: UzytkownikOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UzytkownikInclude<ExtArgs> | null
    /**
     * Filter, which Uzytkownik to fetch.
     */
    where: UzytkownikWhereUniqueInput
  }

  /**
   * Uzytkownik findUniqueOrThrow
   */
  export type UzytkownikFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Uzytkownik
     */
    select?: UzytkownikSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Uzytkownik
     */
    omit?: UzytkownikOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UzytkownikInclude<ExtArgs> | null
    /**
     * Filter, which Uzytkownik to fetch.
     */
    where: UzytkownikWhereUniqueInput
  }

  /**
   * Uzytkownik findFirst
   */
  export type UzytkownikFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Uzytkownik
     */
    select?: UzytkownikSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Uzytkownik
     */
    omit?: UzytkownikOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UzytkownikInclude<ExtArgs> | null
    /**
     * Filter, which Uzytkownik to fetch.
     */
    where?: UzytkownikWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Uzytkowniks to fetch.
     */
    orderBy?: UzytkownikOrderByWithRelationInput | UzytkownikOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Uzytkowniks.
     */
    cursor?: UzytkownikWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Uzytkowniks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Uzytkowniks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Uzytkowniks.
     */
    distinct?: UzytkownikScalarFieldEnum | UzytkownikScalarFieldEnum[]
  }

  /**
   * Uzytkownik findFirstOrThrow
   */
  export type UzytkownikFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Uzytkownik
     */
    select?: UzytkownikSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Uzytkownik
     */
    omit?: UzytkownikOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UzytkownikInclude<ExtArgs> | null
    /**
     * Filter, which Uzytkownik to fetch.
     */
    where?: UzytkownikWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Uzytkowniks to fetch.
     */
    orderBy?: UzytkownikOrderByWithRelationInput | UzytkownikOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Uzytkowniks.
     */
    cursor?: UzytkownikWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Uzytkowniks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Uzytkowniks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Uzytkowniks.
     */
    distinct?: UzytkownikScalarFieldEnum | UzytkownikScalarFieldEnum[]
  }

  /**
   * Uzytkownik findMany
   */
  export type UzytkownikFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Uzytkownik
     */
    select?: UzytkownikSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Uzytkownik
     */
    omit?: UzytkownikOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UzytkownikInclude<ExtArgs> | null
    /**
     * Filter, which Uzytkowniks to fetch.
     */
    where?: UzytkownikWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Uzytkowniks to fetch.
     */
    orderBy?: UzytkownikOrderByWithRelationInput | UzytkownikOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Uzytkowniks.
     */
    cursor?: UzytkownikWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Uzytkowniks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Uzytkowniks.
     */
    skip?: number
    distinct?: UzytkownikScalarFieldEnum | UzytkownikScalarFieldEnum[]
  }

  /**
   * Uzytkownik create
   */
  export type UzytkownikCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Uzytkownik
     */
    select?: UzytkownikSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Uzytkownik
     */
    omit?: UzytkownikOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UzytkownikInclude<ExtArgs> | null
    /**
     * The data needed to create a Uzytkownik.
     */
    data: XOR<UzytkownikCreateInput, UzytkownikUncheckedCreateInput>
  }

  /**
   * Uzytkownik createMany
   */
  export type UzytkownikCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Uzytkowniks.
     */
    data: UzytkownikCreateManyInput | UzytkownikCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Uzytkownik createManyAndReturn
   */
  export type UzytkownikCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Uzytkownik
     */
    select?: UzytkownikSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Uzytkownik
     */
    omit?: UzytkownikOmit<ExtArgs> | null
    /**
     * The data used to create many Uzytkowniks.
     */
    data: UzytkownikCreateManyInput | UzytkownikCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Uzytkownik update
   */
  export type UzytkownikUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Uzytkownik
     */
    select?: UzytkownikSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Uzytkownik
     */
    omit?: UzytkownikOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UzytkownikInclude<ExtArgs> | null
    /**
     * The data needed to update a Uzytkownik.
     */
    data: XOR<UzytkownikUpdateInput, UzytkownikUncheckedUpdateInput>
    /**
     * Choose, which Uzytkownik to update.
     */
    where: UzytkownikWhereUniqueInput
  }

  /**
   * Uzytkownik updateMany
   */
  export type UzytkownikUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Uzytkowniks.
     */
    data: XOR<UzytkownikUpdateManyMutationInput, UzytkownikUncheckedUpdateManyInput>
    /**
     * Filter which Uzytkowniks to update
     */
    where?: UzytkownikWhereInput
    /**
     * Limit how many Uzytkowniks to update.
     */
    limit?: number
  }

  /**
   * Uzytkownik updateManyAndReturn
   */
  export type UzytkownikUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Uzytkownik
     */
    select?: UzytkownikSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Uzytkownik
     */
    omit?: UzytkownikOmit<ExtArgs> | null
    /**
     * The data used to update Uzytkowniks.
     */
    data: XOR<UzytkownikUpdateManyMutationInput, UzytkownikUncheckedUpdateManyInput>
    /**
     * Filter which Uzytkowniks to update
     */
    where?: UzytkownikWhereInput
    /**
     * Limit how many Uzytkowniks to update.
     */
    limit?: number
  }

  /**
   * Uzytkownik upsert
   */
  export type UzytkownikUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Uzytkownik
     */
    select?: UzytkownikSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Uzytkownik
     */
    omit?: UzytkownikOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UzytkownikInclude<ExtArgs> | null
    /**
     * The filter to search for the Uzytkownik to update in case it exists.
     */
    where: UzytkownikWhereUniqueInput
    /**
     * In case the Uzytkownik found by the `where` argument doesn't exist, create a new Uzytkownik with this data.
     */
    create: XOR<UzytkownikCreateInput, UzytkownikUncheckedCreateInput>
    /**
     * In case the Uzytkownik was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UzytkownikUpdateInput, UzytkownikUncheckedUpdateInput>
  }

  /**
   * Uzytkownik delete
   */
  export type UzytkownikDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Uzytkownik
     */
    select?: UzytkownikSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Uzytkownik
     */
    omit?: UzytkownikOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UzytkownikInclude<ExtArgs> | null
    /**
     * Filter which Uzytkownik to delete.
     */
    where: UzytkownikWhereUniqueInput
  }

  /**
   * Uzytkownik deleteMany
   */
  export type UzytkownikDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Uzytkowniks to delete
     */
    where?: UzytkownikWhereInput
    /**
     * Limit how many Uzytkowniks to delete.
     */
    limit?: number
  }

  /**
   * Uzytkownik.oceny
   */
  export type Uzytkownik$ocenyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Ocena
     */
    select?: OcenaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Ocena
     */
    omit?: OcenaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OcenaInclude<ExtArgs> | null
    where?: OcenaWhereInput
    orderBy?: OcenaOrderByWithRelationInput | OcenaOrderByWithRelationInput[]
    cursor?: OcenaWhereUniqueInput
    take?: number
    skip?: number
    distinct?: OcenaScalarFieldEnum | OcenaScalarFieldEnum[]
  }

  /**
   * Uzytkownik without action
   */
  export type UzytkownikDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Uzytkownik
     */
    select?: UzytkownikSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Uzytkownik
     */
    omit?: UzytkownikOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UzytkownikInclude<ExtArgs> | null
  }


  /**
   * Model Gra
   */

  export type AggregateGra = {
    _count: GraCountAggregateOutputType | null
    _avg: GraAvgAggregateOutputType | null
    _sum: GraSumAggregateOutputType | null
    _min: GraMinAggregateOutputType | null
    _max: GraMaxAggregateOutputType | null
  }

  export type GraAvgAggregateOutputType = {
    id: number | null
  }

  export type GraSumAggregateOutputType = {
    id: number | null
  }

  export type GraMinAggregateOutputType = {
    id: number | null
    tytul: string | null
    kategoria: string | null
    opis: string | null
  }

  export type GraMaxAggregateOutputType = {
    id: number | null
    tytul: string | null
    kategoria: string | null
    opis: string | null
  }

  export type GraCountAggregateOutputType = {
    id: number
    tytul: number
    kategoria: number
    opis: number
    _all: number
  }


  export type GraAvgAggregateInputType = {
    id?: true
  }

  export type GraSumAggregateInputType = {
    id?: true
  }

  export type GraMinAggregateInputType = {
    id?: true
    tytul?: true
    kategoria?: true
    opis?: true
  }

  export type GraMaxAggregateInputType = {
    id?: true
    tytul?: true
    kategoria?: true
    opis?: true
  }

  export type GraCountAggregateInputType = {
    id?: true
    tytul?: true
    kategoria?: true
    opis?: true
    _all?: true
  }

  export type GraAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Gra to aggregate.
     */
    where?: GraWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Gras to fetch.
     */
    orderBy?: GraOrderByWithRelationInput | GraOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: GraWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Gras from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Gras.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Gras
    **/
    _count?: true | GraCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: GraAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: GraSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: GraMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: GraMaxAggregateInputType
  }

  export type GetGraAggregateType<T extends GraAggregateArgs> = {
        [P in keyof T & keyof AggregateGra]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateGra[P]>
      : GetScalarType<T[P], AggregateGra[P]>
  }




  export type GraGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: GraWhereInput
    orderBy?: GraOrderByWithAggregationInput | GraOrderByWithAggregationInput[]
    by: GraScalarFieldEnum[] | GraScalarFieldEnum
    having?: GraScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: GraCountAggregateInputType | true
    _avg?: GraAvgAggregateInputType
    _sum?: GraSumAggregateInputType
    _min?: GraMinAggregateInputType
    _max?: GraMaxAggregateInputType
  }

  export type GraGroupByOutputType = {
    id: number
    tytul: string
    kategoria: string
    opis: string
    _count: GraCountAggregateOutputType | null
    _avg: GraAvgAggregateOutputType | null
    _sum: GraSumAggregateOutputType | null
    _min: GraMinAggregateOutputType | null
    _max: GraMaxAggregateOutputType | null
  }

  type GetGraGroupByPayload<T extends GraGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<GraGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof GraGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], GraGroupByOutputType[P]>
            : GetScalarType<T[P], GraGroupByOutputType[P]>
        }
      >
    >


  export type GraSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tytul?: boolean
    kategoria?: boolean
    opis?: boolean
    oceny?: boolean | Gra$ocenyArgs<ExtArgs>
    _count?: boolean | GraCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["gra"]>

  export type GraSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tytul?: boolean
    kategoria?: boolean
    opis?: boolean
  }, ExtArgs["result"]["gra"]>

  export type GraSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tytul?: boolean
    kategoria?: boolean
    opis?: boolean
  }, ExtArgs["result"]["gra"]>

  export type GraSelectScalar = {
    id?: boolean
    tytul?: boolean
    kategoria?: boolean
    opis?: boolean
  }

  export type GraOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "tytul" | "kategoria" | "opis", ExtArgs["result"]["gra"]>
  export type GraInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    oceny?: boolean | Gra$ocenyArgs<ExtArgs>
    _count?: boolean | GraCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type GraIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type GraIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $GraPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Gra"
    objects: {
      oceny: Prisma.$OcenaPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      tytul: string
      kategoria: string
      opis: string
    }, ExtArgs["result"]["gra"]>
    composites: {}
  }

  type GraGetPayload<S extends boolean | null | undefined | GraDefaultArgs> = $Result.GetResult<Prisma.$GraPayload, S>

  type GraCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<GraFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: GraCountAggregateInputType | true
    }

  export interface GraDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Gra'], meta: { name: 'Gra' } }
    /**
     * Find zero or one Gra that matches the filter.
     * @param {GraFindUniqueArgs} args - Arguments to find a Gra
     * @example
     * // Get one Gra
     * const gra = await prisma.gra.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends GraFindUniqueArgs>(args: SelectSubset<T, GraFindUniqueArgs<ExtArgs>>): Prisma__GraClient<$Result.GetResult<Prisma.$GraPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Gra that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {GraFindUniqueOrThrowArgs} args - Arguments to find a Gra
     * @example
     * // Get one Gra
     * const gra = await prisma.gra.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends GraFindUniqueOrThrowArgs>(args: SelectSubset<T, GraFindUniqueOrThrowArgs<ExtArgs>>): Prisma__GraClient<$Result.GetResult<Prisma.$GraPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Gra that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GraFindFirstArgs} args - Arguments to find a Gra
     * @example
     * // Get one Gra
     * const gra = await prisma.gra.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends GraFindFirstArgs>(args?: SelectSubset<T, GraFindFirstArgs<ExtArgs>>): Prisma__GraClient<$Result.GetResult<Prisma.$GraPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Gra that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GraFindFirstOrThrowArgs} args - Arguments to find a Gra
     * @example
     * // Get one Gra
     * const gra = await prisma.gra.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends GraFindFirstOrThrowArgs>(args?: SelectSubset<T, GraFindFirstOrThrowArgs<ExtArgs>>): Prisma__GraClient<$Result.GetResult<Prisma.$GraPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Gras that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GraFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Gras
     * const gras = await prisma.gra.findMany()
     * 
     * // Get first 10 Gras
     * const gras = await prisma.gra.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const graWithIdOnly = await prisma.gra.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends GraFindManyArgs>(args?: SelectSubset<T, GraFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GraPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Gra.
     * @param {GraCreateArgs} args - Arguments to create a Gra.
     * @example
     * // Create one Gra
     * const Gra = await prisma.gra.create({
     *   data: {
     *     // ... data to create a Gra
     *   }
     * })
     * 
     */
    create<T extends GraCreateArgs>(args: SelectSubset<T, GraCreateArgs<ExtArgs>>): Prisma__GraClient<$Result.GetResult<Prisma.$GraPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Gras.
     * @param {GraCreateManyArgs} args - Arguments to create many Gras.
     * @example
     * // Create many Gras
     * const gra = await prisma.gra.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends GraCreateManyArgs>(args?: SelectSubset<T, GraCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Gras and returns the data saved in the database.
     * @param {GraCreateManyAndReturnArgs} args - Arguments to create many Gras.
     * @example
     * // Create many Gras
     * const gra = await prisma.gra.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Gras and only return the `id`
     * const graWithIdOnly = await prisma.gra.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends GraCreateManyAndReturnArgs>(args?: SelectSubset<T, GraCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GraPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Gra.
     * @param {GraDeleteArgs} args - Arguments to delete one Gra.
     * @example
     * // Delete one Gra
     * const Gra = await prisma.gra.delete({
     *   where: {
     *     // ... filter to delete one Gra
     *   }
     * })
     * 
     */
    delete<T extends GraDeleteArgs>(args: SelectSubset<T, GraDeleteArgs<ExtArgs>>): Prisma__GraClient<$Result.GetResult<Prisma.$GraPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Gra.
     * @param {GraUpdateArgs} args - Arguments to update one Gra.
     * @example
     * // Update one Gra
     * const gra = await prisma.gra.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends GraUpdateArgs>(args: SelectSubset<T, GraUpdateArgs<ExtArgs>>): Prisma__GraClient<$Result.GetResult<Prisma.$GraPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Gras.
     * @param {GraDeleteManyArgs} args - Arguments to filter Gras to delete.
     * @example
     * // Delete a few Gras
     * const { count } = await prisma.gra.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends GraDeleteManyArgs>(args?: SelectSubset<T, GraDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Gras.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GraUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Gras
     * const gra = await prisma.gra.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends GraUpdateManyArgs>(args: SelectSubset<T, GraUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Gras and returns the data updated in the database.
     * @param {GraUpdateManyAndReturnArgs} args - Arguments to update many Gras.
     * @example
     * // Update many Gras
     * const gra = await prisma.gra.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Gras and only return the `id`
     * const graWithIdOnly = await prisma.gra.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends GraUpdateManyAndReturnArgs>(args: SelectSubset<T, GraUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GraPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Gra.
     * @param {GraUpsertArgs} args - Arguments to update or create a Gra.
     * @example
     * // Update or create a Gra
     * const gra = await prisma.gra.upsert({
     *   create: {
     *     // ... data to create a Gra
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Gra we want to update
     *   }
     * })
     */
    upsert<T extends GraUpsertArgs>(args: SelectSubset<T, GraUpsertArgs<ExtArgs>>): Prisma__GraClient<$Result.GetResult<Prisma.$GraPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Gras.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GraCountArgs} args - Arguments to filter Gras to count.
     * @example
     * // Count the number of Gras
     * const count = await prisma.gra.count({
     *   where: {
     *     // ... the filter for the Gras we want to count
     *   }
     * })
    **/
    count<T extends GraCountArgs>(
      args?: Subset<T, GraCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], GraCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Gra.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GraAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends GraAggregateArgs>(args: Subset<T, GraAggregateArgs>): Prisma.PrismaPromise<GetGraAggregateType<T>>

    /**
     * Group by Gra.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GraGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends GraGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: GraGroupByArgs['orderBy'] }
        : { orderBy?: GraGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, GraGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetGraGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Gra model
   */
  readonly fields: GraFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Gra.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__GraClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    oceny<T extends Gra$ocenyArgs<ExtArgs> = {}>(args?: Subset<T, Gra$ocenyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OcenaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Gra model
   */
  interface GraFieldRefs {
    readonly id: FieldRef<"Gra", 'Int'>
    readonly tytul: FieldRef<"Gra", 'String'>
    readonly kategoria: FieldRef<"Gra", 'String'>
    readonly opis: FieldRef<"Gra", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Gra findUnique
   */
  export type GraFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Gra
     */
    select?: GraSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Gra
     */
    omit?: GraOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GraInclude<ExtArgs> | null
    /**
     * Filter, which Gra to fetch.
     */
    where: GraWhereUniqueInput
  }

  /**
   * Gra findUniqueOrThrow
   */
  export type GraFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Gra
     */
    select?: GraSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Gra
     */
    omit?: GraOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GraInclude<ExtArgs> | null
    /**
     * Filter, which Gra to fetch.
     */
    where: GraWhereUniqueInput
  }

  /**
   * Gra findFirst
   */
  export type GraFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Gra
     */
    select?: GraSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Gra
     */
    omit?: GraOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GraInclude<ExtArgs> | null
    /**
     * Filter, which Gra to fetch.
     */
    where?: GraWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Gras to fetch.
     */
    orderBy?: GraOrderByWithRelationInput | GraOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Gras.
     */
    cursor?: GraWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Gras from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Gras.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Gras.
     */
    distinct?: GraScalarFieldEnum | GraScalarFieldEnum[]
  }

  /**
   * Gra findFirstOrThrow
   */
  export type GraFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Gra
     */
    select?: GraSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Gra
     */
    omit?: GraOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GraInclude<ExtArgs> | null
    /**
     * Filter, which Gra to fetch.
     */
    where?: GraWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Gras to fetch.
     */
    orderBy?: GraOrderByWithRelationInput | GraOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Gras.
     */
    cursor?: GraWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Gras from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Gras.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Gras.
     */
    distinct?: GraScalarFieldEnum | GraScalarFieldEnum[]
  }

  /**
   * Gra findMany
   */
  export type GraFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Gra
     */
    select?: GraSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Gra
     */
    omit?: GraOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GraInclude<ExtArgs> | null
    /**
     * Filter, which Gras to fetch.
     */
    where?: GraWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Gras to fetch.
     */
    orderBy?: GraOrderByWithRelationInput | GraOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Gras.
     */
    cursor?: GraWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Gras from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Gras.
     */
    skip?: number
    distinct?: GraScalarFieldEnum | GraScalarFieldEnum[]
  }

  /**
   * Gra create
   */
  export type GraCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Gra
     */
    select?: GraSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Gra
     */
    omit?: GraOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GraInclude<ExtArgs> | null
    /**
     * The data needed to create a Gra.
     */
    data: XOR<GraCreateInput, GraUncheckedCreateInput>
  }

  /**
   * Gra createMany
   */
  export type GraCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Gras.
     */
    data: GraCreateManyInput | GraCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Gra createManyAndReturn
   */
  export type GraCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Gra
     */
    select?: GraSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Gra
     */
    omit?: GraOmit<ExtArgs> | null
    /**
     * The data used to create many Gras.
     */
    data: GraCreateManyInput | GraCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Gra update
   */
  export type GraUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Gra
     */
    select?: GraSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Gra
     */
    omit?: GraOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GraInclude<ExtArgs> | null
    /**
     * The data needed to update a Gra.
     */
    data: XOR<GraUpdateInput, GraUncheckedUpdateInput>
    /**
     * Choose, which Gra to update.
     */
    where: GraWhereUniqueInput
  }

  /**
   * Gra updateMany
   */
  export type GraUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Gras.
     */
    data: XOR<GraUpdateManyMutationInput, GraUncheckedUpdateManyInput>
    /**
     * Filter which Gras to update
     */
    where?: GraWhereInput
    /**
     * Limit how many Gras to update.
     */
    limit?: number
  }

  /**
   * Gra updateManyAndReturn
   */
  export type GraUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Gra
     */
    select?: GraSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Gra
     */
    omit?: GraOmit<ExtArgs> | null
    /**
     * The data used to update Gras.
     */
    data: XOR<GraUpdateManyMutationInput, GraUncheckedUpdateManyInput>
    /**
     * Filter which Gras to update
     */
    where?: GraWhereInput
    /**
     * Limit how many Gras to update.
     */
    limit?: number
  }

  /**
   * Gra upsert
   */
  export type GraUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Gra
     */
    select?: GraSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Gra
     */
    omit?: GraOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GraInclude<ExtArgs> | null
    /**
     * The filter to search for the Gra to update in case it exists.
     */
    where: GraWhereUniqueInput
    /**
     * In case the Gra found by the `where` argument doesn't exist, create a new Gra with this data.
     */
    create: XOR<GraCreateInput, GraUncheckedCreateInput>
    /**
     * In case the Gra was found with the provided `where` argument, update it with this data.
     */
    update: XOR<GraUpdateInput, GraUncheckedUpdateInput>
  }

  /**
   * Gra delete
   */
  export type GraDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Gra
     */
    select?: GraSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Gra
     */
    omit?: GraOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GraInclude<ExtArgs> | null
    /**
     * Filter which Gra to delete.
     */
    where: GraWhereUniqueInput
  }

  /**
   * Gra deleteMany
   */
  export type GraDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Gras to delete
     */
    where?: GraWhereInput
    /**
     * Limit how many Gras to delete.
     */
    limit?: number
  }

  /**
   * Gra.oceny
   */
  export type Gra$ocenyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Ocena
     */
    select?: OcenaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Ocena
     */
    omit?: OcenaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OcenaInclude<ExtArgs> | null
    where?: OcenaWhereInput
    orderBy?: OcenaOrderByWithRelationInput | OcenaOrderByWithRelationInput[]
    cursor?: OcenaWhereUniqueInput
    take?: number
    skip?: number
    distinct?: OcenaScalarFieldEnum | OcenaScalarFieldEnum[]
  }

  /**
   * Gra without action
   */
  export type GraDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Gra
     */
    select?: GraSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Gra
     */
    omit?: GraOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GraInclude<ExtArgs> | null
  }


  /**
   * Model Ocena
   */

  export type AggregateOcena = {
    _count: OcenaCountAggregateOutputType | null
    _avg: OcenaAvgAggregateOutputType | null
    _sum: OcenaSumAggregateOutputType | null
    _min: OcenaMinAggregateOutputType | null
    _max: OcenaMaxAggregateOutputType | null
  }

  export type OcenaAvgAggregateOutputType = {
    id: number | null
    wartosc: number | null
    graId: number | null
    uzytkownikId: number | null
  }

  export type OcenaSumAggregateOutputType = {
    id: number | null
    wartosc: number | null
    graId: number | null
    uzytkownikId: number | null
  }

  export type OcenaMinAggregateOutputType = {
    id: number | null
    wartosc: number | null
    graId: number | null
    uzytkownikId: number | null
  }

  export type OcenaMaxAggregateOutputType = {
    id: number | null
    wartosc: number | null
    graId: number | null
    uzytkownikId: number | null
  }

  export type OcenaCountAggregateOutputType = {
    id: number
    wartosc: number
    graId: number
    uzytkownikId: number
    _all: number
  }


  export type OcenaAvgAggregateInputType = {
    id?: true
    wartosc?: true
    graId?: true
    uzytkownikId?: true
  }

  export type OcenaSumAggregateInputType = {
    id?: true
    wartosc?: true
    graId?: true
    uzytkownikId?: true
  }

  export type OcenaMinAggregateInputType = {
    id?: true
    wartosc?: true
    graId?: true
    uzytkownikId?: true
  }

  export type OcenaMaxAggregateInputType = {
    id?: true
    wartosc?: true
    graId?: true
    uzytkownikId?: true
  }

  export type OcenaCountAggregateInputType = {
    id?: true
    wartosc?: true
    graId?: true
    uzytkownikId?: true
    _all?: true
  }

  export type OcenaAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Ocena to aggregate.
     */
    where?: OcenaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Ocenas to fetch.
     */
    orderBy?: OcenaOrderByWithRelationInput | OcenaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OcenaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Ocenas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Ocenas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Ocenas
    **/
    _count?: true | OcenaCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: OcenaAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: OcenaSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OcenaMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OcenaMaxAggregateInputType
  }

  export type GetOcenaAggregateType<T extends OcenaAggregateArgs> = {
        [P in keyof T & keyof AggregateOcena]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOcena[P]>
      : GetScalarType<T[P], AggregateOcena[P]>
  }




  export type OcenaGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OcenaWhereInput
    orderBy?: OcenaOrderByWithAggregationInput | OcenaOrderByWithAggregationInput[]
    by: OcenaScalarFieldEnum[] | OcenaScalarFieldEnum
    having?: OcenaScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OcenaCountAggregateInputType | true
    _avg?: OcenaAvgAggregateInputType
    _sum?: OcenaSumAggregateInputType
    _min?: OcenaMinAggregateInputType
    _max?: OcenaMaxAggregateInputType
  }

  export type OcenaGroupByOutputType = {
    id: number
    wartosc: number
    graId: number
    uzytkownikId: number
    _count: OcenaCountAggregateOutputType | null
    _avg: OcenaAvgAggregateOutputType | null
    _sum: OcenaSumAggregateOutputType | null
    _min: OcenaMinAggregateOutputType | null
    _max: OcenaMaxAggregateOutputType | null
  }

  type GetOcenaGroupByPayload<T extends OcenaGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OcenaGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OcenaGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OcenaGroupByOutputType[P]>
            : GetScalarType<T[P], OcenaGroupByOutputType[P]>
        }
      >
    >


  export type OcenaSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    wartosc?: boolean
    graId?: boolean
    uzytkownikId?: boolean
    gra?: boolean | GraDefaultArgs<ExtArgs>
    uzytkownik?: boolean | UzytkownikDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["ocena"]>

  export type OcenaSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    wartosc?: boolean
    graId?: boolean
    uzytkownikId?: boolean
    gra?: boolean | GraDefaultArgs<ExtArgs>
    uzytkownik?: boolean | UzytkownikDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["ocena"]>

  export type OcenaSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    wartosc?: boolean
    graId?: boolean
    uzytkownikId?: boolean
    gra?: boolean | GraDefaultArgs<ExtArgs>
    uzytkownik?: boolean | UzytkownikDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["ocena"]>

  export type OcenaSelectScalar = {
    id?: boolean
    wartosc?: boolean
    graId?: boolean
    uzytkownikId?: boolean
  }

  export type OcenaOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "wartosc" | "graId" | "uzytkownikId", ExtArgs["result"]["ocena"]>
  export type OcenaInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    gra?: boolean | GraDefaultArgs<ExtArgs>
    uzytkownik?: boolean | UzytkownikDefaultArgs<ExtArgs>
  }
  export type OcenaIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    gra?: boolean | GraDefaultArgs<ExtArgs>
    uzytkownik?: boolean | UzytkownikDefaultArgs<ExtArgs>
  }
  export type OcenaIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    gra?: boolean | GraDefaultArgs<ExtArgs>
    uzytkownik?: boolean | UzytkownikDefaultArgs<ExtArgs>
  }

  export type $OcenaPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Ocena"
    objects: {
      gra: Prisma.$GraPayload<ExtArgs>
      uzytkownik: Prisma.$UzytkownikPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      wartosc: number
      graId: number
      uzytkownikId: number
    }, ExtArgs["result"]["ocena"]>
    composites: {}
  }

  type OcenaGetPayload<S extends boolean | null | undefined | OcenaDefaultArgs> = $Result.GetResult<Prisma.$OcenaPayload, S>

  type OcenaCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<OcenaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: OcenaCountAggregateInputType | true
    }

  export interface OcenaDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Ocena'], meta: { name: 'Ocena' } }
    /**
     * Find zero or one Ocena that matches the filter.
     * @param {OcenaFindUniqueArgs} args - Arguments to find a Ocena
     * @example
     * // Get one Ocena
     * const ocena = await prisma.ocena.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OcenaFindUniqueArgs>(args: SelectSubset<T, OcenaFindUniqueArgs<ExtArgs>>): Prisma__OcenaClient<$Result.GetResult<Prisma.$OcenaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Ocena that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {OcenaFindUniqueOrThrowArgs} args - Arguments to find a Ocena
     * @example
     * // Get one Ocena
     * const ocena = await prisma.ocena.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OcenaFindUniqueOrThrowArgs>(args: SelectSubset<T, OcenaFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OcenaClient<$Result.GetResult<Prisma.$OcenaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Ocena that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OcenaFindFirstArgs} args - Arguments to find a Ocena
     * @example
     * // Get one Ocena
     * const ocena = await prisma.ocena.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OcenaFindFirstArgs>(args?: SelectSubset<T, OcenaFindFirstArgs<ExtArgs>>): Prisma__OcenaClient<$Result.GetResult<Prisma.$OcenaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Ocena that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OcenaFindFirstOrThrowArgs} args - Arguments to find a Ocena
     * @example
     * // Get one Ocena
     * const ocena = await prisma.ocena.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OcenaFindFirstOrThrowArgs>(args?: SelectSubset<T, OcenaFindFirstOrThrowArgs<ExtArgs>>): Prisma__OcenaClient<$Result.GetResult<Prisma.$OcenaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Ocenas that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OcenaFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Ocenas
     * const ocenas = await prisma.ocena.findMany()
     * 
     * // Get first 10 Ocenas
     * const ocenas = await prisma.ocena.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const ocenaWithIdOnly = await prisma.ocena.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends OcenaFindManyArgs>(args?: SelectSubset<T, OcenaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OcenaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Ocena.
     * @param {OcenaCreateArgs} args - Arguments to create a Ocena.
     * @example
     * // Create one Ocena
     * const Ocena = await prisma.ocena.create({
     *   data: {
     *     // ... data to create a Ocena
     *   }
     * })
     * 
     */
    create<T extends OcenaCreateArgs>(args: SelectSubset<T, OcenaCreateArgs<ExtArgs>>): Prisma__OcenaClient<$Result.GetResult<Prisma.$OcenaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Ocenas.
     * @param {OcenaCreateManyArgs} args - Arguments to create many Ocenas.
     * @example
     * // Create many Ocenas
     * const ocena = await prisma.ocena.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OcenaCreateManyArgs>(args?: SelectSubset<T, OcenaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Ocenas and returns the data saved in the database.
     * @param {OcenaCreateManyAndReturnArgs} args - Arguments to create many Ocenas.
     * @example
     * // Create many Ocenas
     * const ocena = await prisma.ocena.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Ocenas and only return the `id`
     * const ocenaWithIdOnly = await prisma.ocena.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends OcenaCreateManyAndReturnArgs>(args?: SelectSubset<T, OcenaCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OcenaPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Ocena.
     * @param {OcenaDeleteArgs} args - Arguments to delete one Ocena.
     * @example
     * // Delete one Ocena
     * const Ocena = await prisma.ocena.delete({
     *   where: {
     *     // ... filter to delete one Ocena
     *   }
     * })
     * 
     */
    delete<T extends OcenaDeleteArgs>(args: SelectSubset<T, OcenaDeleteArgs<ExtArgs>>): Prisma__OcenaClient<$Result.GetResult<Prisma.$OcenaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Ocena.
     * @param {OcenaUpdateArgs} args - Arguments to update one Ocena.
     * @example
     * // Update one Ocena
     * const ocena = await prisma.ocena.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OcenaUpdateArgs>(args: SelectSubset<T, OcenaUpdateArgs<ExtArgs>>): Prisma__OcenaClient<$Result.GetResult<Prisma.$OcenaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Ocenas.
     * @param {OcenaDeleteManyArgs} args - Arguments to filter Ocenas to delete.
     * @example
     * // Delete a few Ocenas
     * const { count } = await prisma.ocena.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OcenaDeleteManyArgs>(args?: SelectSubset<T, OcenaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Ocenas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OcenaUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Ocenas
     * const ocena = await prisma.ocena.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OcenaUpdateManyArgs>(args: SelectSubset<T, OcenaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Ocenas and returns the data updated in the database.
     * @param {OcenaUpdateManyAndReturnArgs} args - Arguments to update many Ocenas.
     * @example
     * // Update many Ocenas
     * const ocena = await prisma.ocena.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Ocenas and only return the `id`
     * const ocenaWithIdOnly = await prisma.ocena.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends OcenaUpdateManyAndReturnArgs>(args: SelectSubset<T, OcenaUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OcenaPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Ocena.
     * @param {OcenaUpsertArgs} args - Arguments to update or create a Ocena.
     * @example
     * // Update or create a Ocena
     * const ocena = await prisma.ocena.upsert({
     *   create: {
     *     // ... data to create a Ocena
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Ocena we want to update
     *   }
     * })
     */
    upsert<T extends OcenaUpsertArgs>(args: SelectSubset<T, OcenaUpsertArgs<ExtArgs>>): Prisma__OcenaClient<$Result.GetResult<Prisma.$OcenaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Ocenas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OcenaCountArgs} args - Arguments to filter Ocenas to count.
     * @example
     * // Count the number of Ocenas
     * const count = await prisma.ocena.count({
     *   where: {
     *     // ... the filter for the Ocenas we want to count
     *   }
     * })
    **/
    count<T extends OcenaCountArgs>(
      args?: Subset<T, OcenaCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OcenaCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Ocena.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OcenaAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends OcenaAggregateArgs>(args: Subset<T, OcenaAggregateArgs>): Prisma.PrismaPromise<GetOcenaAggregateType<T>>

    /**
     * Group by Ocena.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OcenaGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends OcenaGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OcenaGroupByArgs['orderBy'] }
        : { orderBy?: OcenaGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, OcenaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOcenaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Ocena model
   */
  readonly fields: OcenaFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Ocena.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OcenaClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    gra<T extends GraDefaultArgs<ExtArgs> = {}>(args?: Subset<T, GraDefaultArgs<ExtArgs>>): Prisma__GraClient<$Result.GetResult<Prisma.$GraPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    uzytkownik<T extends UzytkownikDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UzytkownikDefaultArgs<ExtArgs>>): Prisma__UzytkownikClient<$Result.GetResult<Prisma.$UzytkownikPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Ocena model
   */
  interface OcenaFieldRefs {
    readonly id: FieldRef<"Ocena", 'Int'>
    readonly wartosc: FieldRef<"Ocena", 'Int'>
    readonly graId: FieldRef<"Ocena", 'Int'>
    readonly uzytkownikId: FieldRef<"Ocena", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Ocena findUnique
   */
  export type OcenaFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Ocena
     */
    select?: OcenaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Ocena
     */
    omit?: OcenaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OcenaInclude<ExtArgs> | null
    /**
     * Filter, which Ocena to fetch.
     */
    where: OcenaWhereUniqueInput
  }

  /**
   * Ocena findUniqueOrThrow
   */
  export type OcenaFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Ocena
     */
    select?: OcenaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Ocena
     */
    omit?: OcenaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OcenaInclude<ExtArgs> | null
    /**
     * Filter, which Ocena to fetch.
     */
    where: OcenaWhereUniqueInput
  }

  /**
   * Ocena findFirst
   */
  export type OcenaFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Ocena
     */
    select?: OcenaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Ocena
     */
    omit?: OcenaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OcenaInclude<ExtArgs> | null
    /**
     * Filter, which Ocena to fetch.
     */
    where?: OcenaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Ocenas to fetch.
     */
    orderBy?: OcenaOrderByWithRelationInput | OcenaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Ocenas.
     */
    cursor?: OcenaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Ocenas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Ocenas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Ocenas.
     */
    distinct?: OcenaScalarFieldEnum | OcenaScalarFieldEnum[]
  }

  /**
   * Ocena findFirstOrThrow
   */
  export type OcenaFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Ocena
     */
    select?: OcenaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Ocena
     */
    omit?: OcenaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OcenaInclude<ExtArgs> | null
    /**
     * Filter, which Ocena to fetch.
     */
    where?: OcenaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Ocenas to fetch.
     */
    orderBy?: OcenaOrderByWithRelationInput | OcenaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Ocenas.
     */
    cursor?: OcenaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Ocenas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Ocenas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Ocenas.
     */
    distinct?: OcenaScalarFieldEnum | OcenaScalarFieldEnum[]
  }

  /**
   * Ocena findMany
   */
  export type OcenaFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Ocena
     */
    select?: OcenaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Ocena
     */
    omit?: OcenaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OcenaInclude<ExtArgs> | null
    /**
     * Filter, which Ocenas to fetch.
     */
    where?: OcenaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Ocenas to fetch.
     */
    orderBy?: OcenaOrderByWithRelationInput | OcenaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Ocenas.
     */
    cursor?: OcenaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Ocenas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Ocenas.
     */
    skip?: number
    distinct?: OcenaScalarFieldEnum | OcenaScalarFieldEnum[]
  }

  /**
   * Ocena create
   */
  export type OcenaCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Ocena
     */
    select?: OcenaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Ocena
     */
    omit?: OcenaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OcenaInclude<ExtArgs> | null
    /**
     * The data needed to create a Ocena.
     */
    data: XOR<OcenaCreateInput, OcenaUncheckedCreateInput>
  }

  /**
   * Ocena createMany
   */
  export type OcenaCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Ocenas.
     */
    data: OcenaCreateManyInput | OcenaCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Ocena createManyAndReturn
   */
  export type OcenaCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Ocena
     */
    select?: OcenaSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Ocena
     */
    omit?: OcenaOmit<ExtArgs> | null
    /**
     * The data used to create many Ocenas.
     */
    data: OcenaCreateManyInput | OcenaCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OcenaIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Ocena update
   */
  export type OcenaUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Ocena
     */
    select?: OcenaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Ocena
     */
    omit?: OcenaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OcenaInclude<ExtArgs> | null
    /**
     * The data needed to update a Ocena.
     */
    data: XOR<OcenaUpdateInput, OcenaUncheckedUpdateInput>
    /**
     * Choose, which Ocena to update.
     */
    where: OcenaWhereUniqueInput
  }

  /**
   * Ocena updateMany
   */
  export type OcenaUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Ocenas.
     */
    data: XOR<OcenaUpdateManyMutationInput, OcenaUncheckedUpdateManyInput>
    /**
     * Filter which Ocenas to update
     */
    where?: OcenaWhereInput
    /**
     * Limit how many Ocenas to update.
     */
    limit?: number
  }

  /**
   * Ocena updateManyAndReturn
   */
  export type OcenaUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Ocena
     */
    select?: OcenaSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Ocena
     */
    omit?: OcenaOmit<ExtArgs> | null
    /**
     * The data used to update Ocenas.
     */
    data: XOR<OcenaUpdateManyMutationInput, OcenaUncheckedUpdateManyInput>
    /**
     * Filter which Ocenas to update
     */
    where?: OcenaWhereInput
    /**
     * Limit how many Ocenas to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OcenaIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Ocena upsert
   */
  export type OcenaUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Ocena
     */
    select?: OcenaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Ocena
     */
    omit?: OcenaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OcenaInclude<ExtArgs> | null
    /**
     * The filter to search for the Ocena to update in case it exists.
     */
    where: OcenaWhereUniqueInput
    /**
     * In case the Ocena found by the `where` argument doesn't exist, create a new Ocena with this data.
     */
    create: XOR<OcenaCreateInput, OcenaUncheckedCreateInput>
    /**
     * In case the Ocena was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OcenaUpdateInput, OcenaUncheckedUpdateInput>
  }

  /**
   * Ocena delete
   */
  export type OcenaDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Ocena
     */
    select?: OcenaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Ocena
     */
    omit?: OcenaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OcenaInclude<ExtArgs> | null
    /**
     * Filter which Ocena to delete.
     */
    where: OcenaWhereUniqueInput
  }

  /**
   * Ocena deleteMany
   */
  export type OcenaDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Ocenas to delete
     */
    where?: OcenaWhereInput
    /**
     * Limit how many Ocenas to delete.
     */
    limit?: number
  }

  /**
   * Ocena without action
   */
  export type OcenaDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Ocena
     */
    select?: OcenaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Ocena
     */
    omit?: OcenaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OcenaInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UzytkownikScalarFieldEnum: {
    id: 'id',
    email: 'email',
    haslo: 'haslo',
    rola: 'rola'
  };

  export type UzytkownikScalarFieldEnum = (typeof UzytkownikScalarFieldEnum)[keyof typeof UzytkownikScalarFieldEnum]


  export const GraScalarFieldEnum: {
    id: 'id',
    tytul: 'tytul',
    kategoria: 'kategoria',
    opis: 'opis'
  };

  export type GraScalarFieldEnum = (typeof GraScalarFieldEnum)[keyof typeof GraScalarFieldEnum]


  export const OcenaScalarFieldEnum: {
    id: 'id',
    wartosc: 'wartosc',
    graId: 'graId',
    uzytkownikId: 'uzytkownikId'
  };

  export type OcenaScalarFieldEnum = (typeof OcenaScalarFieldEnum)[keyof typeof OcenaScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type UzytkownikWhereInput = {
    AND?: UzytkownikWhereInput | UzytkownikWhereInput[]
    OR?: UzytkownikWhereInput[]
    NOT?: UzytkownikWhereInput | UzytkownikWhereInput[]
    id?: IntFilter<"Uzytkownik"> | number
    email?: StringFilter<"Uzytkownik"> | string
    haslo?: StringFilter<"Uzytkownik"> | string
    rola?: StringFilter<"Uzytkownik"> | string
    oceny?: OcenaListRelationFilter
  }

  export type UzytkownikOrderByWithRelationInput = {
    id?: SortOrder
    email?: SortOrder
    haslo?: SortOrder
    rola?: SortOrder
    oceny?: OcenaOrderByRelationAggregateInput
  }

  export type UzytkownikWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    email?: string
    AND?: UzytkownikWhereInput | UzytkownikWhereInput[]
    OR?: UzytkownikWhereInput[]
    NOT?: UzytkownikWhereInput | UzytkownikWhereInput[]
    haslo?: StringFilter<"Uzytkownik"> | string
    rola?: StringFilter<"Uzytkownik"> | string
    oceny?: OcenaListRelationFilter
  }, "id" | "email">

  export type UzytkownikOrderByWithAggregationInput = {
    id?: SortOrder
    email?: SortOrder
    haslo?: SortOrder
    rola?: SortOrder
    _count?: UzytkownikCountOrderByAggregateInput
    _avg?: UzytkownikAvgOrderByAggregateInput
    _max?: UzytkownikMaxOrderByAggregateInput
    _min?: UzytkownikMinOrderByAggregateInput
    _sum?: UzytkownikSumOrderByAggregateInput
  }

  export type UzytkownikScalarWhereWithAggregatesInput = {
    AND?: UzytkownikScalarWhereWithAggregatesInput | UzytkownikScalarWhereWithAggregatesInput[]
    OR?: UzytkownikScalarWhereWithAggregatesInput[]
    NOT?: UzytkownikScalarWhereWithAggregatesInput | UzytkownikScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Uzytkownik"> | number
    email?: StringWithAggregatesFilter<"Uzytkownik"> | string
    haslo?: StringWithAggregatesFilter<"Uzytkownik"> | string
    rola?: StringWithAggregatesFilter<"Uzytkownik"> | string
  }

  export type GraWhereInput = {
    AND?: GraWhereInput | GraWhereInput[]
    OR?: GraWhereInput[]
    NOT?: GraWhereInput | GraWhereInput[]
    id?: IntFilter<"Gra"> | number
    tytul?: StringFilter<"Gra"> | string
    kategoria?: StringFilter<"Gra"> | string
    opis?: StringFilter<"Gra"> | string
    oceny?: OcenaListRelationFilter
  }

  export type GraOrderByWithRelationInput = {
    id?: SortOrder
    tytul?: SortOrder
    kategoria?: SortOrder
    opis?: SortOrder
    oceny?: OcenaOrderByRelationAggregateInput
  }

  export type GraWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: GraWhereInput | GraWhereInput[]
    OR?: GraWhereInput[]
    NOT?: GraWhereInput | GraWhereInput[]
    tytul?: StringFilter<"Gra"> | string
    kategoria?: StringFilter<"Gra"> | string
    opis?: StringFilter<"Gra"> | string
    oceny?: OcenaListRelationFilter
  }, "id">

  export type GraOrderByWithAggregationInput = {
    id?: SortOrder
    tytul?: SortOrder
    kategoria?: SortOrder
    opis?: SortOrder
    _count?: GraCountOrderByAggregateInput
    _avg?: GraAvgOrderByAggregateInput
    _max?: GraMaxOrderByAggregateInput
    _min?: GraMinOrderByAggregateInput
    _sum?: GraSumOrderByAggregateInput
  }

  export type GraScalarWhereWithAggregatesInput = {
    AND?: GraScalarWhereWithAggregatesInput | GraScalarWhereWithAggregatesInput[]
    OR?: GraScalarWhereWithAggregatesInput[]
    NOT?: GraScalarWhereWithAggregatesInput | GraScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Gra"> | number
    tytul?: StringWithAggregatesFilter<"Gra"> | string
    kategoria?: StringWithAggregatesFilter<"Gra"> | string
    opis?: StringWithAggregatesFilter<"Gra"> | string
  }

  export type OcenaWhereInput = {
    AND?: OcenaWhereInput | OcenaWhereInput[]
    OR?: OcenaWhereInput[]
    NOT?: OcenaWhereInput | OcenaWhereInput[]
    id?: IntFilter<"Ocena"> | number
    wartosc?: IntFilter<"Ocena"> | number
    graId?: IntFilter<"Ocena"> | number
    uzytkownikId?: IntFilter<"Ocena"> | number
    gra?: XOR<GraScalarRelationFilter, GraWhereInput>
    uzytkownik?: XOR<UzytkownikScalarRelationFilter, UzytkownikWhereInput>
  }

  export type OcenaOrderByWithRelationInput = {
    id?: SortOrder
    wartosc?: SortOrder
    graId?: SortOrder
    uzytkownikId?: SortOrder
    gra?: GraOrderByWithRelationInput
    uzytkownik?: UzytkownikOrderByWithRelationInput
  }

  export type OcenaWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    graId_uzytkownikId?: OcenaGraIdUzytkownikIdCompoundUniqueInput
    AND?: OcenaWhereInput | OcenaWhereInput[]
    OR?: OcenaWhereInput[]
    NOT?: OcenaWhereInput | OcenaWhereInput[]
    wartosc?: IntFilter<"Ocena"> | number
    graId?: IntFilter<"Ocena"> | number
    uzytkownikId?: IntFilter<"Ocena"> | number
    gra?: XOR<GraScalarRelationFilter, GraWhereInput>
    uzytkownik?: XOR<UzytkownikScalarRelationFilter, UzytkownikWhereInput>
  }, "id" | "graId_uzytkownikId">

  export type OcenaOrderByWithAggregationInput = {
    id?: SortOrder
    wartosc?: SortOrder
    graId?: SortOrder
    uzytkownikId?: SortOrder
    _count?: OcenaCountOrderByAggregateInput
    _avg?: OcenaAvgOrderByAggregateInput
    _max?: OcenaMaxOrderByAggregateInput
    _min?: OcenaMinOrderByAggregateInput
    _sum?: OcenaSumOrderByAggregateInput
  }

  export type OcenaScalarWhereWithAggregatesInput = {
    AND?: OcenaScalarWhereWithAggregatesInput | OcenaScalarWhereWithAggregatesInput[]
    OR?: OcenaScalarWhereWithAggregatesInput[]
    NOT?: OcenaScalarWhereWithAggregatesInput | OcenaScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Ocena"> | number
    wartosc?: IntWithAggregatesFilter<"Ocena"> | number
    graId?: IntWithAggregatesFilter<"Ocena"> | number
    uzytkownikId?: IntWithAggregatesFilter<"Ocena"> | number
  }

  export type UzytkownikCreateInput = {
    email: string
    haslo: string
    rola?: string
    oceny?: OcenaCreateNestedManyWithoutUzytkownikInput
  }

  export type UzytkownikUncheckedCreateInput = {
    id?: number
    email: string
    haslo: string
    rola?: string
    oceny?: OcenaUncheckedCreateNestedManyWithoutUzytkownikInput
  }

  export type UzytkownikUpdateInput = {
    email?: StringFieldUpdateOperationsInput | string
    haslo?: StringFieldUpdateOperationsInput | string
    rola?: StringFieldUpdateOperationsInput | string
    oceny?: OcenaUpdateManyWithoutUzytkownikNestedInput
  }

  export type UzytkownikUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    email?: StringFieldUpdateOperationsInput | string
    haslo?: StringFieldUpdateOperationsInput | string
    rola?: StringFieldUpdateOperationsInput | string
    oceny?: OcenaUncheckedUpdateManyWithoutUzytkownikNestedInput
  }

  export type UzytkownikCreateManyInput = {
    id?: number
    email: string
    haslo: string
    rola?: string
  }

  export type UzytkownikUpdateManyMutationInput = {
    email?: StringFieldUpdateOperationsInput | string
    haslo?: StringFieldUpdateOperationsInput | string
    rola?: StringFieldUpdateOperationsInput | string
  }

  export type UzytkownikUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    email?: StringFieldUpdateOperationsInput | string
    haslo?: StringFieldUpdateOperationsInput | string
    rola?: StringFieldUpdateOperationsInput | string
  }

  export type GraCreateInput = {
    tytul: string
    kategoria: string
    opis: string
    oceny?: OcenaCreateNestedManyWithoutGraInput
  }

  export type GraUncheckedCreateInput = {
    id?: number
    tytul: string
    kategoria: string
    opis: string
    oceny?: OcenaUncheckedCreateNestedManyWithoutGraInput
  }

  export type GraUpdateInput = {
    tytul?: StringFieldUpdateOperationsInput | string
    kategoria?: StringFieldUpdateOperationsInput | string
    opis?: StringFieldUpdateOperationsInput | string
    oceny?: OcenaUpdateManyWithoutGraNestedInput
  }

  export type GraUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    tytul?: StringFieldUpdateOperationsInput | string
    kategoria?: StringFieldUpdateOperationsInput | string
    opis?: StringFieldUpdateOperationsInput | string
    oceny?: OcenaUncheckedUpdateManyWithoutGraNestedInput
  }

  export type GraCreateManyInput = {
    id?: number
    tytul: string
    kategoria: string
    opis: string
  }

  export type GraUpdateManyMutationInput = {
    tytul?: StringFieldUpdateOperationsInput | string
    kategoria?: StringFieldUpdateOperationsInput | string
    opis?: StringFieldUpdateOperationsInput | string
  }

  export type GraUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    tytul?: StringFieldUpdateOperationsInput | string
    kategoria?: StringFieldUpdateOperationsInput | string
    opis?: StringFieldUpdateOperationsInput | string
  }

  export type OcenaCreateInput = {
    wartosc: number
    gra: GraCreateNestedOneWithoutOcenyInput
    uzytkownik: UzytkownikCreateNestedOneWithoutOcenyInput
  }

  export type OcenaUncheckedCreateInput = {
    id?: number
    wartosc: number
    graId: number
    uzytkownikId: number
  }

  export type OcenaUpdateInput = {
    wartosc?: IntFieldUpdateOperationsInput | number
    gra?: GraUpdateOneRequiredWithoutOcenyNestedInput
    uzytkownik?: UzytkownikUpdateOneRequiredWithoutOcenyNestedInput
  }

  export type OcenaUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    wartosc?: IntFieldUpdateOperationsInput | number
    graId?: IntFieldUpdateOperationsInput | number
    uzytkownikId?: IntFieldUpdateOperationsInput | number
  }

  export type OcenaCreateManyInput = {
    id?: number
    wartosc: number
    graId: number
    uzytkownikId: number
  }

  export type OcenaUpdateManyMutationInput = {
    wartosc?: IntFieldUpdateOperationsInput | number
  }

  export type OcenaUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    wartosc?: IntFieldUpdateOperationsInput | number
    graId?: IntFieldUpdateOperationsInput | number
    uzytkownikId?: IntFieldUpdateOperationsInput | number
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type OcenaListRelationFilter = {
    every?: OcenaWhereInput
    some?: OcenaWhereInput
    none?: OcenaWhereInput
  }

  export type OcenaOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UzytkownikCountOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    haslo?: SortOrder
    rola?: SortOrder
  }

  export type UzytkownikAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type UzytkownikMaxOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    haslo?: SortOrder
    rola?: SortOrder
  }

  export type UzytkownikMinOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    haslo?: SortOrder
    rola?: SortOrder
  }

  export type UzytkownikSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type GraCountOrderByAggregateInput = {
    id?: SortOrder
    tytul?: SortOrder
    kategoria?: SortOrder
    opis?: SortOrder
  }

  export type GraAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type GraMaxOrderByAggregateInput = {
    id?: SortOrder
    tytul?: SortOrder
    kategoria?: SortOrder
    opis?: SortOrder
  }

  export type GraMinOrderByAggregateInput = {
    id?: SortOrder
    tytul?: SortOrder
    kategoria?: SortOrder
    opis?: SortOrder
  }

  export type GraSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type GraScalarRelationFilter = {
    is?: GraWhereInput
    isNot?: GraWhereInput
  }

  export type UzytkownikScalarRelationFilter = {
    is?: UzytkownikWhereInput
    isNot?: UzytkownikWhereInput
  }

  export type OcenaGraIdUzytkownikIdCompoundUniqueInput = {
    graId: number
    uzytkownikId: number
  }

  export type OcenaCountOrderByAggregateInput = {
    id?: SortOrder
    wartosc?: SortOrder
    graId?: SortOrder
    uzytkownikId?: SortOrder
  }

  export type OcenaAvgOrderByAggregateInput = {
    id?: SortOrder
    wartosc?: SortOrder
    graId?: SortOrder
    uzytkownikId?: SortOrder
  }

  export type OcenaMaxOrderByAggregateInput = {
    id?: SortOrder
    wartosc?: SortOrder
    graId?: SortOrder
    uzytkownikId?: SortOrder
  }

  export type OcenaMinOrderByAggregateInput = {
    id?: SortOrder
    wartosc?: SortOrder
    graId?: SortOrder
    uzytkownikId?: SortOrder
  }

  export type OcenaSumOrderByAggregateInput = {
    id?: SortOrder
    wartosc?: SortOrder
    graId?: SortOrder
    uzytkownikId?: SortOrder
  }

  export type OcenaCreateNestedManyWithoutUzytkownikInput = {
    create?: XOR<OcenaCreateWithoutUzytkownikInput, OcenaUncheckedCreateWithoutUzytkownikInput> | OcenaCreateWithoutUzytkownikInput[] | OcenaUncheckedCreateWithoutUzytkownikInput[]
    connectOrCreate?: OcenaCreateOrConnectWithoutUzytkownikInput | OcenaCreateOrConnectWithoutUzytkownikInput[]
    createMany?: OcenaCreateManyUzytkownikInputEnvelope
    connect?: OcenaWhereUniqueInput | OcenaWhereUniqueInput[]
  }

  export type OcenaUncheckedCreateNestedManyWithoutUzytkownikInput = {
    create?: XOR<OcenaCreateWithoutUzytkownikInput, OcenaUncheckedCreateWithoutUzytkownikInput> | OcenaCreateWithoutUzytkownikInput[] | OcenaUncheckedCreateWithoutUzytkownikInput[]
    connectOrCreate?: OcenaCreateOrConnectWithoutUzytkownikInput | OcenaCreateOrConnectWithoutUzytkownikInput[]
    createMany?: OcenaCreateManyUzytkownikInputEnvelope
    connect?: OcenaWhereUniqueInput | OcenaWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type OcenaUpdateManyWithoutUzytkownikNestedInput = {
    create?: XOR<OcenaCreateWithoutUzytkownikInput, OcenaUncheckedCreateWithoutUzytkownikInput> | OcenaCreateWithoutUzytkownikInput[] | OcenaUncheckedCreateWithoutUzytkownikInput[]
    connectOrCreate?: OcenaCreateOrConnectWithoutUzytkownikInput | OcenaCreateOrConnectWithoutUzytkownikInput[]
    upsert?: OcenaUpsertWithWhereUniqueWithoutUzytkownikInput | OcenaUpsertWithWhereUniqueWithoutUzytkownikInput[]
    createMany?: OcenaCreateManyUzytkownikInputEnvelope
    set?: OcenaWhereUniqueInput | OcenaWhereUniqueInput[]
    disconnect?: OcenaWhereUniqueInput | OcenaWhereUniqueInput[]
    delete?: OcenaWhereUniqueInput | OcenaWhereUniqueInput[]
    connect?: OcenaWhereUniqueInput | OcenaWhereUniqueInput[]
    update?: OcenaUpdateWithWhereUniqueWithoutUzytkownikInput | OcenaUpdateWithWhereUniqueWithoutUzytkownikInput[]
    updateMany?: OcenaUpdateManyWithWhereWithoutUzytkownikInput | OcenaUpdateManyWithWhereWithoutUzytkownikInput[]
    deleteMany?: OcenaScalarWhereInput | OcenaScalarWhereInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type OcenaUncheckedUpdateManyWithoutUzytkownikNestedInput = {
    create?: XOR<OcenaCreateWithoutUzytkownikInput, OcenaUncheckedCreateWithoutUzytkownikInput> | OcenaCreateWithoutUzytkownikInput[] | OcenaUncheckedCreateWithoutUzytkownikInput[]
    connectOrCreate?: OcenaCreateOrConnectWithoutUzytkownikInput | OcenaCreateOrConnectWithoutUzytkownikInput[]
    upsert?: OcenaUpsertWithWhereUniqueWithoutUzytkownikInput | OcenaUpsertWithWhereUniqueWithoutUzytkownikInput[]
    createMany?: OcenaCreateManyUzytkownikInputEnvelope
    set?: OcenaWhereUniqueInput | OcenaWhereUniqueInput[]
    disconnect?: OcenaWhereUniqueInput | OcenaWhereUniqueInput[]
    delete?: OcenaWhereUniqueInput | OcenaWhereUniqueInput[]
    connect?: OcenaWhereUniqueInput | OcenaWhereUniqueInput[]
    update?: OcenaUpdateWithWhereUniqueWithoutUzytkownikInput | OcenaUpdateWithWhereUniqueWithoutUzytkownikInput[]
    updateMany?: OcenaUpdateManyWithWhereWithoutUzytkownikInput | OcenaUpdateManyWithWhereWithoutUzytkownikInput[]
    deleteMany?: OcenaScalarWhereInput | OcenaScalarWhereInput[]
  }

  export type OcenaCreateNestedManyWithoutGraInput = {
    create?: XOR<OcenaCreateWithoutGraInput, OcenaUncheckedCreateWithoutGraInput> | OcenaCreateWithoutGraInput[] | OcenaUncheckedCreateWithoutGraInput[]
    connectOrCreate?: OcenaCreateOrConnectWithoutGraInput | OcenaCreateOrConnectWithoutGraInput[]
    createMany?: OcenaCreateManyGraInputEnvelope
    connect?: OcenaWhereUniqueInput | OcenaWhereUniqueInput[]
  }

  export type OcenaUncheckedCreateNestedManyWithoutGraInput = {
    create?: XOR<OcenaCreateWithoutGraInput, OcenaUncheckedCreateWithoutGraInput> | OcenaCreateWithoutGraInput[] | OcenaUncheckedCreateWithoutGraInput[]
    connectOrCreate?: OcenaCreateOrConnectWithoutGraInput | OcenaCreateOrConnectWithoutGraInput[]
    createMany?: OcenaCreateManyGraInputEnvelope
    connect?: OcenaWhereUniqueInput | OcenaWhereUniqueInput[]
  }

  export type OcenaUpdateManyWithoutGraNestedInput = {
    create?: XOR<OcenaCreateWithoutGraInput, OcenaUncheckedCreateWithoutGraInput> | OcenaCreateWithoutGraInput[] | OcenaUncheckedCreateWithoutGraInput[]
    connectOrCreate?: OcenaCreateOrConnectWithoutGraInput | OcenaCreateOrConnectWithoutGraInput[]
    upsert?: OcenaUpsertWithWhereUniqueWithoutGraInput | OcenaUpsertWithWhereUniqueWithoutGraInput[]
    createMany?: OcenaCreateManyGraInputEnvelope
    set?: OcenaWhereUniqueInput | OcenaWhereUniqueInput[]
    disconnect?: OcenaWhereUniqueInput | OcenaWhereUniqueInput[]
    delete?: OcenaWhereUniqueInput | OcenaWhereUniqueInput[]
    connect?: OcenaWhereUniqueInput | OcenaWhereUniqueInput[]
    update?: OcenaUpdateWithWhereUniqueWithoutGraInput | OcenaUpdateWithWhereUniqueWithoutGraInput[]
    updateMany?: OcenaUpdateManyWithWhereWithoutGraInput | OcenaUpdateManyWithWhereWithoutGraInput[]
    deleteMany?: OcenaScalarWhereInput | OcenaScalarWhereInput[]
  }

  export type OcenaUncheckedUpdateManyWithoutGraNestedInput = {
    create?: XOR<OcenaCreateWithoutGraInput, OcenaUncheckedCreateWithoutGraInput> | OcenaCreateWithoutGraInput[] | OcenaUncheckedCreateWithoutGraInput[]
    connectOrCreate?: OcenaCreateOrConnectWithoutGraInput | OcenaCreateOrConnectWithoutGraInput[]
    upsert?: OcenaUpsertWithWhereUniqueWithoutGraInput | OcenaUpsertWithWhereUniqueWithoutGraInput[]
    createMany?: OcenaCreateManyGraInputEnvelope
    set?: OcenaWhereUniqueInput | OcenaWhereUniqueInput[]
    disconnect?: OcenaWhereUniqueInput | OcenaWhereUniqueInput[]
    delete?: OcenaWhereUniqueInput | OcenaWhereUniqueInput[]
    connect?: OcenaWhereUniqueInput | OcenaWhereUniqueInput[]
    update?: OcenaUpdateWithWhereUniqueWithoutGraInput | OcenaUpdateWithWhereUniqueWithoutGraInput[]
    updateMany?: OcenaUpdateManyWithWhereWithoutGraInput | OcenaUpdateManyWithWhereWithoutGraInput[]
    deleteMany?: OcenaScalarWhereInput | OcenaScalarWhereInput[]
  }

  export type GraCreateNestedOneWithoutOcenyInput = {
    create?: XOR<GraCreateWithoutOcenyInput, GraUncheckedCreateWithoutOcenyInput>
    connectOrCreate?: GraCreateOrConnectWithoutOcenyInput
    connect?: GraWhereUniqueInput
  }

  export type UzytkownikCreateNestedOneWithoutOcenyInput = {
    create?: XOR<UzytkownikCreateWithoutOcenyInput, UzytkownikUncheckedCreateWithoutOcenyInput>
    connectOrCreate?: UzytkownikCreateOrConnectWithoutOcenyInput
    connect?: UzytkownikWhereUniqueInput
  }

  export type GraUpdateOneRequiredWithoutOcenyNestedInput = {
    create?: XOR<GraCreateWithoutOcenyInput, GraUncheckedCreateWithoutOcenyInput>
    connectOrCreate?: GraCreateOrConnectWithoutOcenyInput
    upsert?: GraUpsertWithoutOcenyInput
    connect?: GraWhereUniqueInput
    update?: XOR<XOR<GraUpdateToOneWithWhereWithoutOcenyInput, GraUpdateWithoutOcenyInput>, GraUncheckedUpdateWithoutOcenyInput>
  }

  export type UzytkownikUpdateOneRequiredWithoutOcenyNestedInput = {
    create?: XOR<UzytkownikCreateWithoutOcenyInput, UzytkownikUncheckedCreateWithoutOcenyInput>
    connectOrCreate?: UzytkownikCreateOrConnectWithoutOcenyInput
    upsert?: UzytkownikUpsertWithoutOcenyInput
    connect?: UzytkownikWhereUniqueInput
    update?: XOR<XOR<UzytkownikUpdateToOneWithWhereWithoutOcenyInput, UzytkownikUpdateWithoutOcenyInput>, UzytkownikUncheckedUpdateWithoutOcenyInput>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type OcenaCreateWithoutUzytkownikInput = {
    wartosc: number
    gra: GraCreateNestedOneWithoutOcenyInput
  }

  export type OcenaUncheckedCreateWithoutUzytkownikInput = {
    id?: number
    wartosc: number
    graId: number
  }

  export type OcenaCreateOrConnectWithoutUzytkownikInput = {
    where: OcenaWhereUniqueInput
    create: XOR<OcenaCreateWithoutUzytkownikInput, OcenaUncheckedCreateWithoutUzytkownikInput>
  }

  export type OcenaCreateManyUzytkownikInputEnvelope = {
    data: OcenaCreateManyUzytkownikInput | OcenaCreateManyUzytkownikInput[]
    skipDuplicates?: boolean
  }

  export type OcenaUpsertWithWhereUniqueWithoutUzytkownikInput = {
    where: OcenaWhereUniqueInput
    update: XOR<OcenaUpdateWithoutUzytkownikInput, OcenaUncheckedUpdateWithoutUzytkownikInput>
    create: XOR<OcenaCreateWithoutUzytkownikInput, OcenaUncheckedCreateWithoutUzytkownikInput>
  }

  export type OcenaUpdateWithWhereUniqueWithoutUzytkownikInput = {
    where: OcenaWhereUniqueInput
    data: XOR<OcenaUpdateWithoutUzytkownikInput, OcenaUncheckedUpdateWithoutUzytkownikInput>
  }

  export type OcenaUpdateManyWithWhereWithoutUzytkownikInput = {
    where: OcenaScalarWhereInput
    data: XOR<OcenaUpdateManyMutationInput, OcenaUncheckedUpdateManyWithoutUzytkownikInput>
  }

  export type OcenaScalarWhereInput = {
    AND?: OcenaScalarWhereInput | OcenaScalarWhereInput[]
    OR?: OcenaScalarWhereInput[]
    NOT?: OcenaScalarWhereInput | OcenaScalarWhereInput[]
    id?: IntFilter<"Ocena"> | number
    wartosc?: IntFilter<"Ocena"> | number
    graId?: IntFilter<"Ocena"> | number
    uzytkownikId?: IntFilter<"Ocena"> | number
  }

  export type OcenaCreateWithoutGraInput = {
    wartosc: number
    uzytkownik: UzytkownikCreateNestedOneWithoutOcenyInput
  }

  export type OcenaUncheckedCreateWithoutGraInput = {
    id?: number
    wartosc: number
    uzytkownikId: number
  }

  export type OcenaCreateOrConnectWithoutGraInput = {
    where: OcenaWhereUniqueInput
    create: XOR<OcenaCreateWithoutGraInput, OcenaUncheckedCreateWithoutGraInput>
  }

  export type OcenaCreateManyGraInputEnvelope = {
    data: OcenaCreateManyGraInput | OcenaCreateManyGraInput[]
    skipDuplicates?: boolean
  }

  export type OcenaUpsertWithWhereUniqueWithoutGraInput = {
    where: OcenaWhereUniqueInput
    update: XOR<OcenaUpdateWithoutGraInput, OcenaUncheckedUpdateWithoutGraInput>
    create: XOR<OcenaCreateWithoutGraInput, OcenaUncheckedCreateWithoutGraInput>
  }

  export type OcenaUpdateWithWhereUniqueWithoutGraInput = {
    where: OcenaWhereUniqueInput
    data: XOR<OcenaUpdateWithoutGraInput, OcenaUncheckedUpdateWithoutGraInput>
  }

  export type OcenaUpdateManyWithWhereWithoutGraInput = {
    where: OcenaScalarWhereInput
    data: XOR<OcenaUpdateManyMutationInput, OcenaUncheckedUpdateManyWithoutGraInput>
  }

  export type GraCreateWithoutOcenyInput = {
    tytul: string
    kategoria: string
    opis: string
  }

  export type GraUncheckedCreateWithoutOcenyInput = {
    id?: number
    tytul: string
    kategoria: string
    opis: string
  }

  export type GraCreateOrConnectWithoutOcenyInput = {
    where: GraWhereUniqueInput
    create: XOR<GraCreateWithoutOcenyInput, GraUncheckedCreateWithoutOcenyInput>
  }

  export type UzytkownikCreateWithoutOcenyInput = {
    email: string
    haslo: string
    rola?: string
  }

  export type UzytkownikUncheckedCreateWithoutOcenyInput = {
    id?: number
    email: string
    haslo: string
    rola?: string
  }

  export type UzytkownikCreateOrConnectWithoutOcenyInput = {
    where: UzytkownikWhereUniqueInput
    create: XOR<UzytkownikCreateWithoutOcenyInput, UzytkownikUncheckedCreateWithoutOcenyInput>
  }

  export type GraUpsertWithoutOcenyInput = {
    update: XOR<GraUpdateWithoutOcenyInput, GraUncheckedUpdateWithoutOcenyInput>
    create: XOR<GraCreateWithoutOcenyInput, GraUncheckedCreateWithoutOcenyInput>
    where?: GraWhereInput
  }

  export type GraUpdateToOneWithWhereWithoutOcenyInput = {
    where?: GraWhereInput
    data: XOR<GraUpdateWithoutOcenyInput, GraUncheckedUpdateWithoutOcenyInput>
  }

  export type GraUpdateWithoutOcenyInput = {
    tytul?: StringFieldUpdateOperationsInput | string
    kategoria?: StringFieldUpdateOperationsInput | string
    opis?: StringFieldUpdateOperationsInput | string
  }

  export type GraUncheckedUpdateWithoutOcenyInput = {
    id?: IntFieldUpdateOperationsInput | number
    tytul?: StringFieldUpdateOperationsInput | string
    kategoria?: StringFieldUpdateOperationsInput | string
    opis?: StringFieldUpdateOperationsInput | string
  }

  export type UzytkownikUpsertWithoutOcenyInput = {
    update: XOR<UzytkownikUpdateWithoutOcenyInput, UzytkownikUncheckedUpdateWithoutOcenyInput>
    create: XOR<UzytkownikCreateWithoutOcenyInput, UzytkownikUncheckedCreateWithoutOcenyInput>
    where?: UzytkownikWhereInput
  }

  export type UzytkownikUpdateToOneWithWhereWithoutOcenyInput = {
    where?: UzytkownikWhereInput
    data: XOR<UzytkownikUpdateWithoutOcenyInput, UzytkownikUncheckedUpdateWithoutOcenyInput>
  }

  export type UzytkownikUpdateWithoutOcenyInput = {
    email?: StringFieldUpdateOperationsInput | string
    haslo?: StringFieldUpdateOperationsInput | string
    rola?: StringFieldUpdateOperationsInput | string
  }

  export type UzytkownikUncheckedUpdateWithoutOcenyInput = {
    id?: IntFieldUpdateOperationsInput | number
    email?: StringFieldUpdateOperationsInput | string
    haslo?: StringFieldUpdateOperationsInput | string
    rola?: StringFieldUpdateOperationsInput | string
  }

  export type OcenaCreateManyUzytkownikInput = {
    id?: number
    wartosc: number
    graId: number
  }

  export type OcenaUpdateWithoutUzytkownikInput = {
    wartosc?: IntFieldUpdateOperationsInput | number
    gra?: GraUpdateOneRequiredWithoutOcenyNestedInput
  }

  export type OcenaUncheckedUpdateWithoutUzytkownikInput = {
    id?: IntFieldUpdateOperationsInput | number
    wartosc?: IntFieldUpdateOperationsInput | number
    graId?: IntFieldUpdateOperationsInput | number
  }

  export type OcenaUncheckedUpdateManyWithoutUzytkownikInput = {
    id?: IntFieldUpdateOperationsInput | number
    wartosc?: IntFieldUpdateOperationsInput | number
    graId?: IntFieldUpdateOperationsInput | number
  }

  export type OcenaCreateManyGraInput = {
    id?: number
    wartosc: number
    uzytkownikId: number
  }

  export type OcenaUpdateWithoutGraInput = {
    wartosc?: IntFieldUpdateOperationsInput | number
    uzytkownik?: UzytkownikUpdateOneRequiredWithoutOcenyNestedInput
  }

  export type OcenaUncheckedUpdateWithoutGraInput = {
    id?: IntFieldUpdateOperationsInput | number
    wartosc?: IntFieldUpdateOperationsInput | number
    uzytkownikId?: IntFieldUpdateOperationsInput | number
  }

  export type OcenaUncheckedUpdateManyWithoutGraInput = {
    id?: IntFieldUpdateOperationsInput | number
    wartosc?: IntFieldUpdateOperationsInput | number
    uzytkownikId?: IntFieldUpdateOperationsInput | number
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}