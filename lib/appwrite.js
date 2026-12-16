function appwriteConfig() {
  return {
    endpoint: String(process.env.APPWRITE_ENDPOINT || "https://cloud.appwrite.io/v1").replace(/\/$/, ""),
    projectId: String(process.env.APPWRITE_PROJECT_ID || "").trim(),
    apiKey: String(process.env.APPWRITE_API_KEY || "").trim(),
    databaseId: String(process.env.APPWRITE_DATABASE_ID || "").trim(),
    tableId: String(process.env.APPWRITE_PAYMENTS_TABLE_ID || "payments").trim(),
  };
}

export async function persistPayment(payment) {
  const config = appwriteConfig();
  if (!config.projectId || !config.apiKey || !config.databaseId || !config.tableId) {
    return { status: "skipped", reason: "Appwrite payment persistence is not configured" };
  }
  if (!payment.userId || !payment.txRef || !payment.amount || !payment.currency) {
    return { status: "skipped", reason: "Payment is missing a user, reference, amount, or currency" };
  }

  const sourceId = String(payment.transactionId || payment.txRef).replace(/[^a-zA-Z0-9._-]/g, "-");
  const rowId = `flw-${sourceId}`.slice(0, 36);
  const data = {
    userId: String(payment.userId).slice(0, 36),
    electionId: payment.electionId ? String(payment.electionId).slice(0, 36) : "",
    txRef: String(payment.txRef).slice(0, 120),
    transactionId: payment.transactionId ? String(payment.transactionId).slice(0, 80) : "",
    amount: Math.round(Number(payment.amount)),
    currency: String(payment.currency).slice(0, 8).toUpperCase(),
    status: String(payment.status || "successful").slice(0, 32),
    purpose: String(payment.purpose || "school-voting").slice(0, 80),
    createdAt: payment.createdAt || new Date().toISOString(),
    verifiedAt: payment.verifiedAt || new Date().toISOString(),
  };
  const response = await fetch(`${config.endpoint}/tablesdb/${encodeURIComponent(config.databaseId)}/tables/${encodeURIComponent(config.tableId)}/rows`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Appwrite-Project": config.projectId,
      "X-Appwrite-Key": config.apiKey,
    },
    body: JSON.stringify({ rowId, data }),
  });
  if (response.status === 409) return { status: "duplicate", rowId };
  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Appwrite payment row failed (${response.status}): ${detail.slice(0, 240)}`);
  }
  return { status: "recorded", rowId };
}
