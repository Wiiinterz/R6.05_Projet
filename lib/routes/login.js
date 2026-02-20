'use strict';

const Joi = require('joi');
const Jwt = require('@hapi/jwt');

module.exports = {
    method: 'post',
    path: '/user/login',
    options: {
        auth: false,
        tags: ['api'],
        validate: {
            payload: Joi.object({
                mail: Joi.string().email().required().example('john@example.com').description('Email of the user'),
                password: Joi.string().required().example('password123').description('Password of the user')
            })
        }
    },
    handler: async (request, h) => {

        const { userService } = request.services();

        const user = await userService.login(request.payload.mail, request.payload.password);

        const token = Jwt.token.generate(
            { id: user.id, mail: user.mail, username: user.username, role: user.role },
            { key: process.env.JWT_SECRET || 'dev-secret', algorithm: 'HS256' }
        );

        return { token, user };
    }
};
