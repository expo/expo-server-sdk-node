# Changelog

## [8.1.0](https://github.com/expo/expo-server-sdk-node/compare/v8.0.0...v8.1.0) (2026-12-21)


### Features

* compress request bodies with zstd when supported ([11525b9](https://github.com/expo/expo-server-sdk-node/commit/11525b96d7ef25ffdc65d8ac3220823e49624ad9))

## [8.0.0](https://github.com/expo/expo-server-sdk-node/compare/v7.2.0...v8.0.0) (2026-10-22)


### ⚠ BREAKING CHANGES

* use the global fetch instead of undici's ([#289](https://github.com/expo/expo-server-sdk-node/issues/289))

### Features

* use the global fetch instead of undici's ([#289](https://github.com/expo/expo-server-sdk-node/issues/289)) ([e1bca00](https://github.com/expo/expo-server-sdk-node/commit/e1bca006d5ed86b80dede0e828bffd026c89f1f4))

## [7.2.0](https://github.com/expo/expo-server-sdk-node/compare/v7.1.0...v7.2.0) (2026-08-21)


### Features

* add new apns supported fields ([#284](https://github.com/expo/expo-server-sdk-node/issues/284)) ([a31cb42](https://github.com/expo/expo-server-sdk-node/commit/a31cb42295d67f93dc4111e976347deb1fe25083))

## [7.1.0](https://github.com/expo/expo-server-sdk-node/compare/v7.0.0...v7.1.0) (2026-08-07)


### Features

* add threadId parameter, deprecate _contentAvailable in favor of contentAvailable ([#281](https://github.com/expo/expo-server-sdk-node/issues/281)) ([82156a6](https://github.com/expo/expo-server-sdk-node/commit/82156a656344ccb19b434317c2ee52bac146cdc5))

## [7.0.0](https://github.com/expo/expo-server-sdk-node/compare/v6.1.0...v7.0.0) (2026-07-30)


### ⚠ BREAKING CHANGES

* Node v20.x, v21.x and v22.x below v22.12.0 are no longer supported.

### Bug Fixes

* read the SDK version with a JSON import instead of require ([#277](https://github.com/expo/expo-server-sdk-node/issues/277)) ([70f01a0](https://github.com/expo/expo-server-sdk-node/commit/70f01a05ac9dd15a712b710f4079f9f955c9eea9))

## [6.1.0](https://github.com/expo/expo-server-sdk-node/compare/v6.0.0...v6.1.0) (2026-03-10)


### Features

* new push notification collapsing options ([#266](https://github.com/expo/expo-server-sdk-node/issues/266)) ([d22c73d](https://github.com/expo/expo-server-sdk-node/commit/d22c73dd58b1e532b64d6c10d9dac14399854777))

## [6.0.0](https://github.com/expo/expo-server-sdk-node/compare/v5.0.0...v6.0.0) (2026-02-19)


### ⚠ BREAKING CHANGES

* Build as ECMAScript module

### Miscellaneous Chores

* Build as ECMAScript module ([04dcceb](https://github.com/expo/expo-server-sdk-node/commit/04dcceb50c7c16534da13ebbdd90fff79c7fecf0))

## [5.0.0](https://github.com/expo/expo-server-sdk-node/compare/v4.0.0...v5.0.0) (2026-02-04)


### ⚠ BREAKING CHANGES

* remove useFcmV1 option ([#261](https://github.com/expo/expo-server-sdk-node/issues/261))
* replace node-fetch with undici ([#116](https://github.com/expo/expo-server-sdk-node/issues/116))

### Features

* remove useFcmV1 option ([#261](https://github.com/expo/expo-server-sdk-node/issues/261)) ([55761dd](https://github.com/expo/expo-server-sdk-node/commit/55761dd8b33b633c8f7182861ac0af4bc797a536))
* replace node-fetch with undici ([#116](https://github.com/expo/expo-server-sdk-node/issues/116)) ([413290b](https://github.com/expo/expo-server-sdk-node/commit/413290bdad010c48af44829afca8aa23b73e7dc7))

## [4.0.0](https://github.com/expo/expo-server-sdk-node/compare/v3.15.0...v4.0.0) (2025-08-18)


### ⚠ BREAKING CHANGES

* Drop support for Node v18.x ([#197](https://github.com/expo/expo-server-sdk-node/issues/197))

### Bug Fixes

* `yarn build` ([c953efb](https://github.com/expo/expo-server-sdk-node/commit/c953efbd19d2f7a5d0c3ed3c22087231042b6c66))


### Miscellaneous Chores

* Drop support for Node v18.x ([#197](https://github.com/expo/expo-server-sdk-node/issues/197)) ([dacf8fd](https://github.com/expo/expo-server-sdk-node/commit/dacf8fd973d6d6845982be6ce17580d6f3b4f1f5))

## [3.15.0](https://github.com/expo/expo-server-sdk-node/compare/v3.14.0...v3.15.0) (2025-04-23)


### Features

* add typings for icon and image support ([#147](https://github.com/expo/expo-server-sdk-node/issues/147)) ([dfa7156](https://github.com/expo/expo-server-sdk-node/commit/dfa7156c7239d43d040698fe15e1a90f98fda187))
