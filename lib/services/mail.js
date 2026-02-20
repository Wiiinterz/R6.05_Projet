'use strict';

const Nodemailer = require('nodemailer');
const { Service } = require('@hapipal/schmervice');

module.exports = class MailService extends Service {

    constructor(server, options) {

        super(server, options);
        this._transporter = null;
    }

    async _getTransporter() {

        if (this._transporter) {
            return this._transporter;
        }

        if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
            this._transporter = Nodemailer.createTransport({
                host: process.env.SMTP_HOST,
                port: Number(process.env.SMTP_PORT || 587),
                secure: false,
                auth: {
                    user: process.env.SMTP_USER,
                    pass: process.env.SMTP_PASS
                }
            });

            return this._transporter;
        }

        const testAccount = await Nodemailer.createTestAccount();

        this._transporter = Nodemailer.createTransport({
            host: testAccount.smtp.host,
            port: testAccount.smtp.port,
            secure: testAccount.smtp.secure,
            auth: {
                user: testAccount.user,
                pass: testAccount.pass
            }
        });

        return this._transporter;
    }

    async sendMail({ to, subject, text, html, attachments }) {

        const transporter = await this._getTransporter();

        return transporter.sendMail({
            from: process.env.SMTP_FROM || 'noreply@example.com',
            to,
            subject,
            text,
            html,
            attachments
        });
    }

    async sendWelcomeEmail(user) {

        return this.sendMail({
            to: user.mail,
            subject: 'Bienvenue sur notre application',
            text: `Bonjour ${user.firstName}, bienvenue !`,
            html: `<p>Bonjour <strong>${user.firstName}</strong>, bienvenue !</p>`
        });
    }

    async sendMovieCreatedEmails(users, movie) {

        const recipients = users.map((u) => u.mail).filter(Boolean);

        if (!recipients.length) {
            return null;
        }

        return this.sendMail({
            to: recipients.join(','),
            subject: 'Nouveau film ajouté',
            text: `Un nouveau film a été ajouté : ${movie.title}`,
            html: `<p>Un nouveau film a été ajouté : <strong>${movie.title}</strong></p>`
        });
    }

    async sendMovieUpdatedEmails(users, movie) {

        const recipients = users.map((u) => u.mail).filter(Boolean);

        if (!recipients.length) {
            return null;
        }

        return this.sendMail({
            to: recipients.join(','),
            subject: 'Film mis à jour',
            text: `Le film ${movie.title} a été mis à jour.`,
            html: `<p>Le film <strong>${movie.title}</strong> a été mis à jour.</p>`
        });
    }

    async sendCsvAttachment(to, csvContent) {

        return this.sendMail({
            to,
            subject: 'Export CSV des films',
            text: 'Veuillez trouver en pièce jointe l’export CSV des films.',
            attachments: [
                {
                    filename: 'movies.csv',
                    content: csvContent
                }
            ]
        });
    }
};
