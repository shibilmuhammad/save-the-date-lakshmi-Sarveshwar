/**
 * RSVP Email Notification Service (Resend + FormSubmit Fallback)
 * Sends RSVP responses directly to laxmeshankar@gmail.com
 */

const NOTIFICATION_EMAIL = process.env.RSVP_NOTIFICATION_EMAIL || 'laxmeshankar@gmail.com';
const DEFAULT_RESEND_FROM = 'Sarveshwar & Lakshmi <rsvp@mail.invitegram.in>';

function parseRecipients(raw) {
  return String(raw || '')
    .split(',')
    .map((email) => email.trim())
    .filter(Boolean);
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function sendRsvpNotification(rsvp) {
  const isAttending = rsvp.attendance === 'attending';
  const attendanceText = isAttending ? 'Joyfully accepts' : 'Regretfully declines';
  const guestCountText = isAttending ? `${rsvp.guestCount} guest(s)` : '0 (Declined)';
  const noteText = rsvp.note || 'No message provided';
  const dateFormatted = new Date(rsvp.timestamp || Date.now()).toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'full',
    timeStyle: 'short',
  });

  const subject = isAttending
    ? `RSVP: ${rsvp.name} joyfully accepts (${guestCountText})`
    : `RSVP: ${rsvp.name} regretfully declines`;

  const recipients = parseRecipients(NOTIFICATION_EMAIL);
  let resendError = null;

  // Provider 1: Resend API (using your custom domain sender)
  if (process.env.RESEND_API_KEY) {
    try {
      const fromEmail = (process.env.RESEND_FROM || DEFAULT_RESEND_FROM).trim();
      const payload = {
        from: fromEmail,
        to: recipients,
        subject,
        text: [
          'Sarveshwar & Lakshmi — Wedding RSVP',
          `Full Name: ${rsvp.name}`,
          `Response: ${attendanceText}`,
          `Guests Count: ${guestCountText}`,
          `Note: ${noteText}`,
          `Submitted: ${dateFormatted}`,
        ].join('\n'),
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 560px; margin: 0 auto; background: #F7F4E9; padding: 26px; border-radius: 16px; border: 1px solid #C6A36A;">
            <div style="text-align: center; margin-bottom: 20px;">
              <p style="color: #687451; font-size: 11px; text-transform: uppercase; letter-spacing: 2.5px; margin: 0 0 4px;">New Wedding RSVP</p>
              <h2 style="color: #49372D; margin: 0; font-family: Georgia, serif; font-weight: 500;">Sarveshwar &amp; Lakshmi</h2>
            </div>
            <div style="background: #FAF8F1; padding: 20px; border-radius: 12px; border: 1px solid rgba(198, 163, 106, 0.45); color: #49372D;">
              <p style="margin: 0 0 10px;"><strong>Full Name:</strong> ${escapeHtml(rsvp.name)}</p>
              <p style="margin: 0 0 10px;"><strong>Response:</strong>
                <span style="display: inline-block; padding: 3px 10px; border-radius: 999px; background: ${isAttending ? '#E7EFE0' : '#F6E8E2'}; color: ${isAttending ? '#4D6138' : '#9B583C'}; font-weight: 600; font-size: 12px;">
                  ${escapeHtml(attendanceText)}
                </span>
              </p>
              <p style="margin: 0 0 10px;"><strong>Guests Count:</strong> ${escapeHtml(guestCountText)}</p>
              <div style="margin-top: 14px; padding-top: 12px; border-top: 1px solid rgba(198, 163, 106, 0.3);">
                <strong style="color: #687451;">Note for Sarveshwar &amp; Lakshmi:</strong>
                <blockquote style="margin: 8px 0 0; padding: 10px 14px; background: #EEE9D8; border-left: 3px solid #B87958; font-style: italic; color: #49372D; border-radius: 4px;">
                  ${escapeHtml(noteText)}
                </blockquote>
              </div>
              <p style="font-size: 12px; color: #7C6B5D; margin: 16px 0 0;">Submitted: ${escapeHtml(dateFormatted)}</p>
            </div>
          </div>
        `,
      };

      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        const resData = await res.json().catch(() => ({}));
        return { sent: true, provider: 'resend', id: resData.id || null };
      }
      const errBody = await res.text().catch(() => '');
      resendError = `HTTP ${res.status}: ${errBody}`;
      console.warn(`Resend API error (${res.status}):`, errBody);
    } catch (err) {
      resendError = err.message;
      console.warn('Resend email error:', err.message);
    }
  } else {
    resendError = 'RESEND_API_KEY missing in environment';
  }

  // Provider 2: FormSubmit AJAX fallback if RESEND_API_KEY is unset
  try {
    const primaryRecipient = recipients[0] || NOTIFICATION_EMAIL;
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(primaryRecipient)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: subject,
        _captcha: 'false',
        _template: 'table',
        Couple: 'Sarveshwar & Lakshmi',
        'Full Name': rsvp.name,
        Response: attendanceText,
        'Guests Count': guestCountText,
        Note: noteText,
        'Submitted At': dateFormatted,
      }),
    });

    const data = await res.json().catch(() => ({}));
    const accepted = res.ok && (data.success === true || data.success === 'true');
    return {
      sent: accepted,
      provider: 'formsubmit',
      resendError,
      error: accepted ? null : data.message || `FormSubmit HTTP ${res.status}`,
    };
  } catch (err) {
    console.error('FormSubmit email error:', err);
    return { sent: false, provider: 'formsubmit', error: err.message, resendError };
  }
}

module.exports = { sendRsvpNotification, NOTIFICATION_EMAIL };
