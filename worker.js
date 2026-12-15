export default {
  async fetch(request, env) {
    try {
      const url = new URL(request.url);
      const path = url.pathname;

      if (path === '/worker.js' || path === '/wrangler.jsonc') {
        return new Response('Not Found', { status: 404 });
      }

      const fbBase = (env.FIREBASE_URL || '').trim().replace(/\/+$/, '');
      const authQ = `?auth=${encodeURIComponent((env.FIREBASE_SECRET || '').trim())}`;

      if (path.startsWith('/api/')) {
        if (!fbBase.startsWith('https://')) {
          return Response.json({ error: 'FIREBASE_URL is invalid or missing https://' }, { status: 500 });
        }

        if (path === '/api/signup' && request.method === 'POST') {
          const { name, phone, email, passHash } = await request.json();
          const cleanEmail = String(email || '').trim().toLowerCase();
          const key = cleanEmail.replace(/[^a-z0-9]/g, '_');
          const check = await fetch(`${fbBase}/ragda_users/${key}.json${authQ}`);
          if (!check.ok) {
            return Response.json({ error: `Firebase ${check.status}: ${await check.text()}` }, { status: 500 });
          }
          if (await check.json()) {
            return Response.json({ error: 'Email already registered. Please Log In.' }, { status: 409 });
          }
          const putRes = await fetch(`${fbBase}/ragda_users/${key}.json${authQ}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, phone, email: cleanEmail, passHash, joinedAt: new Date().toLocaleString() })
          });
          if (!putRes.ok) {
            return Response.json({ error: `Save failed ${putRes.status}: ${await putRes.text()}` }, { status: 500 });
          }
          return Response.json({ ok: true, name, email: cleanEmail });
        }

        if (path === '/api/login' && request.method === 'POST') {
          const { email, passHash } = await request.json();
          const cleanEmail = String(email || '').trim().toLowerCase();
          const key = cleanEmail.replace(/[^a-z0-9]/g, '_');
          const res = await fetch(`${fbBase}/ragda_users/${key}.json${authQ}`);
          if (!res.ok) {
            return Response.json({ error: `Firebase ${res.status}: ${await res.text()}` }, { status: 500 });
          }
          const user = await res.json();
          if (!user || user.passHash !== passHash) {
            return Response.json({ error: 'Invalid email or password.' }, { status: 401 });
          }
          return Response.json({ ok: true, name: user.name, email: user.email });
        }

        if (path === '/api/admin/users') {
          const pin = request.headers.get('x-admin-pin') || '';
          if (pin !== (env.ADMIN_PIN || 'ragda2027')) {
            return Response.json({ error: 'Unauthorized' }, { status: 401 });
          }
          if (request.method === 'GET') {
            const res = await fetch(`${fbBase}/ragda_users.json${authQ}`);
            if (!res.ok) return Response.json({ error: `Firebase ${res.status}` }, { status: 500 });
            return Response.json((await res.json()) || {});
          }
          if (request.method === 'DELETE') {
            const key = url.searchParams.get('key') || '';
            if (!key) return Response.json({ error: 'Missing key' }, { status: 400 });
            await fetch(`${fbBase}/ragda_users/${key}.json${authQ}`, { method: 'DELETE' });
            return Response.json({ ok: true });
          }
        }
      }

      return env.ASSETS.fetch(request);
    } catch (err) {
      return Response.json({ error: `Worker error: ${err.message}` }, { status: 500 });
    }
  }
};
