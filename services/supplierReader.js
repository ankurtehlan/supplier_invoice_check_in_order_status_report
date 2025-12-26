const XLSX = require("xlsx");

function normalize(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/\s+/g, "")
    .replace(/_/g, "");
}

module.exports = function readSupplier(filePath) {
  const wb = XLSX.readFile(filePath);
  const sheet = wb.Sheets[wb.SheetNames[0]];

  const rawRows = XLSX.utils.sheet_to_json(sheet, {
    defval: "",
    raw: false
  });

  if (!rawRows.length) {
    throw new Error("Supplier file is empty");
  }

  // Detect columns dynamically
  const headers = Object.keys(rawRows[0]);
  let skuCol = null;
  let qtyCol = null;

  headers.forEach(h => {
    const n = normalize(h);
    if (n.includes("sku")) skuCol = h;
    if (n.includes("qty")) qtyCol = h;
  });

  if (!skuCol || !qtyCol) {
    throw new Error(
      `Supplier file must contain SKU and QTY column.
Found headers: ${headers.join(", ")}`
    );
  }

  const result = [];

  rawRows.forEach((row, index) => {
    const sku = String(row[skuCol]).trim();
    const qty = Number(row[qtyCol]) || 0;

    // 🚨 Ignore empty SKU rows
    if (!sku) return;

    result.push({
      sku,
      qty,
      index
    });
  });

  if (!result.length) {
    throw new Error("No valid SKU rows found in supplier file");
  }

  return result;
};
