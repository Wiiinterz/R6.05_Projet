'use strict';

const Joi = require('joi');

module.exports = {
    method: 'delete',
    path: '/movies/{id}/favorite',
    options: {
        tags: ['api'],
        auth: {
            access: {
                scope: ['user', 'admin']
            }
        },
        validate: {
            params: Joi.object({
                id: Joi.number().integer().required()
            })
        }
    },
    handler: async (request, h) => {

        const { favoriteService } = request.services();

        return favoriteService.remove(request.auth.credentials.id, request.params.id);
    }
};
