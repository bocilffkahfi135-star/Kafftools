export default async function handler(req, res) {
  const cookie = req.headers.cookie || '';
  const token = cookie.split('admin_token=')[1]?.split(';')[0] || '';

  if (!process.env.ADMIN_USERNAME || !process.env.ADMIN_PASSWORD) {
    return res.status(500).json({ error: 'Admin belum di-setting di Vercel' });
  }

  const expected = Buffer.from(process.env.ADMIN_USERNAME + ':' + process.env.ADMIN_PASSWORD).toString('base64');

  if (!token || token !== expected) {
    return res.status(401).json({ error: 'Belum login' });
  }

  return res.status(200).json({ ok: true, username: process.env.ADMIN_USERNAME });
}
