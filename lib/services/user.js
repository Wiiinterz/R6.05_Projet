'use strict';

const { Service } = require('@hapipal/schmervice');
const Bcrypt = require('bcryptjs');
const Boom = require('@hapi/boom');

module.exports = class UserService extends Service {

    async create(user) {

        const { User } = this.server.models();

        user.password = await Bcrypt.hash(user.password, 10);

        return User.query().insertAndFetch(user);
    }

    list() {

        const { User } = this.server.models();

        return User.query();
    }

    async update(id, updates) {

        const { User } = this.server.models();

        if (updates.password) {
            updates.password = await Bcrypt.hash(updates.password, 10);
        }

        return User.query().patchAndFetchById(id, updates);
    }

    delete(id) {

        const { User } = this.server.models();

        return User.query().deleteById(id);
    }

    async login(mail, password) {

        const { User } = this.server.models();

        const user = await User.query().findOne({ mail });

        if (!user) {
            throw Boom.unauthorized('Invalid credentials');
        }

        const isValid = await Bcrypt.compare(password, user.password);

        if (!isValid) {
            throw Boom.unauthorized('Invalid credentials');
        }

        return { login: 'successful' };
    }
};
