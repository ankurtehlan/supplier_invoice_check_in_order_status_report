const fs = require("fs");
const csv = require("csv-parser");

module.exports = function readPacking(filePath) {
  return new Promise((resolve, reject) => {
    const result = {};

    fs.createReadStream(filePath)
      .pipe(csv({ mapHeaders: ({ header }) => header.trim() }))
      .on("data", row => {
        const sku = String(row["SKU"] || "").trim().toUpperCase();
        const orderId = String(row["Order Id"] || "").trim();

        if (!sku || !orderId) return;

        const qtyOrdered = Number(row["Qty Ordered"] || 0);
        const qtyPacked = Number(row["Qty Packed"] || 0);
        const location = String(row["Order Location"] || "").trim();

        if (!result[sku]) result[sku] = {};
        if (!result[sku][orderId]) {
          result[sku][orderId] = {
            orderId,
            location,
            qtyOrdered: 0,
            qtyPacked: 0
          };
        }

        result[sku][orderId].qtyOrdered += qtyOrdered;
        result[sku][orderId].qtyPacked += qtyPacked;
      })
      .on("end", () => resolve(result))
      .on("error", reject);
  });
};
