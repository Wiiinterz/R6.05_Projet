'use strict';

const Joi = require('joi');

module.exports = {
    method: 'get',
    path: '/movies/{id}',
    options: {
        auth: false,
        tags: ['api'],
        validate: {
            params: Joi.object({
                id: Joi.number().integer().required()
            })
        }
    },
    handler: async (request, h) => {

        const { movieService } = request.services();

        return movieService.getById(request.params.id);
    }
};
