 const PROTECTED_VIDEOS = [
  { id: "vid-1797129268203", subjectId: "biology", batch: "ota", url: "https://drive.google.com/file/d/14INO_V8fUBp5Yia07Ji5DlWh9r9rmfMW/view" },
  { id: "vid-1797129398403", subjectId: "biology", batch: "ota", url: "https://drive.google.com/file/d/19s0HHtcMy265Lj0hudt8svgIEixpGGZW/view" },
  { id: "vid-1797129471964", subjectId: "biology", batch: "ota", url: "https://drive.google.com/file/d/1qtWmCjL50a_FCwIdfxEcX8uw-Uig3Flj/view" },
  { id: "vid-1797129502845", subjectId: "biology", batch: "ota", url: "https://drive.google.com/file/d/1e0dOp4r5ZpvW7Mu4yICEGiGYXOUmF-UA/view" },
  { id: "vid-1797129529755", subjectId: "biology", batch: "ota", url: "https://drive.google.com/file/d/1NS6sG59_PXXEN6JgFdGT-Cxh8AkeJz7v/view" },
  { id: "vid-1797129553271", subjectId: "biology", batch: "ota", url: "https://drive.google.com/file/d/1WpovrFuZWKj8kG2W2VSsG9jpNHy4WOEI/view" },
  { id: "vid-1797129578618", subjectId: "biology", batch: "ota", url: "https://drive.google.com/file/d/16w6Her4AG-L3XXHAJbyJjkNMxpGhtw-O/view" },
  { id: "vid-1797129613891", subjectId: "biology", batch: "ota", url: "https://drive.google.com/file/d/11R_aHGHa-jhEmse3tdm-q2fJVeJZRz2L/view" },
  { id: "vid-1797129645179", subjectId: "biology", batch: "ota", url: "https://drive.google.com/file/d/1iVKMM5nlAPTmWqT6cU0ntTHjE7GcAtQO/view" },
  { id: "vid-1797129670444", subjectId: "biology", batch: "ota", url: "https://drive.google.com/file/d/1d3F4TlBE1irhWFptPKDyDUeOVAJFeXiv/view" },
  { id: "vid-1797129701929", subjectId: "biology", batch: "ota", url: "https://drive.google.com/file/d/1oxHAaaubqtborEecrRpCSRfTzWwk0Vam/view" },
  { id: "vid-1797129730162", subjectId: "biology", batch: "ota", url: "https://drive.google.com/file/d/1XjEPVpMrtE7Gyz8zUcMKYsnh60NCAbRh/view" },
  { id: "vid-1797129770341", subjectId: "biology", batch: "ota", url: "https://drive.google.com/file/d/179t7FCrNe6KroYEl0UtZfMdGOIxB6LBu/view" },
  { id: "vid-1797129810246", subjectId: "biology", batch: "ota", url: "https://drive.google.com/file/d/1TDrVQz97-ib7vau1DWfLD2RlKrcgPu2a/view" },
  { id: "vid-1797129838663", subjectId: "biology", batch: "ota", url: "https://drive.google.com/file/d/1WQIzDr_vNzf877SzFixpyCEVwIjYucYp/view" },
  { id: "vid-1797129910083", subjectId: "biology", batch: "ota", url: "https://drive.google.com/file/d/1npY-Kvjq3cvWvalYHFOgdt-Gpv5M5AsD/view" },
  { id: "vid-1797129937823", subjectId: "biology", batch: "ota", url: "https://drive.google.com/file/d/1_sBr3gZZLXbwh8PXmR82SCUmWQkep7eN/view" },
  { id: "vid-1797129966662", subjectId: "biology", batch: "ota", url: "https://drive.google.com/file/d/10dhkKzTMYFk9fHEyLs4YGLocxALH3jNK/view" },
  { id: "vid-1797130231040", subjectId: "sub-1797130189316", batch: "ota", url: "https://drive.google.com/file/d/1z6Ci11_8mt6g7i55vpgVGDKLlYqihEAf/view" },
  { id: "vid-1797130257704", subjectId: "sub-1797130189316", batch: "ota", url: "https://drive.google.com/file/d/1xJn-OItDaoK9AOEBV8A5A5qtosGp0X8L/view" },
  { id: "vid-1797130286436", subjectId: "sub-1797130189316", batch: "ota", url: "https://drive.google.com/file/d/1NaOxjm9LhJqTG5R2Ts4n8kvbXlmxfMh-/view" },
  { id: "vid-1797130325459", subjectId: "sub-1797130189316", batch: "ota", url: "https://drive.google.com/file/d/1kdwTej6n46CT5Y_LXs7OQ-ppp6wgeT8y/view" },
  { id: "vid-1797130345601", subjectId: "sub-1797130189316", batch: "ota", url: "https://drive.google.com/file/d/1DoxZFF8Vs9kBMabAcQhae81rt9imHRgC/view" },
  { id: "vid-1797130367175", subjectId: "sub-1797130189316", batch: "ota", url: "https://drive.google.com/file/d/1VMyU_vU2Ie41OOVUVSibteXjtDzf9MWD/view" },
  { id: "vid-1797130393804", subjectId: "sub-1797130189316", batch: "ota", url: "https://drive.google.com/file/d/1llALdIUq1UYHMiyzItAANcZpyqtS2Rbu/view" },
  { id: "vid-1797130417851", subjectId: "sub-1797130189316", batch: "ota", url: "https://drive.google.com/file/d/1FvldVlj1rz5x4CbYhWaTn37OJKNIdhPp/view" },
  { id: "vid-1797130441653", subjectId: "sub-1797130189316", batch: "ota", url: "https://drive.google.com/file/d/12roQp1wSjpgAm4YaBzWU611oKRdy-Q8b/view" },
  { id: "vid-1797130464746", subjectId: "sub-1797130189316", batch: "ota", url: "https://drive.google.com/file/d/1b7s8gzlnt0Aw-Uok78aH5eD9hXFhhjBU/view" },
  { id: "vid-1797130491448", subjectId: "sub-1797130189316", batch: "ota", url: "https://drive.google.com/file/d/1bdwDlbvo4OQqR_U2EqqBeqICmJ0wORW5/view" },
  { id: "vid-1797130516276", subjectId: "sub-1797130189316", batch: "ota", url: "https://drive.google.com/file/d/1en26-UNow6zTtHOpcQj_m6v0YMMpOsw5/view" },
  { id: "vid-1797130540656", subjectId: "sub-1797130189316", batch: "ota", url: "https://drive.google.com/file/d/17naiFjObpaNYZvP4wHqiubbjNZl90sEM/view" },
  { id: "vid-1797130569045", subjectId: "sub-1797130189316", batch: "ota", url: "https://drive.google.com/file/d/1woUY0No0c8P_celMM0d1n2xztAtsM0g7/view" },
  { id: "vid-1797130658499", subjectId: "sub-1797130631350", batch: "ota", url: "https://drive.google.com/file/d/13J1nEE_faBDfRRzd2Sed_u9pIpbBo56f/view" },
  { id: "vid-1797130681404", subjectId: "sub-1797130631350", batch: "ota", url: "https://drive.google.com/file/d/1WfiV0JVjEJvNOnGQuXkp1SgxVqrEpV4D/view" },
  { id: "vid-1797130709426", subjectId: "sub-1797130631350", batch: "ota", url: "https://drive.google.com/file/d/1BXk72PBTEo-vIHsbLQQJPkvtnHq4qMnb/view" },
  { id: "vid-1797222420822", subjectId: "sub-1797222387190", batch: "ota", url: "https://drive.google.com/file/d/1YudgPqm8sv6-h-oZ1LjVZ4MhkPHw4Uko/view" },
  { id: "vid-1797222449318", subjectId: "sub-1797222387190", batch: "ota", url: "https://drive.google.com/file/d/1_uqQfltyiTt4qIjwQAK_kx-HBvBFy1Q4/view" },
  { id: "vid-1797222487814", subjectId: "sub-1797222387190", batch: "ota", url: "https://drive.google.com/file/d/1fbmnqP4LYMINUCHCj1oM7pHTCi_1P6bi/view" },
  { id: "vid-1797222540413", subjectId: "sub-1797222387190", batch: "ota", url: "https://drive.google.com/file/d/1E8M-Jb2L4OXnBdVI387KtyCjNKNKEQW-/view" },
  { id: "vid-1797222574436", subjectId: "sub-1797222387190", batch: "ota", url: "https://drive.google.com/file/d/1aTOSVxX3PxipQb8nI0ZqQINmjgP1eX-V/view" },
  { id: "vid-1797222606942", subjectId: "sub-1797222387190", batch: "ota", url: "https://drive.google.com/file/d/1AMSKcWq-jKAIKGfGaKdtzhLJQEyZNTLk/view" },
  { id: "vid-1797222636705", subjectId: "sub-1797222387190", batch: "ota", url: "https://drive.google.com/file/d/17NVpz5cmVtSoM8a-XPgpTC0wpty1xRgq/view" },
  { id: "vid-1797222666610", subjectId: "sub-1797222387190", batch: "ota", url: "https://drive.google.com/file/d/1hqyb_bByxl2U0wnxk7VXMwErOQgwFMln/view" },
  { id: "vid-1797222711203", subjectId: "sub-1797222387190", batch: "ota", url: "https://drive.google.com/file/d/1TQjG3P4PwjI6QJ3xlFobaYJ5Rs-ETiyt/view" },
  { id: "vid-1797222753133", subjectId: "sub-1797222387190", batch: "ota", url: "https://drive.google.com/file/d/1AF6S8K84o6JSOD2wbtGluw1oL_yDe-Sm/view" },
  { id: "vid-1797222779533", subjectId: "sub-1797222387190", batch: "ota", url: "https://drive.google.com/file/d/1-SQM1XNps3AsW5FLlkmsW6JrT_frS2St/view" },
  { id: "vid-1797222803081", subjectId: "sub-1797222387190", batch: "ota", url: "https://drive.google.com/file/d/1BjVB8CxtlhIYFdccgoEbSrlw93zph9q5/view" },
  { id: "vid-1797222829558", subjectId: "sub-1797222387190", batch: "ota", url: "https://drive.google.com/file/d/1gU-1OjT16PIaoLqZkaHQdQDdYwWgs0WO/view" },
  { id: "vid-1797222853533", subjectId: "sub-1797222387190", batch: "ota", url: "https://drive.google.com/file/d/1idmf25Tv6p3VAfhy8m8Qe2D3tHoqOTKN/view" }
];

