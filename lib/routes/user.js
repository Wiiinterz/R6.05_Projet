'use strict';

const Joi = require('joi');

module.exports = {
    method: 'post',
    path: '/user',
    options: {
        auth: false,
        tags: ['api'],
        validate: {
            payload: Joi.object({
                firstName: Joi.string().required().min(3).example('John').description('Firstname of the user'),
                lastName: Joi.string().required().min(3).example('Doe').description('Lastname of the user'),
                username: Joi.string().required().min(3).example('johndoe').description('Username of the user'),
                mail: Joi.string().email().required().example('john@example.com').description('Email of the user'),
                password: Joi.string().required().min(8).example('password123').description('Password of the user')
            })
        }
    },
    handler: async (request, h) => {

        const { userService } = request.services();

        const user = await userService.create(request.payload);

        const { mailService } = request.services();
        await mailService.sendWelcomeEmail(user);

        return user;
    }
};