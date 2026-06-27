import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
  // Only allow POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { from_name, reply_to, phone, service, message } = req.body;

  // Basic validation
  if (!from_name || !reply_to || !phone || !service || !message) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  try {
    await resend.emails.send({
      from: 'Jinkee Contact Form <onboarding@resend.dev>', // change to your verified domain later
      to: ['villagebidserve@gmail.com'],
      reply_to: reply_to,
      subject: `New Inquiry from ${from_name} — ${service}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#f9fafb;padding:32px;border-radius:12px;">
          <div style="background:linear-gradient(135deg,#00f5ff,#7c3aed);padding:24px;border-radius:8px;text-align:center;margin-bottom:28px;">
            <h1 style="color:#fff;margin:0;font-size:22px;">New Client Inquiry</h1>
            <p style="color:rgba(255,255,255,0.85);margin:6px 0 0;font-size:13px;">Jinkee Innovation — Contact Form</p>
          </div>

          <table style="width:100%;border-collapse:collapse;">
            <tr>
              <td style="padding:12px 16px;background:#fff;border-radius:8px 8px 0 0;border-bottom:1px solid #e5e7eb;">
                <span style="font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:1px;">👤 Full Name</span><br/>
                <strong style="font-size:16px;color:#111827;">${from_name}</strong>
              </td>
            </tr>
            <tr>
              <td style="padding:12px 16px;background:#fff;border-bottom:1px solid #e5e7eb;">
                <span style="font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:1px;">📧 Email</span><br/>
                <strong style="font-size:16px;color:#111827;"><a href="mailto:${reply_to}" style="color:#7c3aed;">${reply_to}</a></strong>
              </td>
            </tr>
            <tr>
              <td style="padding:12px 16px;background:#fff;border-bottom:1px solid #e5e7eb;">
                <span style="font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:1px;">📞 Phone</span><br/>
                <strong style="font-size:16px;color:#111827;">${phone}</strong>
              </td>
            </tr>
            <tr>
              <td style="padding:12px 16px;background:#fff;border-bottom:1px solid #e5e7eb;">
                <span style="font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:1px;">🛠 Service Interested In</span><br/>
                <strong style="font-size:16px;color:#111827;">${service}</strong>
              </td>
            </tr>
            <tr>
              <td style="padding:12px 16px;background:#fff;border-radius:0 0 8px 8px;">
                <span style="font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:1px;">📝 Project Details</span><br/>
                <p style="font-size:15px;color:#374151;margin:8px 0 0;line-height:1.6;">${message.replace(/\n/g, '<br/>')}</p>
              </td>
            </tr>
          </table>

          <p style="text-align:center;margin-top:24px;font-size:12px;color:#9ca3af;">
            Reply directly to this email to respond to ${from_name}.
          </p>
        </div>
      `,
    });

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('Resend error:', error);
    return res.status(500).json({ error: 'Failed to send email.' });
  }
}
