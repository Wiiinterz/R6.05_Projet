'use strict';

const { Service } = require('@hapipal/schmervice');
const Bcrypt = require('bcryptjs');
const Boom = require('@hapi/boom');

module.exports = class UserService extends Service {

    async create(user) {

        const { User } = this.server.models();

        user.password = await Bcrypt.hash(user.password, 10);
        user.role = user.role || 'user';

        const created = await User.query().insertAndFetch(user);

        return this._sanitize(created);
    }

    list() {

        const { User } = this.server.models();

        return User.query().then((users) => users.map((u) => this._sanitize(u)));
    }

    async update(id, updates) {

        const { User } = this.server.models();

        if (updates.password) {
            updates.password = await Bcrypt.hash(updates.password, 10);
        }

        const updated = await User.query().patchAndFetchById(id, updates);

        return this._sanitize(updated);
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

        return this._sanitize(user);
    }

    _sanitize(user) {

        if (!user) {
            return user;
        }

        const sanitized = { ...user };
        delete sanitized.password;

        return sanitized;
    }
};
