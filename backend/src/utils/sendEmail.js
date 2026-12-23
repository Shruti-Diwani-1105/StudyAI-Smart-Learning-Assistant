import nodemailer from 'nodemailer';

let cachedTransporter = null;
let cachedConfigKey = '';

const getTransporter = async () => {
  const host = process.env.SMTP_HOST?.trim();
  const port = parseInt(process.env.SMTP_PORT || '587', 10);
  const user = process.env.SMTP_EMAIL?.trim();
  const rawPass = process.env.SMTP_PASSWORD?.trim() || '';
  const pass = host === 'smtp.gmail.com' ? rawPass.replace(/\s+/g, '') : rawPass;
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;

  const hasEnvSMTP = Boolean(host && port && user && pass);

  if (hasEnvSMTP) {
    const configKey = `${host}:${port}:${secure}:${user}:${pass}`;
    if (!cachedTransporter || cachedConfigKey !== configKey) {
      cachedTransporter = nodemailer.createTransport({
        host,
        port,
        secure,
        pool: true,
        connectionTimeout: 25000,
        greetingTimeout: 25000,
        socketTimeout: 30000,
        auth: { user, pass },
      });
      cachedConfigKey = configKey;
    }
    return cachedTransporter;
  }

  // Fallback: Create ethereal test account for local development
  console.log('No SMTP configurations found in .env. Creating a temporary Ethereal test account...');
  const testAccount = await nodemailer.createTestAccount();
  console.log(`Temporary Ethereal Email account created: ${testAccount.user}`);
  return nodemailer.createTransport({
    host: 'smtp.ethereal.email',
    port: 587,
    secure: false,
    auth: {
      user: testAccount.user,
      pass: testAccount.pass,
    },
  });
};

const sendEmail = async (options) => {
  const transporter = await getTransporter();
  const fromEmail = process.env.FROM_EMAIL?.trim() || process.env.SMTP_EMAIL?.trim() || 'noreply@studyai.com';

  const message = {
    from: `${process.env.FROM_NAME || 'StudyAI'} <${fromEmail}>`,
    to: options.email,
    subject: options.subject,
    text: options.message,
    html: options.html,
  };

  try {
    const info = await transporter.sendMail(message);
    console.log('Email sent: %s -> %s', info.messageId, options.email);

    // Preview URL if Ethereal is used
    const previewUrl = nodemailer.getTestMessageUrl(info);
    if (previewUrl) {
      console.log('-----------------------------------------');
      console.log('ETHEREAL EMAIL PREVIEW URL (Click to view email):');
      console.log(previewUrl);
      console.log('-----------------------------------------');
      options.previewUrl = previewUrl;
    }
    return info;
  } catch (err) {
    console.error('SMTP sendMail failed:', err.code || '', err.message);
    // Reset cached transporter in case the pooled connection went stale
    cachedTransporter = null;
    cachedConfigKey = '';
    throw err;
  }
};

export default sendEmail;
