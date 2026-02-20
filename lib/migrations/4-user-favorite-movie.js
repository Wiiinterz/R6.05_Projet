'use strict';

module.exports = {

    async up(knex) {

        await knex.schema.createTable('user_favorite_movie', (table) => {

            table.increments('id').primary();
            table.integer('userId').notNull();
            table.integer('movieId').notNull();

            table.unique(['userId', 'movieId']);

            table.dateTime('createdAt').notNull().defaultTo(knex.fn.now());
            table.dateTime('updatedAt').notNull().defaultTo(knex.fn.now());
        });
    },

    async down(knex) {

        await knex.schema.dropTableIfExists('user_favorite_movie');
    }
};
