'use strict';

module.exports = {
    method: 'post',
    path: '/movies/export',
    options: {
        tags: ['api'],
        auth: {
            access: {
                scope: ['admin']
            }
        }
    },
    handler: async (request, h) => {

        const { movieService, brokerService } = request.services();

        const csvContent = await movieService.exportCsv();

        await brokerService.sendMoviesExport(request.auth.credentials, csvContent);

        return { status: 'queued' };
    }
};
