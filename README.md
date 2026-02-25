# eslint-plugin-xss

[![NPM version](http://img.shields.io/npm/v/eslint-plugin-xss.svg)](https://www.npmjs.com/package/eslint-plugin-xss)
[![Build Status](https://travis-ci.org/Rantanen/eslint-plugin-xss.svg?branch=master)](https://travis-ci.org/Rantanen/eslint-plugin-xss)
[![Codecov](https://codecov.io/gh/Rantanen/eslint-plugin-xss/branch/master/graph/badge.svg)](https://codecov.io/gh/Rantanen/eslint-plugin-xss)
[![Codacy](https://api.codacy.com/project/badge/grade/13e5c7abeb4545359ca9b02c0e91bb72)](https://www.codacy.com/app/jubjub/eslint-plugin-xss)

Tries to detect XSS issues in codebase before they end up in production.

## Compatibility

- **ESLint 9:** Use `eslint-plugin-xss` version **0.2.x** (requires Node.js >= 18.18.0).
- **Older ESLint (e.g. 2.x–8.x):** Use `eslint-plugin-xss` version **0.1.x**.

## Installation

You'll first need to install [ESLint](http://eslint.org):

```
$ npm install eslint --save-dev
```

Next, install `eslint-plugin-xss`:

```
$ npm install eslint-plugin-xss --save-dev
```

**Note:** If you installed ESLint globally (using the `-g` flag) then you must also install `eslint-plugin-xss` globally.

## Usage

### ESLint 9 (flat config)

If you use ESLint 9 with the default flat config (`eslint.config.js`):

```js
const xss = require('eslint-plugin-xss');

module.exports = [
    {
        plugins: { xss },
        rules: {
            'xss/no-mixed-html': 'error',
            'xss/no-location-href-assign': ['error', { escapeFunc: 'sanitizeLocation' }]
        }
    }
];
```

### ESLint with .eslintrc

Add `xss` to the plugins section of your `.eslintrc` configuration file. You can omit the `eslint-plugin-` prefix:

```json
{
    "plugins": [
        "xss"
    ]
}
```

Then configure the rules you want to use under the rules section.

```json
{
    "rules": {
        "xss/rule-name": 2
    }
}
```

Or:

Enable all rules by adding the following to your `.eslintrc` configuration file

```json
{
    "extends": [
        "plugin:xss/recommended"
    ]
}
```

## Supported Rules

* [xss/no-mixed-html](docs/rules/no-mixed-html.md): Warn about possible XSS issues.
* [xss/no-location-href-assign](docs/rules/no-location-href-assign.md): Warn when trying to modify location.href.

