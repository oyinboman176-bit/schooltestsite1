function json(res, status, body) {
  res.status(status).setHeader("Content-Type", "application/json").send(JSON.stringify(body));
}

function makeReference() {
  const random = Math.random().toString(36).slice(2, 10);
  return `campusly-${Date.now()}-${random}`;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return json(res, 405, { error: "Method not allowed" });
  }

  const secretKey = process.env.FLW_SECRET_KEY;
  if (!secretKey) return json(res, 500, { error: "Flutterwave is not configured on the server" });

  const body = req.body || {};
  const amount = Number(body.amount);
  const email = String(body.email || "").trim().toLowerCase();
  const currency = String(body.currency || "NGN").trim().toUpperCase();
  if (!Number.isFinite(amount) || amount <= 0 || amount > 100000000) {
    return json(res, 400, { error: "Enter a valid payment amount" });
  }
  if (!/^\S+@\S+\.\S+$/.test(email)) return json(res, 400, { error: "Enter a valid customer email" });

  const publicUrl = process.env.APP_PUBLIC_URL || `https://${req.headers.host}`;
  const redirectUrl = new URL("/?payment=flutterwave", publicUrl).toString();
  const txRef = String(body.tx_ref || makeReference()).replace(/[^a-zA-Z0-9._-]/g, "-").slice(0, 120);

  try {
    const response = await fetch("https://api.flutterwave.com/v3/payments", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secretKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        tx_ref: txRef,
        amount,
        currency,
        redirect_url: redirectUrl,
        customer: {
          email,
          name: String(body.name || "Campusly student").trim().slice(0, 120),
          phone_number: String(body.phone_number || "").trim().slice(0, 30),
        },
        customizations: {
          title: "Campusly payment",
          description: String(body.description || "School voting payment").trim().slice(0, 180),
        },
        meta: {
          electionId: String(body.electionId || "").slice(0, 80),
          userId: String(body.userId || "").slice(0, 80),
          purpose: String(body.purpose || "school-voting").slice(0, 80),
        },
      }),
    });
    const payload = await response.json();
    return json(res, response.ok ? 200 : response.status, {
      status: payload.status,
      message: payload.message,
      data: payload.data ? { link: payload.data.link, tx_ref: txRef } : undefined,
    });
  } catch (error) {
    return json(res, 502, { error: "Flutterwave could not be reached", detail: error.message });
  }
}
