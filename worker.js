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

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' }
  });
}

function getKV(env) {
  if (!env || typeof env !== 'object') return null;
  const known = ['USERS_KV', 'RAGDA_KV', 'RAGDA_USERS', 'STUDENTS_KV', 'USERS', 'KV', 'DB'];
  for (const name of known) {
    if (env[name] && typeof env[name].get === 'function') return env[name];
  }
  for (const key of Object.keys(env)) {
    const val = env[key];
    if (val && typeof val.get === 'function' && typeof val.put === 'function' && typeof val.list === 'function') {
      return val;
    }
  }
  return null;
}

function isAdmin(request, env) {
  const pin = (request.headers.get('x-admin-pin') || '').trim();
  const expected = (env.ADMIN_PIN || 'CDSRAGDA07').trim();
  return Boolean(pin && pin === expected);
}

function emailToKey(email) {
  return String(email || '').trim().toLowerCase().replace(/[^a-zA-Z0-9]/g, '_');
}

async function getUserRecord(kv, key) {
  let raw = await kv.get('user:' + key);
  let prefix = 'user:';
  if (!raw) {
    raw = await kv.get(key);
    prefix = '';
  }
  if (!raw) return null;
  const user = JSON.parse(raw);
  if (!Array.isArray(user.approvedBatches)) user.approvedBatches = [];
  return { key, prefix, user };
}

async function saveUserRecord(kv, record) {
  await kv.put(record.prefix + record.key, JSON.stringify(record.user));
}

