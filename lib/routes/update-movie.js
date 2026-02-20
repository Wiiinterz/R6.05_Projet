'use strict';

const Joi = require('joi');

module.exports = {
    method: 'patch',
    path: '/movies/{id}',
    options: {
        tags: ['api'],
        auth: {
            access: {
                scope: ['admin']
            }
        },
        validate: {
            params: Joi.object({
                id: Joi.number().integer().required()
            }),
            payload: Joi.object({
                title: Joi.string().min(2).example('Inception'),
                description: Joi.string().min(5).example('A mind-bending thriller'),
                releaseDate: Joi.date().example('2010-07-16'),
                director: Joi.string().min(2).example('Christopher Nolan')
            })
        }
    },
    handler: async (request, h) => {

        const { movieService } = request.services();

        return movieService.update(request.params.id, request.payload);
    }
};
