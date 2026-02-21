'use strict';

module.exports = {
    method: 'get',
    path: '/mails',
    options: {
        tags: ['api'],
        auth: {
            access: {
                scope: ['admin']
            }
        }
    },
    handler: async (request, h) => {
        const { mailService } = request.services();
        if (typeof mailService.list === 'function') {
            return await mailService.list();
        }
        if (typeof mailService.getAll === 'function') {
            return await mailService.getAll();
        }
        return [];
    }
};
