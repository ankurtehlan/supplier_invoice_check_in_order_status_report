const express = require("express");
const multer = require("multer");
const fs = require("fs");

const readSupplier = require("../services/supplierReader");
const readPacking = require("../services/packingReader");
const processData = require("../services/processor");
const buildExcel = require("../services/excelBuilder");

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post(
  "/upload",
  upload.fields([
    { name: "supplier", maxCount: 1 },
    { name: "packing", maxCount: 1 }
  ]),
  async (req, res) => {
    try {
      if (!req.files?.supplier || !req.files?.packing) {
        return res.status(400).json({ error: "Both files are required" });
      }

      const supplierFile = req.files.supplier[0].path;
      const packingFile = req.files.packing[0].path;

      const supplierRows = readSupplier(supplierFile);
      const packingData = await readPacking(packingFile);
      const finalRows = processData(supplierRows, packingData);
      const excelBuffer = buildExcel(finalRows);

      fs.unlinkSync(supplierFile);
      fs.unlinkSync(packingFile);

      res.setHeader(
        "Content-Disposition",
        "attachment; filename=sku_packing_result.xlsx"
      );
      res.setHeader(
        "Content-Type",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      );

      res.send(excelBuffer);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: err.message });
    }
  }
);

module.exports = router;
