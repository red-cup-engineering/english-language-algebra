# @lenticule-science/english-language-algebra

<!-- 561-group-standards:badges:start -->
[![Red Cup Engineering](https://img.shields.io/badge/561%20Group-Red%20Cup%20Engineering-c0392b)](https://github.com/red-cup-engineering)
[![License: MIT](https://img.shields.io/badge/license-MIT-c0392b)](LICENSE)
[![Indigenous data: CARE](https://img.shields.io/badge/Indigenous%20data-CARE-4b6f44)](https://github.com/red-cup-engineering/.github/blob/main/GOVERNANCE.md)
[![Tips welcome](https://img.shields.io/badge/tips-welcome-d4a017)](https://github.com/561-group/.github/blob/main/TIPS.md)
<!-- 561-group-standards:badges:end -->

English's language fiber: lexicon, morphology, reference, SVO attachment and
segmentation data, plus a directly invocable tagging die.

The package owns English data and clause realization. `@red-cup-engineering/communicating@0.3.1-dev.1` owns the
language-neutral Mark admission, articulation, charged parse, role and
cohomology machinery. `./tag` composes those public readings with this bundle;
it does not import a private section tooling package. Activity and request IDs preserve
the established SCIS v2 `objectKind`/`value`/empty-`witnessRoot` law.

Exports:

- `.` and `./bundle`: the immutable raw English bundle
- `./tag`: compiled bundle, word tagging, tokenization and full-text readings
- `./realizing`: English clause realization and role-frame conversion
- `solicit-service` and `invoke-service`: ActivityStreams process faces

The English bundle now registers `difficult` as an adjective so the
shared parser can attach `the difficult exam` to `exam` rather than treating
`difficult` as the verb's object. Other unsuffixed and ambiguous adjectives
remain outside the narrow verified lexicon; the analyzer must not claim
unrestricted English parsing. The earlier example that `chase` lacked verb
evidence was stale: the current bundle already declares the exact bare stem
`chase`, and the native parsing suite exercises it.

`./realizing` uses the shared communicating provider for ordinary English
verb conjugation, while English-specific clause syntax supplies finite
auxiliaries and pronoun agreement. It distinguishes `I write` from `she
writes`, `I do not write` from `she does not write`, the finite forms of
`be`, and future `will [not] ...`. All are bounded clauses, not general
semantic equivalence or an automatic right to rewrite an author.

The realizer imports only the provider's public
`speaking/listening/algebra/compile` and
`speaking/listening/algebra/morphology` leaves. Importing this bounded English
operation does not load the provider's root, relating, messaging, or newswire
operations. Communicating's historical generation entry point delegates back
to this owner without a module cycle; the language-neutral root does not import
the English compatibility surface.

Source changes and native regressions on a development branch are not proof
that a downstream installed package has received them. Validate the declared
package closure and source revisions before using parser/realizer results.

The native tagging receiver checks repeated source coordinates, Unicode spans,
grammar evidence and semantic roles through the Computer Language `/tag`
export with this package’s English bundle.

```sh
npm test
npm test
```

The release closure contains no linguistics-root, legacy RMN runtime or RDF
projection dependency.

## Earlier work
- `lib/legacy/2026-08-03-english-language-algebra`: Earlier english language algebra. Origin: 561-group/bare-cedar-fog `services/lenticule-science/services/linguistics-science-services-section/services/english-language-algebra`, restored from commit 63b7ba4 on 2026-08-03.

## From the copy in lenticule-science/linguistics-science-services-section

`@561-group/language-parsing-english` is the English language bundle for `@561-group/language-parsing`.

It provides English closed-class tables, morphology, pronoun/reference features, SVO word order, left-side determiners/adjectives, and English segmentation rules. The bundle is data: the parser stays language-neutral and reads this package through the language-parsing `load()` contract.

Use it as the default reference bundle for English parsing, language-editing linting, and language-generation realization.

The package is authored as `.mts` TypeScript and consumed from emitted
`dist/*.mjs` files with declarations. Use the package root for the compiled
bundle and `@561-group/language-parsing-english/bundle` for the raw bundle data.

The clause realizer accepts `aspect: "perfect"` with present or past tense. It
uses an attested participle and selects `has` or `have` for the
subject's agreement. Negative realization places `not` after the auxiliary.

The clause realizer also accepts `aspect: "progressive"` with present or
past tense. It combines the agreeing form of `be` with an attested present
participle.

Future perfect and future progressive realization preserve the separate
`will` and `have` or `be` tokens. Negation follows `will`. The native reader
identifies the lexical participle and its arguments across either chain.
