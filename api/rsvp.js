const { sendRsvpNotification } = require('./_email');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method Not Allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim();
    const attendance = body.attendance === 'declining' ? 'declining' : 'attending';
    const note = String(body.note || '').trim();

    if (!name || name.length < 2) {
      return res.status(400).json({
        success: false,
        error: 'Please enter your full name (at least 2 characters).',
      });
    }

    if (email && !EMAIL_REGEX.test(email)) {
      return res.status(400).json({
        success: false,
        error: 'Please enter a valid email address or leave it blank.',
      });
    }

    const rsvpPayload = {
      name: name.slice(0, 120),
      email: email.slice(0, 160),
      attendance,
      note: note.slice(0, 1000),
      timestamp: body.timestamp || new Date().toISOString(),
    };

    const emailStatus = await sendRsvpNotification(rsvpPayload);

    if (!emailStatus.sent) {
      return res.status(502).json({
        success: false,
        error: emailStatus.error || 'Unable to deliver your RSVP right now. Please try again.',
        ...(emailStatus.resendError ? { detail: emailStatus.resendError } : {}),
      });
    }

    return res.status(200).json({
      success: true,
      notified: true,
      emailProvider: emailStatus.provider,
      message:
        attendance === 'attending'
          ? "Thank you! We're so excited to celebrate with you."
          : 'Thank you for letting us know. Your warm wishes mean so much to us.',
    });
  } catch (error) {
    console.error('RSVP submission error:', error);
    return res.status(500).json({
      success: false,
      error: 'An unexpected error occurred while sending your RSVP. Please try again.',
    });
  }
};
