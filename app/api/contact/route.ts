import { getContactEmailTemplate } from "@/lib/emailTemplate";
import { contactSchema } from "@/lib/validations";
import { withValidation } from "@/lib/withValidation";
import { IContact } from "@/types";
import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

const sendMail = async (req: NextRequest, contactDetails: IContact) => {
    try {
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.GMAIL_USER,
                pass: process.env.GMAIL_APP_PASSWORD,
            },
        });

        const mailOptions = {
            from: `"Dream Gurukul Coaching Website" <${process.env.GMAIL_USER}>`,
            to: process.env.ADMIN_EMAIL,
            subject: `New Inquiry: ${contactDetails.name} - ${contactDetails.course}`,
            html: getContactEmailTemplate(contactDetails),
        };

        await transporter.sendMail(mailOptions);

        return NextResponse.json(
            { success: true, message: "Email sent successfully." },
            { status: 200 },
        );
    } catch {
        return NextResponse.json(
            { success: false, message: "Something went wrong." },
            { status: 500 },
        );
    }
};

export const POST = withValidation(sendMail, contactSchema);