const USER_PATHS = ['/users', '/ragda_users', '/students', '/ragda_journey_users'];

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' }
  });
}

function isAdmin(request, env) {
  const pin = (request.headers.get('x-admin-pin') || '').trim();
  const expected = (env.ADMIN_PIN || 'CDSRAGDA07').trim();
  return Boolean(pin && pin === expected);
}

function emailToKey(email) {
  return String(email || '').trim().toLowerCase().replace(/[^a-zA-Z0-9]/g, '_');
}

function getFirebaseConfig(env) {
  if (!env || typeof env !== 'object') return null;
  let url = env.FIREBASE_URL || env.FIREBASE_DB_URL || env.DATABASE_URL || env.DB_URL || '';
  let secret = env.FIREBASE_SECRET || env.FIREBASE_DB_SECRET || env.DATABASE_SECRET || env.DB_SECRET || env.SECRET || '';

  for (const key of Object.keys(env)) {
    const val = env[key];
    if (typeof val !== 'string') continue;
    if (!url && /^https:\/\/.*(firebaseio\.com|firebasedatabase\.app)/i.test(val.trim())) {
      url = val.trim();
    }
  }
  if (!secret) {
    for (const key of Object.keys(env)) {
      const val = env[key];
      if (typeof val !== 'string') continue;
      const trimmed = val.trim();
      if (trimmed.length >= 20 && !trimmed.startsWith('http') && key !== 'ADMIN_PIN') {
        secret = trimmed;
        break;
      }
    }
  }

  url = String(url || '').trim().replace(/\/+$/, '');
  secret = String(secret || '').trim();
  if (!url) return null;
  return { url, secret };
}

