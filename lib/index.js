'use strict';

const HauteCouture = require('@hapipal/haute-couture');
const Jwt = require('@hapi/jwt');
const Package = require('../package.json');

exports.plugin = {
    name: Package.name,
    pkg: Package,
    register: async (server, options) => {

        await HauteCouture.compose(server, options);

        // Strategy JWT
        server.auth.strategy('jwt', 'jwt', {
            keys: process.env.JWT_SECRET || 'dev-secret',
            verify: {
                aud: false,
                iss: false,
                sub: false,
                nbf: true,
                exp: true,
                maxAgeSec: 24 * 60 * 60,
                timeSkewSec: 15
            },
            validate: (artifacts, request, h) => {

                return { isValid: true, credentials: artifacts.decoded.payload };
            }
        });

        server.auth.default('jwt');
    }
};
