# 🔷 50 TypeScript Coding Practice Questions (TO-DO Tracker)

Track your progress by updating status: `[Open]` ⚪ | `[Doing]` 🟡 | `[Done]` 🟢 (and check the box `[x]`).

---

## Progress Summary
- **Total Questions:** 50
- **Completed:** 0 / 50

---

## 1. Type Fundamentals, Primitives & Enums (Questions 1 – 10)

- [ ] `[Open]` **001.** Define strict primitive types (string, number, boolean, null, undefined, bigint, symbol) and create a type guard checking if a value is defined.
- [ ] `[Open]` **002.** Differentiate `any` vs `unknown` vs `never`: write a function that safely parses and types unknown input data.
- [ ] `[Open]` **003.** Implement a function with exhaustive type checking using the `never` type in the `default` switch branch.
- [ ] `[Open]` **004.** Create Numeric Enums and String Enums, then contrast them with `const` object maps (`as const`).
- [ ] `[Open]` **005.** Define typed Tuples (e.g. `[string, number, boolean?]`) and write a function returning a tuple.
- [ ] `[Open]` **006.** Implement named tuples with rest elements (e.g. `[id: string, ...scores: number[]]`).
- [ ] `[Open]` **007.** Differentiate `type` aliases and `interface`: demonstrate interface declaration merging and extending.
- [ ] `[Open]` **008.** Define `readonly` properties and readonly arrays (`ReadonlyArray<T>` or `readonly number[]`) to prevent mutations.
- [ ] `[Open]` **009.** Create index signatures (`[key: string]: unknown`) and contrast with `Record<string, unknown>`.
- [ ] `[Open]` **010.** Differentiate `void` vs `undefined` return types in callbacks and regular functions.

---

## 2. Functions, Closures & Narrowing (Questions 11 – 20)

- [ ] `[Open]` **011.** Write function signatures with optional parameters, default parameters, and rest parameters with strict typing.
- [ ] `[Open]` **012.** Implement Function Overloading for a function `formatInput(input: string): string` and `formatInput(input: number): string`.
- [ ] `[Open]` **013.** Write a custom User-Defined Type Guard function using `is` syntax (e.g. `function isUser(obj: any): obj is User`).
- [ ] `[Open]` **014.** Use Assertion Signatures (`asserts value is string`) to assert invariants and throw runtime errors.
- [ ] `[Open]` **015.** Work with Discriminated Unions: model a state machine (`LoadingState`, `SuccessState`, `ErrorState`) using `kind` or `status` tag.
- [ ] `[Open]` **016.** Perform type narrowing using `typeof`, `instanceof`, and the `in` operator in separate branches.
- [ ] `[Open]` **017.** Implement a debounce function in TypeScript with correct typing of caller arguments and return types.
- [ ] `[Open]` **018.** Implement a throttle function preserving original parameter types and return type.
- [ ] `[Open]` **019.** Type the `this` parameter explicitly inside a function or method signature.
- [ ] `[Open]` **020.** Implement a memoization function `memoize<T extends (...args: any[]) => any>(fn: T): T`.

---

## 3. Generics & Generic Constraints (Questions 21 – 30)

- [ ] `[Open]` **021.** Build a generic function `identity<T>(arg: T): T` and invoke with explicit and inferred type arguments.
- [ ] `[Open]` **022.** Create a generic Stack data structure class `Stack<T>` with `push(item: T)`, `pop(): T | undefined`, `peek()`, and `size()`.
- [ ] `[Open]` **023.** Create a generic Queue data structure class `Queue<T>` with `enqueue(item: T)`, `dequeue()`, and `isEmpty()`.
- [ ] `[Open]` **024.** Implement generic constraints using `T extends { id: string | number }` in an entity lookup function.
- [ ] `[Open]` **025.** Use `keyof` operator to build a type-safe property getter function: `getProperty<T, K extends keyof T>(obj: T, key: K): T[K]`.
- [ ] `[Open]` **026.** Build a type-safe object setter function: `setProperty<T, K extends keyof T>(obj: T, key: K, val: T[K]): void`.
- [ ] `[Open]` **027.** Implement generic factory function using constructor signature `new (...args: any[]) => T`.
- [ ] `[Open]` **028.** Implement a generic Result/Either pattern: `type Result<T, E = Error> = { ok: true; value: T } | { ok: false; error: E }`.
- [ ] `[Open]` **029.** Create a generic LinkedList with nodes `ListNode<T>` and methods to append, reverse, and traverse.
- [ ] `[Open]` **030.** Create a generic deep clone function preserving object and array types without using `any`.

---

## 4. Built-in & Custom Utility Types (Questions 31 – 40)

- [ ] `[Open]` **031.** Demonstrate practical use cases of `Partial<T>`, `Required<T>`, and `Readonly<T>`.
- [ ] `[Open]` **032.** Demonstrate practical use cases of `Pick<T, K>` and `Omit<T, K>`.
- [ ] `[Open]` **033.** Demonstrate practical use cases of `Record<K, T>` to group data by keys.
- [ ] `[Open]` **034.** Differentiate `Exclude<T, U>` vs `Extract<T, U>` using union types.
- [ ] `[Open]` **035.** Use `NonNullable<T>` to strip `null` and `undefined` from optional union types.
- [ ] `[Open]` **036.** Use `Parameters<T>` and `ReturnType<T>` to infer signatures of existing third-party library functions.
- [ ] `[Open]` **037.** Build a custom `DeepReadonly<T>` mapped utility type that recursively makes nested objects and arrays immutable.
- [ ] `[Open]` **038.** Build a custom `DeepPartial<T>` mapped utility type for partial updates of nested configurations.
- [ ] `[Open]` **039.** Build a custom `Nullable<T>` and `Optional<T, K extends keyof T>` utility type.
- [ ] `[Open]` **040.** Build a utility type `RequireAtLeastOne<T>` requiring at least one key of an interface to be present.

---

## 5. Advanced Type Gymnastics, Conditional Types & Async (Questions 41 – 50)

- [ ] `[Open]` **041.** Create conditional types using `T extends U ? X : Y` and demonstrate distributive conditional typing.
- [ ] `[Open]` **042.** Use the `infer` keyword to extract element type from an array: `type ElementOf<T> = T extends (infer E)[] ? E : never`.
- [ ] `[Open]` **043.** Use `infer` to extract the resolved value of a Promise: `type UnwrapPromise<T> = T extends Promise<infer U> ? U : T`.
- [ ] `[Open]` **044.** Implement template literal types: combine strings (e.g., `type Event = `${'click' | 'hover'}_${'start' | 'end'}``).
- [ ] `[Open]` **045.** Build a type-safe event emitter `TypedEventEmitter<Events>` where events and payload types are strictly mapped.
- [ ] `[Open]` **046.** Type an asynchronous retry utility `retryAsync<T>(fn: () => Promise<T>, retries: number, delayMs: number): Promise<T>`.
- [ ] `[Open]` **047.** Type an async concurrency pool / semaphore running at most `N` promises simultaneously.
- [ ] `[Open]` **048.** Implement an abstract base repository class `AbstractRepository<T, ID>` with CRUD method signatures.
- [ ] `[Open]` **049.** Implement class decorators and method decorators with TypeScript experimental and modern TC39 decorators.
- [ ] `[Open]` **050.** Model a full end-to-end type-safe API client interface with request params, query params, headers, and response models.

---
*Generated for structured TypeScript programming mastery.*