async function fbFetch(fb, path, options = {}) {
  const authQuery = fb.secret ? `?auth=${encodeURIComponent(fb.secret)}` : '';
  const res = await fetch(`${fb.url}${path}.json${authQuery}`, {
    method: options.method || 'GET',
    headers: { 'Content-Type': 'application/json' },
    body: options.body ? JSON.stringify(options.body) : undefined
  });
  if (!res.ok) {
    throw new Error(`Database error (${res.status})`);
  }
  return res.json();
}

async function findUserRecord(fb, key) {
  for (const base of USER_PATHS) {
    const user = await fbFetch(fb, `${base}/${key}`);
    if (user && user.email) {
      if (!Array.isArray(user.approvedBatches)) user.approvedBatches = [];
      return { base, key, user };
    }
  }
  return null;
}

async function verifyStudent(fb, email, passHash) {
  const key = emailToKey(email);
  if (!key || !passHash) return null;
  const rec = await findUserRecord(fb, key);
  if (!rec || rec.user.passHash !== passHash) return null;
  return rec;
}

export default {
  async fetch(request, env) {
    try {
      const url = new URL(request.url);
      const path = url.pathname;

      if (path.startsWith('/api/')) {
        const fb = getFirebaseConfig(env);
        if (!fb) {
          return json({ error: 'Database URL not configured in Worker settings.' }, 500);
        }
// 0. OFFICIAL ANNOUNCEMENTS (GET PUBLIC, POST/DELETE ADMIN)
        if (path === '/api/announcements' && request.method === 'GET') {
          const raw = (await fbFetch(fb, '/announcements')) || {};
          const list = Object.values(raw).filter(Boolean);
          list.sort((a, b) => (b.ts || 0) - (a.ts || 0));
          return json({ announcements: list.slice(0, 50) });
        }

        if (path === '/api/announcements' && request.method === 'POST') {
          if (!isAdmin(request, env)) return json({ error: 'Unauthorized' }, 401);
          const body = await request.json().catch(() => ({}));
          const title = String(body.title || '').trim();
          const message = String(body.message || '').trim();
          if (!message) return json({ error: 'Message cannot be empty.' }, 400);

          const id = 'ann-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6);
          const item = {
            id,
            title: title || 'Official Announcement',
            message,
            ts: Date.now(),
            createdAt: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
          };
          await fbFetch(fb, `/announcements/${id}`, { method: 'PUT', body: item });
          return json({ ok: true, item });
        }

        if (path === '/api/announcements' && request.method === 'DELETE') {
          if (!isAdmin(request, env)) return json({ error: 'Unauthorized' }, 401);
          const body = await request.json().catch(() => ({}));
          const id = String(body.id || '').trim();
          if (!id) return json({ error: 'Missing announcement ID.' }, 400);
          await fbFetch(fb, `/announcements/${id}`, { method: 'DELETE' });
          return json({ ok: true });
        }
        // 1. STUDENT SIGNUP
        if (path === '/api/signup' && request.method === 'POST') {
          const body = await request.json().catch(() => ({}));
          const name = String(body.name || '').trim();
          const phone = String(body.phone || '').trim();
          const email = String(body.email || '').trim().toLowerCase();
          const passHash = String(body.passHash || '').trim();
          if (!name || !phone || !email || !passHash) {
            return json({ error: 'All fields are required.' }, 400);
          }
          const key = emailToKey(email);
          const existing = await findUserRecord(fb, key);
          if (existing) {
            return json({ error: 'An account with this email already exists. Please log in.' }, 409);
          }
          const user = {
            name,
            phone,
            email,
            passHash,
            approvedBatches: [],
           activeSessionId: String(body.sessionId || '').trim(),
            joinedAt: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
          };
          await fbFetch(fb, `/users/${key}`, { method: 'PUT', body: user });
          return json({ ok: true, name, email, approvedBatches: [] });
        }

     // 2. STUDENT LOGIN (SINGLE BROWSER ENFORCEMENT)
     if (path === '/api/login' && request.method === 'POST') {
       const body = await request.json().catch(() => ({}));
       const rec = await verifyStudent(fb, body.email, body.passHash);
       if (!rec) return json({ error: 'Wrong password for this email (or clear autofill & try again).' }, 401);

       const sessionId = String(body.sessionId || '').trim();
       const currentActive = String(rec.user.activeSessionId || '').trim();

       if (currentActive && sessionId && currentActive !== sessionId) {
         return json({
           error: 'Warning: This ID is already logged in on another browser or device. Please log out there first.'
         }, 409);
       }

       if (sessionId && currentActive !== sessionId) {
         rec.user.activeSessionId = sessionId;
         await fbFetch(fb, `${rec.base}/${rec.key}`, { method: 'PUT', body: rec.user });
       }

       return json({
         name: rec.user.name,
         email: rec.user.email,
         phone: rec.user.phone,
         approvedBatches: rec.user.approvedBatches || [],
         sessionId: rec.user.activeSessionId || sessionId
       });
     }

     // 2b. STUDENT LOGOUT (FREES ACCOUNT FOR ANOTHER BROWSER)
     if (path === '/api/logout' && request.method === 'POST') {
       const body = await request.json().catch(() => ({}));
       const rec = await verifyStudent(fb, body.email, body.passHash);
       if (rec) {
         const sessionId = String(body.sessionId || '').trim();
         if (!rec.user.activeSessionId || rec.user.activeSessionId === sessionId) {
           rec.user.activeSessionId = '';
           await fbFetch(fb, `${rec.base}/${rec.key}`, { method: 'PUT', body: rec.user });
         }
       }
       return json({ ok: true });
     }

        // 3. CHECK STUDENT ACCESS & PAYMENT STATUS
        if (path === '/api/user/access' && request.method === 'POST') {
          const body = await request.json().catch(() => ({}));
          const rec = await verifyStudent(fb, body.email, body.passHash);
          if (!rec) return json({ error: 'Unauthorized' }, 401);
const reqSid = String(body.sessionId || '').trim();
       if (rec.user.activeSessionId && reqSid && rec.user.activeSessionId !== reqSid) {
         return json({
           error: 'Warning: This account is active on another browser.',
           sessionMismatch: true
         }, 401);
       }
          const rawPayments = (await fbFetch(fb, '/payments')) || {};
          const myPayments = [];
          const studentEmail = String(rec.user.email || '').trim().toLowerCase();
          for (const [key, p] of Object.entries(rawPayments)) {
            if (!p || typeof p !== 'object') continue;
            if (p.status === 'rejected') {
              await fbFetch(fb, `/payments/${key}`, { method: 'DELETE' });
              continue;
            }
            if (String(p.email || '').trim().toLowerCase() === studentEmail) {
              myPayments.push({
                id: p.id || key,
                batchKey: p.batchKey,
                batchName: p.batchName,
                amount: p.amount,
                payerUpiId: p.payerUpiId,
                utrOrConfirmUpi: p.utrOrConfirmUpi,
                status: p.status,
                submittedAt: p.submittedAt
              });
            }
          }
          return json({
            approvedBatches: rec.user.approvedBatches || [],
            payments: myPayments
          });
        }
        // 4. SUBMIT PAYMENT PROOF (STUDENT)
        if (path === '/api/payment/submit' && request.method === 'POST') {
          const body = await request.json().catch(() => ({}));
          const rec = await verifyStudent(fb, body.email, body.passHash);
          if (!rec) return json({ error: 'Please log in first.' }, 401);

          const batchKey = String(body.batchKey || '').trim();
          const batchName = String(body.batchName || '').trim();
          const amount = Number(body.amount || 0);
          const payerUpiId = String(body.payerUpiId || '').trim();
          const utrOrConfirmUpi = String(body.utrOrConfirmUpi || '').trim();
          const screenshotDataUrl = String(body.screenshotDataUrl || '').trim();

          if (!batchKey || !batchName || !payerUpiId || !utrOrConfirmUpi) {
            return json({ error: 'Please fill both UPI ID / transaction fields.' }, 400);
          }
          if (!screenshotDataUrl.startsWith('data:image/')) {
            return json({ error: 'Please upload a valid payment screenshot image.' }, 400);
          }

          const paymentId = 'pay-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6);
          const paymentRecord = {
            id: paymentId,
            userKey: rec.key,
            name: rec.user.name,
            phone: rec.user.phone,
            email: rec.user.email,
            batchKey,
            batchName,
            amount,
            payerUpiId,
            utrOrConfirmUpi,
            screenshotDataUrl,
            status: 'pending',
            submittedAt: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
          };
          await fbFetch(fb, `/payments/${paymentId}`, { method: 'PUT', body: paymentRecord });
          return json({ ok: true, paymentId, status: 'pending' });
        }

        // 5. PROTECTED LECTURE LINKS
        if (path === '/api/batch/lectures' && request.method === 'POST') {
          const body = await request.json().catch(() => ({}));
          if (isAdmin(request, env)) {
            return json({ videos: PROTECTED_VIDEOS, isAdmin: true });
          }
          const rec = await verifyStudent(fb, body.email, body.passHash);
          if (!rec) return json({ error: 'Login required.' }, 401);
const reqSid = String(body.sessionId || '').trim();
       if (rec.user.activeSessionId && reqSid && rec.user.activeSessionId !== reqSid) {
         return json({
           error: 'Warning: This account is active on another browser.',
           sessionMismatch: true
         }, 401);
       }
          const approved = new Set(rec.user.approvedBatches || []);
         const allowedVideos = PROTECTED_VIDEOS.filter((v) =>
         approved.has(v.batch) || (v.batch === 'ota' && approved.has('nda'))
       );
          return json({
            videos: allowedVideos,
            approvedBatches: rec.user.approvedBatches || []
          });
        }

        // 6. ADMIN: LIST ALL USERS
        if (path === '/api/admin/users' && request.method === 'GET') {
          if (!isAdmin(request, env)) return json({ error: 'Unauthorized' }, 401);
          const users = {};
          for (const base of USER_PATHS) {
            const rawUsers = (await fbFetch(fb, base)) || {};
            for (const [k, u] of Object.entries(rawUsers)) {
              if (u && u.email && !users[k]) {
                users[k] = {
                  name: u.name,
                  phone: u.phone,
                  email: u.email,
                  joinedAt: u.joinedAt || '',
                  approvedBatches: u.approvedBatches || []
                };
              }
            }
          }
          return json(users);
        }

        // 7. ADMIN: DELETE USER
        if (path === '/api/admin/users' && request.method === 'DELETE') {
          if (!isAdmin(request, env)) return json({ error: 'Unauthorized' }, 401);
          const body = await request.json().catch(() => ({}));
          if (body.key) {
            for (const base of USER_PATHS) {
              await fbFetch(fb, `${base}/${body.key}`, { method: 'DELETE' });
            }
          }
          return json({ ok: true });
        }

        // 8. ADMIN: LIST ALL PAYMENT REQUESTS (auto-deletes any old rejected records)
        if (path === '/api/admin/payments' && request.method === 'GET') {
          if (!isAdmin(request, env)) return json({ error: 'Unauthorized' }, 401);
          const rawPayments = (await fbFetch(fb, '/payments')) || {};
          const payments = [];
          for (const [key, p] of Object.entries(rawPayments)) {
            if (!p || typeof p !== 'object') continue;
            if (p.status === 'rejected') {
              await fbFetch(fb, `/payments/${key}`, { method: 'DELETE' });
              continue;
            }
            if (!p.id) p.id = key;
            payments.push(p);
          }
          payments.sort((a, b) => String(b.id).localeCompare(String(a.id)));
          return json(payments);
        }

        // 9. ADMIN: APPROVE OR REJECT (PERMANENTLY DELETE) PAYMENT
        if (path === '/api/admin/payments/decision' && request.method === 'POST') {
          if (!isAdmin(request, env)) return json({ error: 'Unauthorized' }, 401);
          const body = await request.json().catch(() => ({}));
          const paymentId = String(body.paymentId || '').trim();
          if (!paymentId) return json({ error: 'Missing paymentId' }, 400);
          const action = body.action === 'approve' ? 'approve' : 'reject';

          const pay = await fbFetch(fb, `/payments/${paymentId}`);
          if (!pay) {
            return action === 'reject'
              ? json({ ok: true, status: 'deleted' })
              : json({ error: 'Payment request not found' }, 404);
          }

          if (action === 'reject') {
            await fbFetch(fb, `/payments/${paymentId}`, { method: 'DELETE' });
          } else {
            pay.status = 'approved';
            pay.reviewedAt = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
            await fbFetch(fb, `/payments/${paymentId}`, { method: 'PUT', body: pay });
          }

          const userKey = pay.userKey || emailToKey(pay.email);
          const rec = await findUserRecord(fb, userKey);
          if (rec) {
            const set = new Set(rec.user.approvedBatches || []);
            if (action === 'approve') {
              set.add(pay.batchKey);
            } else {
              set.delete(pay.batchKey);
            }
            rec.user.approvedBatches = Array.from(set);
            await fbFetch(fb, `${rec.base}/${rec.key}`, { method: 'PUT', body: rec.user });
          }
          return json({ ok: true, status: action === 'reject' ? 'deleted' : 'approved' });
        }
        }
      return env.ASSETS.fetch(request);
    } catch (err) {
      return json({ error: err && err.message ? err.message : 'Server error' }, 500);
    }
  }
};
