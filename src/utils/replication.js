// A snapshot (partnerR) or a snapshot period (receiver) belongs to replication only when it names a receiver.
// Local items carry '' or '-' (zfs prints '-' for an unset partner:receiver property), 'NoReceiver' (fapi.py
// snapshots/create without a receiver), 'local', 'no' or 'none'.  Test 695 step 6: QSender treated '-' as a
// receiver and QSnapshots did not filter at all, so the two views mixed local and replication items.
const LOCAL = ['', '-', 'noreceiver', 'no', 'none', 'local'];

export const isReplicated = (receiver) => receiver != null && !LOCAL.includes(String(receiver).trim().toLowerCase());
export const periodReplicated = (p) => isReplicated(p?.receiver);
export const snapReplicated = (s) => isReplicated(s?.partnerR);
