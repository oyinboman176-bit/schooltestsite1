import crypto from "node:crypto";
import { persistPayment } from "../../lib/appwrite.js";

function safeEqual(left, right) {
  if (!left || !right || left.length !== right.length) return false;
  return crypto.timingSafeEqual(Buffer.from(left), Buffer.from(right));
}

function json(res, status, body) {
  res.status(status).setHeader("Content-Type", "application/json").send(JSON.stringify(body));
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return json(res, 405, { error: "Method not allowed" });
  }
  const secretHash = process.env.FLW_SECRET_HASH;
  if (!secretHash) return json(res, 500, { error: "Flutterwave webhook hash is not configured" });

  const legacyHash = String(req.headers["verif-hash"] || "");
  const signature = String(req.headers["flutterwave-signature"] || "");
  const rawBody = typeof req.body === "string" ? req.body : JSON.stringify(req.body || {});
  const hmac = crypto.createHmac("sha256", secretHash).update(rawBody).digest("base64");
  if (!safeEqual(legacyHash, secretHash) && !safeEqual(signature, hmac)) {
    return json(res, 401, { error: "Invalid webhook signature" });
  }

  // Re-query Flutterwave before writing a successful payment into the ledger.
  const event = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
  const transactionId = event.data?.id;
  if (!transactionId) return json(res, 200, { received: true, reconciled: false });

  try {
    const response = await fetch(`https://api.flutterwave.com/v3/transactions/${encodeURIComponent(transactionId)}/verify`, {
      headers: { Authorization: `Bearer ${process.env.FLW_SECRET_KEY || ""}` },
    });
    const payload = await response.json();
    const transaction = payload.data || {};
    if (payload.status !== "success" || transaction.status !== "successful") {
      return json(res, 200, { received: true, reconciled: false });
    }
    const meta = transaction.meta && !Array.isArray(transaction.meta) ? transaction.meta : {};
    let persistence;
    try {
      persistence = await persistPayment({
        userId: meta.userId,
        electionId: meta.electionId,
        txRef: transaction.tx_ref,
        transactionId: transaction.id,
        amount: transaction.amount,
        currency: transaction.currency,
        status: transaction.status,
        purpose: meta.purpose || "school-voting",
        createdAt: transaction.created_at,
        verifiedAt: new Date().toISOString(),
      });
    } catch (error) {
      persistence = { status: "error", reason: error.message };
    }
    return json(res, 200, { received: true, reconciled: true, persistence });
  } catch (error) {
    return json(res, 200, { received: true, reconciled: false, warning: error.message });
  }
}
