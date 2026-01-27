'use strict';

module.exports = {

    async up(knex) {

        await knex.schema.alterTable('user', (table) => {

            // SQLite ne permet pas d'ajouter une colonne NOT NULL sans valeur par défaut.
            // On ajoute donc en nullable; la validation applicative impose required.
            table.string('username').unique();
            table.string('mail').unique();
            table.string('password');
        });
    },

    async down(knex) {

        await knex.schema.alterTable('user', (table) => {

            table.dropColumn('username');
            table.dropColumn('mail');
            table.dropColumn('password');
        });
    }
};