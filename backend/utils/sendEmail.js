import nodemailer from "nodemailer";

export const sendOTP = async ({ to, subject, html }) => {
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASSWORD,
        },
    });

    await transporter.sendMail({
        from: `"CityPulse" <${process.env.EMAIL_USER}>`,
        to,
        subject,
        html,
    });
};

export const sendAdminEmail = async ({ to, subject, html }) => {
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASSWORD,
        },
    });

    await transporter.sendMail({
        from: `"CityPulse" <${process.env.EMAIL_USER}>`,
        to,
        subject,
        html,
    });
};

export const sendOfficerEmail = async ({ to, subject, html }) => {
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASSWORD,
        },
    });

    await transporter.sendMail({
        from: `"CityPulse" <${process.env.EMAIL_USER}>`,
        to,
        subject,
        html,
    });
};