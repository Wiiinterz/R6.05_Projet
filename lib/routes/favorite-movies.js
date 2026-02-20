'use strict';

module.exports = {
    method: 'get',
    path: '/movies/favorites',
    options: {
        tags: ['api'],
        auth: {
            access: {
                scope: ['user', 'admin']
            }
        }
    },
    handler: async (request, h) => {

        const { favoriteService } = request.services();

        return favoriteService.listForUser(request.auth.credentials.id);
    }
};
