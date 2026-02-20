'use strict';

const { Service } = require('@hapipal/schmervice');
const Boom = require('@hapi/boom');

module.exports = class FavoriteService extends Service {

    async add(userId, movieId) {

        const { FavoriteMovie, Movie } = this.server.models();

        const movie = await Movie.query().findById(movieId);
        if (!movie) {
            throw Boom.notFound('Movie not found');
        }

        const existing = await FavoriteMovie.query().findOne({ userId, movieId });
        if (existing) {
            throw Boom.conflict('Movie already in favorites');
        }

        return FavoriteMovie.query().insertAndFetch({ userId, movieId });
    }

    async remove(userId, movieId) {

        const { FavoriteMovie } = this.server.models();

        const existing = await FavoriteMovie.query().findOne({ userId, movieId });
        if (!existing) {
            throw Boom.notFound('Movie not in favorites');
        }

        await FavoriteMovie.query().deleteById(existing.id);

        return { removed: true };
    }

    async listForUser(userId) {

        const { FavoriteMovie, Movie } = this.server.models();

        const favorites = await FavoriteMovie.query().where({ userId });
        const ids = favorites.map((fav) => fav.movieId);

        if (!ids.length) {
            return [];
        }

        return Movie.query().whereIn('id', ids);
    }

    async listUsersForMovie(movieId) {

        const { FavoriteMovie, User } = this.server.models();

        const favorites = await FavoriteMovie.query().where({ movieId });
        const ids = favorites.map((fav) => fav.userId);

        if (!ids.length) {
            return [];
        }

        return User.query().whereIn('id', ids);
    }
};
