// backend/utils.js
export function safeValue(value, type = "string") {
  if (value === undefined || value === null || value === "") return null;

  if (type === "date") {
    try {
      return new Date(value).toISOString().split("T")[0]; // YYYY-MM-DD
    } catch {
      return null;
    }
  }

  if (type === "number") {
    return isNaN(Number(value)) ? null : Number(value);
  }

  return String(value).trim();
}
