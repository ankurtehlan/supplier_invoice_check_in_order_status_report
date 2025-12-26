const XLSX = require("xlsx");

module.exports = function buildExcel(rows) {
  const wb = XLSX.utils.book_new();

  const header = [
    "SUPPLIER SKU",
    "SUPPLIER QTY",
    "ORDER BALANCE",
    "COMPLETE PACKED",
    "REMARK"
  ];

  const data = [header];

  rows.forEach(r => {
    data.push([
      r.sku,
      r.qty,
      r.orderBalance,
      r.packedInfo,
      r.remark
    ]);
  });

  const ws = XLSX.utils.aoa_to_sheet(data);

  const range = XLSX.utils.decode_range(ws["!ref"]);

  const headerStyle = {
    font: { bold: true },
    alignment: { horizontal: "center", vertical: "center" },
    border: { top:{style:"thin"}, bottom:{style:"thin"}, left:{style:"thin"}, right:{style:"thin"} }
  };

  const cellStyle = {
    alignment: { vertical: "top", wrapText: true },
    border: { top:{style:"thin"}, bottom:{style:"thin"}, left:{style:"thin"}, right:{style:"thin"} }
  };

  for (let R = range.s.r; R <= range.e.r; ++R) {
    for (let C = range.s.c; C <= range.e.c; ++C) {
      const addr = XLSX.utils.encode_cell({ r: R, c: C });
      if (!ws[addr]) continue;
      ws[addr].s = R === 0 ? headerStyle : cellStyle;
    }
  }

  ws["!cols"] = [
    { wch: 22 },
    { wch: 14 },
    { wch: 45 },
    { wch: 30 },
    { wch: 30 }
  ];

  XLSX.utils.book_append_sheet(wb, ws, "Packing Result");

  return XLSX.write(wb, {
    bookType: "xlsx",
    type: "buffer",
    cellStyles: true
  });
};
