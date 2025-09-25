import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

export async function sendNotification(to, subject, text) {
    if (!to) return;
    try {
        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to,
            subject,
            text
        });
        console.log(`📧 Email sent to ${to}`);
    } catch (err) {
        console.error("❌ Email error:", err.message);
    }
}
