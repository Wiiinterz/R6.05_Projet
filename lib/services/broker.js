'use strict';

const { Service } = require('@hapipal/schmervice');

module.exports = class BrokerService extends Service {

    async sendMoviesExport(adminUser, csvContent) {

        const { mailService } = this.server.services();

        setImmediate(async () => {
            await mailService.sendCsvAttachment(adminUser.mail, csvContent);
        });

        return { queued: true };
    }
};
