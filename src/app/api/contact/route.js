import nodemailer from "nodemailer";

export async function POST(request) {
  try {
    const { name, email, phone, city, company, service, message } = await request.json();

    // Validate required fields
    if (!name || !email || !message) {
      return Response.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS;

    // Debug logging
    console.log("--- EMAIL DEBUG ---");
    console.log("EMAIL_USER:", emailUser);
    console.log("EMAIL_PASS length:", emailPass ? emailPass.length : "NOT SET");
    console.log("EMAIL_PASS value:", emailPass ? `"${emailPass}"` : "EMPTY");
    console.log("-------------------");

    if (!emailUser || !emailPass) {
      console.error("Missing email credentials in .env file");
      return Response.json(
        { error: "Server email configuration is missing." },
        { status: 500 }
      );
    }

    // Use explicit SMTP settings instead of service shorthand
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    });

    // Verify the connection first
    try {
      await transporter.verify();
      console.log("SMTP connection verified successfully!");
    } catch (verifyError) {
      console.error("SMTP verification failed:", verifyError.message);
      return Response.json(
        { error: `Email authentication failed. Please check credentials. Details: ${verifyError.message}` },
        { status: 500 }
      );
    }

    const serviceLabels = {
      "digital-marketing": "Digital Marketing",
      "ai-solutions": "AI Solutions",
      "web-development": "Web Development",
      "seo": "SEO & Analytics",
      "other": "Other",
    };

    const mailOptions = {
      from: `"Gopinath.tech Website" <${emailUser}>`,
      to: "gopinathtech.business@gmail.com",
      replyTo: email,
      subject: `New Inquiry from ${name} - Gopinath.tech Website`,
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0a0a0f; color: #ffffff; border-radius: 16px; overflow: hidden;">
          <div style="background: linear-gradient(135deg, #3b82f6, #06b6d4); padding: 32px; text-align: center;">
            <h1 style="margin: 0; font-size: 24px; font-weight: 700;">New Contact Inquiry</h1>
            <p style="margin: 8px 0 0; opacity: 0.9; font-size: 14px;">Gopinath.tech Website Form</p>
          </div>
          
          <div style="padding: 32px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.1); color: #a0a0b8; font-size: 14px; width: 140px;">Name</td>
                <td style="padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.1); font-weight: 600;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.1); color: #a0a0b8; font-size: 14px;">Email</td>
                <td style="padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.1); font-weight: 600;">
                  <a href="mailto:${email}" style="color: #3b82f6; text-decoration: none;">${email}</a>
                </td>
              </tr>
              ${phone ? `
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.1); color: #a0a0b8; font-size: 14px;">Phone</td>
                <td style="padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.1); font-weight: 600;">
                  <a href="tel:${phone}" style="color: #3b82f6; text-decoration: none;">${phone}</a>
                </td>
              </tr>
              ` : ""}
              ${city ? `
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.1); color: #a0a0b8; font-size: 14px;">City</td>
                <td style="padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.1); font-weight: 600;">${city}</td>
              </tr>
              ` : ""}
              ${company ? `
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.1); color: #a0a0b8; font-size: 14px;">Company</td>
                <td style="padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.1); font-weight: 600;">${company}</td>
              </tr>
              ` : ""}
              ${service ? `
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.1); color: #a0a0b8; font-size: 14px;">Service</td>
                <td style="padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.1); font-weight: 600;">${serviceLabels[service] || service}</td>
              </tr>
              ` : ""}
            </table>
            
            <div style="margin-top: 24px; padding: 20px; background: rgba(255,255,255,0.05); border-radius: 12px; border: 1px solid rgba(255,255,255,0.1);">
              <p style="margin: 0 0 8px; color: #a0a0b8; font-size: 14px;">Message</p>
              <p style="margin: 0; line-height: 1.7; white-space: pre-wrap;">${message}</p>
            </div>
          </div>
          
          <div style="padding: 20px 32px; background: rgba(255,255,255,0.03); text-align: center; border-top: 1px solid rgba(255,255,255,0.08);">
            <p style="margin: 0; font-size: 12px; color: #6b6b80;">
              This email was sent from the Gopinath.tech website contact form.
            </p>
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    return Response.json(
      { message: "Email sent successfully!" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Email error:", error);
    return Response.json(
      { error: "Failed to send email. Please try again later." },
      { status: 500 }
    );
  }
}
