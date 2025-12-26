module.exports = function processData(suppliers, packing) {
  const outputRows = [];

  suppliers.forEach(s => {
    const skuKey = s.sku.toUpperCase();
    const orders = packing[skuKey];

    if (!orders) {
      outputRows.push({
        sku: s.sku,
        qty: s.qty,
        orderBalance: "",
        packedInfo: "",
        remark: "NOT ANY ORDER PLEASE CHECK ALTERNATE"
      });
      return;
    }

    let firstRow = true;

    Object.values(orders).forEach(o => {
      const location = o.location || "NO LOCATION";
      const balance = o.qtyOrdered - o.qtyPacked;

      outputRows.push({
        sku: firstRow ? s.sku : "",
        qty: firstRow ? s.qty : "",
        orderBalance: `${o.orderId} (${location} - ${balance} Pcs)`,
        packedInfo:
          o.qtyPacked > 0
            ? `${location} - ${o.qtyPacked} Pcs`
            : "",
        remark:
          location === "NO LOCATION"
            ? "ORDER LOCATION NAME NOT UPDATED"
            : ""
      });

      firstRow = false;
    });
  });

  return outputRows;
};
