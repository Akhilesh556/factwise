export const currency = (v) => v ? `$${v.toLocaleString()}` : "";
export const fmtDate = (d) => d ? new Date(d).toISOString().split("T")[0] : "";
