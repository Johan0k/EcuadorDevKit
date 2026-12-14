# EcuadorDevKit 🇪🇨

Open-source localization utilities for Ecuadorian developers. / Herramientas abiertas de localización para desarrolladores ecuatorianos.

**Status:** early prototype (0.1.0), not published on npm. No official affiliation. Checksum checks are not identity verification or proof of tax registration.

## Quick start / Inicio rápido

Requires Node.js 20+.

```sh
git clone https://github.com/Johan0k/EcuadorDevKit.git
cd EcuadorDevKit
npm test
```

```js
import { isCedula, isNaturalPersonRuc, normalizeMobile, formatUSD } from './src/index.js';
normalizeMobile('099 000 0000'); // '+593990000000'
formatUSD(12.5);
```

| API | Purpose / Propósito |
| --- | --- |
| isCedula | Structural checksum / dígito verificador |
| isNaturalPersonRuc | Natural-person RUC ending in 001 only / RUC de persona natural |
| normalizeMobile | Ecuadorian mobile format / formato móvil |
| formatUSD | USD formatting / formato monetario |

## Limitations / Limitaciones

The checksum implementation is preliminary and needs validation against current official specifications. Legal-entity RUCs, special cases and registry lookups are not supported. Never use this library alone for identity or tax compliance decisions. No real personal data should be submitted to this project.

## Community / Comunidad

The goal is to reduce duplicated localization work for students and independent developers in Ecuador. Contributions, corrections and documented test cases are welcome.

See [roadmap](ROADMAP.md), [contributing](CONTRIBUTING.md) and [security](SECURITY.md).

MIT licensed. Maintainer: Johan0k.
