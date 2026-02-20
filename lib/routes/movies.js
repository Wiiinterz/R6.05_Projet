'use strict';

module.exports = {
    method: 'get',
    path: '/movies',
    options: {
        tags: ['api']
    },
    handler: async (request, h) => {

        const { movieService } = request.services();

        return movieService.list();
    }
};
