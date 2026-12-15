export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (path === '/worker.js' || path === '/wrangler.jsonc') {
      return new Response('Not Found', { status: 404 });
    }

    const fbBase = (env.FIREBASE_URL || '').replace(/\/+$/, '');
    const authQ = `?auth=${encodeURIComponent(env.FIREBASE_SECRET || '')}`;

    if (path === '/api/signup' && request.method === 'POST') {
      const { name, phone, email, passHash } = await request.json();
      const cleanEmail = String(email || '').trim().toLowerCase();
      const key = cleanEmail.replace(/[^a-z0-9]/g, '_');
      const check = await fetch(`${fbBase}/ragda_users/${key}.json${authQ}`);
      if (await check.json()) {
        return Response.json({ error: 'Email already registered. Please Log In.' }, { status: 409 });
      }
      await fetch(`${fbBase}/ragda_users/${key}.json${authQ}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, email: cleanEmail, passHash, joinedAt: new Date().toLocaleString() })
      });
      return Response.json({ ok: true, name, email: cleanEmail });
    }

    if (path === '/api/login' && request.method === 'POST') {
      const { email, passHash } = await request.json();
      const key = String(email || '').trim().toLowerCase().replace(/[^a-z0-9]/g, '_');
      const res = await fetch(`${fbBase}/ragda_users/${key}.json${authQ}`);
      const u = await res.json();
      if (!u || u.passHash !== passHash) {
        return Response.json({ error: 'Invalid email or password.' }, { status: 401 });
      }
      return Response.json({ ok: true, name: u.name, email: u.email });
    }

    if (path === '/api/admin/users') {
      const pin = request.headers.get('x-admin-pin') || '';
      if (pin !== (env.ADMIN_PIN || 'ragda2027')) {
        return Response.json({ error: 'Unauthorized' }, { status: 403 });
      }
      if (request.method === 'GET') {
        const res = await fetch(`${fbBase}/ragda_users.json${authQ}`);
        return Response.json((await res.json()) || {});
      }
      if (request.method === 'DELETE') {
        const { key } = await request.json();
        await fetch(`${fbBase}/ragda_users/${encodeURIComponent(key)}.json${authQ}`, { method: 'DELETE' });
        return Response.json({ ok: true });
      }
    }

    return env.ASSETS.fetch(request);
  }
};
