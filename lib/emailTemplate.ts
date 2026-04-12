import { IContact } from "@/types";

export const getContactEmailTemplate = (data: IContact) => {
    const { name, phone, email, course, message } = data;
    const brandColor = "#ea580c";
    const bgColor = "#fffaf5";

    return `
    <div style="background-color: ${bgColor}; padding: 40px 20px; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #334155;">
      <table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">

        <tr>
          <td style="background-color: ${brandColor}; padding: 30px; text-align: center;">
            <h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: 800; letter-spacing: -0.5px;">New Admission Inquiry</h1>
            <p style="color: #ffedd5; margin: 5px 0 0 0; font-size: 14px;">Dream Gurukul Website Enquiry</p>
          </td>
        </tr>

        <tr>
          <td style="padding: 40px 30px;">
            <p style="font-size: 16px; line-height: 24px; margin-bottom: 25px;">
              Hello Admin, you have received a new inquiry from the website contact form.
            </p>

            <table width="100%" style="border-collapse: collapse;">
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #f1f5f9; width: 120px; font-size: 12px; text-transform: uppercase; color: #94a3b8; font-weight: bold;">Student Name</td>
                <td style="padding: 12px 0; border-bottom: 1px solid #f1f5f9; font-size: 15px; color: #1e293b; font-weight: 600;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #f1f5f9; font-size: 12px; text-transform: uppercase; color: #94a3b8; font-weight: bold;">Email Address</td>
                <td style="padding: 12px 0; border-bottom: 1px solid #f1f5f9; font-size: 15px; color: #ea580c; font-weight: 600;">
                  <a href="mailto:${email}" style="color: ${brandColor}; text-decoration: none;">${email}</a>
                </td>
              </tr>
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #f1f5f9; font-size: 12px; text-transform: uppercase; color: #94a3b8; font-weight: bold;">Phone Number</td>
                <td style="padding: 12px 0; border-bottom: 1px solid #f1f5f9; font-size: 15px; color: #1e293b;">${phone || "Not Provided"}</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #f1f5f9; font-size: 12px; text-transform: uppercase; color: #94a3b8; font-weight: bold;">Interested In</td>
                <td style="padding: 12px 0; border-bottom: 1px solid #f1f5f9; font-size: 15px; font-weight: 700; color: #1e293b;">
                  <span style="background-color: #fff7ed; color: #ea580c; padding: 4px 10px; border-radius: 6px; border: 1px solid #ffedd5;">${course} Course</span>
                </td>
              </tr>
            </table>

            <div style="margin-top: 30px; background-color: #f8fafc; border-radius: 12px; padding: 20px; border: 1px solid #f1f5f9;">
              <p style="margin: 0 0 10px 0; font-size: 12px; font-weight: 800; color: #94a3b8; text-transform: uppercase;">Student Message</p>
              <p style="margin: 0; font-size: 14px; line-height: 22px; color: #475569; font-style: italic;">"${message}"</p>
            </div>

            <div style="margin-top: 30px; text-align: center;">
              <a href="https://wa.me/${phone}" style="display: inline-block; background-color: #25D366; color: #ffffff; padding: 12px 25px; border-radius: 10px; text-decoration: none; font-weight: bold; font-size: 14px;">Reply on WhatsApp</a>
            </div>
          </td>
        </tr>

        <tr>
          <td style="padding: 20px; text-align: center; background-color: #f8fafc; border-top: 1px solid #f1f5f9;">
            <p style="margin: 0; font-size: 11px; color: #94a3b8; text-transform: uppercase; letter-spacing: 1px;">
              Sent from Dream Gurukul Official Website
            </p>
          </td>
        </tr>
      </table>
    </div>
  `;
};
