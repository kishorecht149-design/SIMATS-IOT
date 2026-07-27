const transporter = require('../config/mailer');

exports.sendConfirmationEmail = async (registration, event) => {
    const html = `<h1>Registration Confirmed</h1><p>Event: ${event.title}</p><p>Registration ID: ${registration.registrationId}</p>`;
    return transporter.sendMail({
        to: registration.email,
        subject: `Confirmation for ${event.title}`,
        html
    });
};

exports.sendPasswordReset = async (user, resetUrl) => {
    return transporter.sendMail({
        to: user.email,
        subject: 'Password Reset',
        html: `<p>Reset link: <a href="${resetUrl}">${resetUrl}</a></p>`
    });
};

exports.sendCertificateEmail = async (certificate, recipient) => {
    return transporter.sendMail({
        to: recipient.email,
        subject: 'Your Certificate is Ready',
        html: `<p>Your certificate for ${certificate.type} is ready. Code: ${certificate.code}</p>`
    });
};

exports.sendAdminNotification = async (admin, subject, message) => {
    return transporter.sendMail({ to: admin.email, subject, html: message });
};

exports.sendBulkEmail = async (registrations, subject, templateFn) => {
    for (const reg of registrations) {
        await transporter.sendMail({ to: reg.email, subject, html: templateFn(reg) });
    }
};