async function verifyStudent(kv, email, passHash) {
  const key = emailToKey(email);
  if (!key || !passHash) return null;
  const rec = await getUserRecord(kv, key);
  if (!rec || rec.user.passHash !== passHash) return null;
  return rec;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    const kv = getKV(env);

    // 1. STUDENT SIGNUP
    if (path === '/api/signup' && request.method === 'POST') {
      if (!kv) return json({ error: 'KV storage not configured.' }, 500);
      const body = await request.json().catch(() => ({}));
      const name = String(body.name || '').trim();
      const phone = String(body.phone || '').trim();
      const email = String(body.email || '').trim().toLowerCase();
      const passHash = String(body.passHash || '').trim();
      if (!name || !phone || !email || !passHash) {
        return json({ error: 'All fields are required.' }, 400);
      }
      const key = emailToKey(email);
      const existing = await getUserRecord(kv, key);
      if (existing) {
        return json({ error: 'An account with this email already exists. Please log in.' }, 409);
      }
      const user = {
        name,
        phone,
        email,
        passHash,
        approvedBatches: [],
        joinedAt: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
      };
      await kv.put('user:' + key, JSON.stringify(user));
      return json({ ok: true, name, email, approvedBatches: [] });
    }

    // 2. STUDENT LOGIN
    if (path === '/api/login' && request.method === 'POST') {
      if (!kv) return json({ error: 'KV storage not configured.' }, 500);
      const body = await request.json().catch(() => ({}));
      const rec = await verifyStudent(kv, body.email, body.passHash);
      if (!rec) return json({ error: 'Invalid email or password.' }, 401);
      return json({
        name: rec.user.name,
        email: rec.user.email,
        phone: rec.user.phone,
        approvedBatches: rec.user.approvedBatches || []
      });
    }

    // 3. CHECK STUDENT ACCESS & PAYMENT STATUS
    if (path === '/api/user/access' && request.method === 'POST') {
      if (!kv) return json({ error: 'KV storage not configured.' }, 500);
      const body = await request.json().catch(() => ({}));
      const rec = await verifyStudent(kv, body.email, body.passHash);
      if (!rec) return json({ error: 'Unauthorized' }, 401);

      const list = await kv.list({ prefix: 'payment:' });
      const myPayments = [];
      for (const item of list.keys) {
        const rawP = await kv.get(item.name);
        if (rawP) {
          const p = JSON.parse(rawP);
          if (p.email === rec.user.email) {
            myPayments.push({
              id: p.id,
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
      }
      return json({
        approvedBatches: rec.user.approvedBatches || [],
        payments: myPayments
      });
    }

    // 4. SUBMIT PAYMENT PROOF (STUDENT)
    if (path === '/api/payment/submit' && request.method === 'POST') {
      if (!kv) return json({ error: 'KV storage not configured.' }, 500);
      const body = await request.json().catch(() => ({}));
      const rec = await verifyStudent(kv, body.email, body.passHash);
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
      if (screenshotDataUrl.length > 1800000) {
        return json({ error: 'Screenshot is too large. Please upload a smaller image.' }, 400);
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
      await kv.put('payment:' + paymentId, JSON.stringify(paymentRecord));
      return json({ ok: true, paymentId, status: 'pending' });
    }

    // 5. PROTECTED LECTURE LINKS (ONLY SERVED AFTER ADMIN APPROVAL OR WITH ADMIN PIN)
    if (path === '/api/batch/lectures' && request.method === 'POST') {
      const body = await request.json().catch(() => ({}));
      if (isAdmin(request, env)) {
        return json({ videos: PROTECTED_VIDEOS, isAdmin: true });
      }
      if (!kv) return json({ error: 'KV storage not configured.' }, 500);
      const rec = await verifyStudent(kv, body.email, body.passHash);
      if (!rec) return json({ error: 'Login required.' }, 401);

      const approved = new Set(rec.user.approvedBatches || []);
      const allowedVideos = PROTECTED_VIDEOS.filter((v) => approved.has(v.batch));
      return json({
        videos: allowedVideos,
        approvedBatches: rec.user.approvedBatches || []
      });
    }

    // 6. ADMIN: LIST ALL USERS
    if (path === '/api/admin/users' && request.method === 'GET') {
      if (!isAdmin(request, env)) return json({ error: 'Unauthorized' }, 401);
      if (!kv) return json({});
      const list = await kv.list();
      const users = {};
      for (const k of list.keys) {
        if (k.name.startsWith('payment:')) continue;
        const raw = await kv.get(k.name);
        if (raw) {
          const cleanKey = k.name.startsWith('user:') ? k.name.slice(5) : k.name;
          const parsed = JSON.parse(raw);
          if (parsed && parsed.email) {
            users[cleanKey] = {
              name: parsed.name,
              phone: parsed.phone,
              email: parsed.email,
              joinedAt: parsed.joinedAt || '',
              approvedBatches: parsed.approvedBatches || []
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
      if (kv && body.key) {
        await kv.delete('user:' + body.key);
        await kv.delete(body.key);
      }
      return json({ ok: true });
    }

    // 8. ADMIN: GRANT OR REVOKE BATCH ACCESS DIRECTLY
    if (path === '/api/admin/grant-batch' && request.method === 'POST') {
      if (!isAdmin(request, env)) return json({ error: 'Unauthorized' }, 401);
      const body = await request.json().catch(() => ({}));
      const rec = await getUserRecord(kv, body.userKey);
      if (!rec) return json({ error: 'Student not found' }, 404);
      const batchKey = String(body.batchKey || '').trim();
      const set = new Set(rec.user.approvedBatches || []);
      if (body.grant) {
        set.add(batchKey);
      } else {
        set.delete(batchKey);
      }
      rec.user.approvedBatches = Array.from(set);
      await saveUserRecord(kv, rec);
      return json({ ok: true, approvedBatches: rec.user.approvedBatches });
    }

    // 9. ADMIN: LIST ALL PAYMENT REQUESTS
    if (path === '/api/admin/payments' && request.method === 'GET') {
      if (!isAdmin(request, env)) return json({ error: 'Unauthorized' }, 401);
      if (!kv) return json([]);
      const list = await kv.list({ prefix: 'payment:' });
      const payments = [];
      for (const k of list.keys) {
        const raw = await kv.get(k.name);
        if (raw) payments.push(JSON.parse(raw));
      }
      payments.sort((a, b) => String(b.id).localeCompare(String(a.id)));
      return json(payments);
    }

    // 10. ADMIN: APPROVE OR REJECT PAYMENT
    if (path === '/api/admin/payments/decision' && request.method === 'POST') {
      if (!isAdmin(request, env)) return json({ error: 'Unauthorized' }, 401);
      const body = await request.json().catch(() => ({}));
      const paymentId = String(body.paymentId || '').trim();
      const action = body.action === 'approve' ? 'approve' : 'reject';

      const rawPay = await kv.get('payment:' + paymentId);
      if (!rawPay) return json({ error: 'Payment request not found' }, 404);
      const pay = JSON.parse(rawPay);
      pay.status = action === 'approve' ? 'approved' : 'rejected';
      pay.reviewedAt = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
      await kv.put('payment:' + paymentId, JSON.stringify(pay));

      const rec = await getUserRecord(kv, pay.userKey || emailToKey(pay.email));
      if (rec) {
        const set = new Set(rec.user.approvedBatches || []);
        if (action === 'approve') {
          set.add(pay.batchKey);
        } else {
          set.delete(pay.batchKey);
        }
        rec.user.approvedBatches = Array.from(set);
        await saveUserRecord(kv, rec);
      }
      return json({ ok: true, status: pay.status });
    }

    return env.ASSETS.fetch(request);
  }
};
