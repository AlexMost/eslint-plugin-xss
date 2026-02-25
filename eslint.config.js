'use strict';

const js = require( '@eslint/js' );
const globals = require( 'globals' );
const xss = require( '.' );

module.exports = [
    js.configs.recommended,
    {
        plugins: { xss },
        languageOptions: {
            ecmaVersion: 6,
            sourceType: 'script',
            globals: {
                ...globals.node
            }
        },
        rules: {
            'no-console': 0,
            'no-unused-vars': [ 'error', { vars: 'all', args: 'none' } ],
            'comma-dangle': 0,
            strict: [ 'error', 'global' ],
            eqeqeq: 2
        }
    }
];
