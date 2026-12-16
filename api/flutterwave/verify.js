import { persistPayment } from "../../lib/appwrite.js";

function json(res, status, body) {
  res.status(status).setHeader("Content-Type", "application/json").send(JSON.stringify(body));
}

export default async function handler(req, res) {
  if (req.method !== "GET" && req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return json(res, 405, { error: "Method not allowed" });
  }
  const secretKey = process.env.FLW_SECRET_KEY;
  if (!secretKey) return json(res, 500, { error: "Flutterwave is not configured on the server" });

  const input = req.method === "GET" ? req.query || {} : req.body || {};
  const transactionId = String(input.transaction_id || input.transactionId || input.id || "").trim();
  if (!/^\d+$/.test(transactionId)) return json(res, 400, { error: "A Flutterwave transaction ID is required" });

  try {
    const response = await fetch(`https://api.flutterwave.com/v3/transactions/${encodeURIComponent(transactionId)}/verify`, {
      headers: { Authorization: `Bearer ${secretKey}` },
    });
    const payload = await response.json();
    const transaction = payload.data || {};
    const transactionMeta = transaction.meta && !Array.isArray(transaction.meta)
      ? transaction.meta
      : {};
    const expectedReference = String(input.tx_ref || input.txRef || "").trim();
    const expectedCurrency = String(input.currency || "NGN").trim().toUpperCase();
    const expectedAmount = input.amount === undefined ? null : Number(input.amount);
    const valid = payload.status === "success"
      && transaction.status === "successful"
      && (!expectedReference || transaction.tx_ref === expectedReference)
      && (!expectedCurrency || transaction.currency === expectedCurrency)
      && (expectedAmount === null || Number(transaction.amount) >= expectedAmount);

    let persistence;
    if (valid) {
      try {
        persistence = await persistPayment({
          userId: input.userId || transactionMeta.userId,
          electionId: input.electionId || transactionMeta.electionId,
          txRef: transaction.tx_ref,
          transactionId: transaction.id,
          amount: transaction.amount,
          currency: transaction.currency,
          status: transaction.status,
          purpose: input.purpose || transactionMeta.purpose || "school-voting",
          createdAt: transaction.created_at,
          verifiedAt: new Date().toISOString(),
        });
      } catch (error) {
        persistence = { status: "error", reason: error.message };
      }
    }

    return json(res, response.ok ? 200 : response.status, {
      valid,
      status: transaction.status || payload.status,
      tx_ref: transaction.tx_ref,
      amount: transaction.amount,
      currency: transaction.currency,
      transaction_id: transaction.id,
      persistence,
      message: valid ? "Payment verified" : "Payment did not pass verification",
    });
  } catch (error) {
    return json(res, 502, { error: "Flutterwave could not be reached", detail: error.message });
  }
}
