// Public browser configuration. Do not put Flutterwave or Appwrite server keys here.
window.CAMPUSLY_CONFIG = {
  appwriteEndpoint: "https://cloud.appwrite.io/v1",
  appwriteProjectId: "quidowpay",
  appwriteDatabaseId: "school_voting",
  appwriteTables: {
    elections: "6b22e4e8002cb98da32c",
    positions: "positions",
    candidates: "candidates",
    voters: "voters",
    participation: "voter_participation",
    ballots: "ballots",
    votes: "votes",
    auditLogs: "audit_logs",
    payments: "payments",
  },
  useCloudAuth: true,
};
