'use strict';

const { Service } = require('@hapipal/schmervice');
const Boom = require('@hapi/boom');

module.exports = class MovieService extends Service {

    async create(movie) {

        const { Movie, User } = this.server.models();
        const created = await Movie.query().insertAndFetch(movie);

        const users = await User.query();
        const { mailService } = this.server.services();
        await mailService.sendMovieCreatedEmails(users, created);

        return created;
    }

    list() {

        const { Movie } = this.server.models();

        return Movie.query();
    }

    async getById(id) {

        const { Movie } = this.server.models();

        const movie = await Movie.query().findById(id);

        if (!movie) {
            throw Boom.notFound('Movie not found');
        }

        return movie;
    }

    async update(id, updates) {

        const { Movie } = this.server.models();

        const updated = await Movie.query().patchAndFetchById(id, updates);

        if (!updated) {
            throw Boom.notFound('Movie not found');
        }

        const { favoriteService, mailService } = this.server.services();
        const users = await favoriteService.listUsersForMovie(id);
        await mailService.sendMovieUpdatedEmails(users, updated);

        return updated;
    }

    async delete(id) {

        const { Movie } = this.server.models();

        const deleted = await Movie.query().deleteById(id);

        if (!deleted) {
            throw Boom.notFound('Movie not found');
        }

        return { deleted: true };
    }

    async exportCsv() {

        const { Movie } = this.server.models();

        const movies = await Movie.query();

        const header = 'id,title,description,releaseDate,director,createdAt,updatedAt';
        const lines = movies.map((movie) => {
            const values = [
                movie.id,
                this._escape(movie.title),
                this._escape(movie.description),
                movie.releaseDate,
                this._escape(movie.director),
                movie.createdAt,
                movie.updatedAt
            ];

            return values.join(',');
        });

        return [header, ...lines].join('\n');
    }

    _escape(value) {

        if (value === null || value === undefined) {
            return '';
        }

        const stringValue = String(value).replace(/"/g, '""');

        if (stringValue.includes(',') || stringValue.includes('\n')) {
            return `"${stringValue}"`;
        }

        return stringValue;
    }
};
