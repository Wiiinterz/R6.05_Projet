'use strict';

const Joi = require('joi');

module.exports = {
    method: 'post',
    path: '/movies',
    options: {
        tags: ['api'],
        auth: {
            strategy: 'jwt',
            access: {
                scope: ['admin']
            }
        },
        validate: {
            payload: Joi.object({
                title: Joi.string().required().min(2).example('Inception'),
                description: Joi.string().required().min(5).example('A mind-bending thriller'),
                releaseDate: Joi.date().required().example('2010-07-16'),
                director: Joi.string().required().min(2).example('Christopher Nolan')
            })
        }
    },
    handler: async (request, h) => {

        const { movieService } = request.services();

        return movieService.create(request.payload);
    }
};
