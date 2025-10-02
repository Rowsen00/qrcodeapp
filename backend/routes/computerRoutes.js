const express = require("express");
const router = express.Router();
const { Computer } = require("../models/models");
const QRCode = require("qrcode");

router.post("/computers", async (req, res) => {
  try {
    const { name, photoUrl, serialNumber, year, color, about } = req.body;
    const qrCodeJsonData = { name, serialNumber, year, color, about };
    const newComputer = await Computer.create({
      name, photoUrl, serialNumber, year, color, about, qrCodeJsonData,
    });
    res.status(201).json(newComputer);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.get("/computers", async (req, res) => {
  const computers = await Computer.findAll({
    attributes: ["id", "name", "photoUrl", "serialNumber"],
  });
  res.json(computers);
});

router.get("/computers/:id", async (req, res) => {
  const computer = await Computer.findByPk(req.params.id);
  if (!computer) return res.status(404).json({ error: "Maglumat tapylmady." });
  res.json(computer);
});

router.get("/computers/:id/qrcode", async (req, res) => {
  try {
    const computer = await Computer.findByPk(req.params.id);
    if (!computer) {
      return res.status(404).json({ error: "Maglumat tapylmady." });
    }
    const jsonString = JSON.stringify(computer.qrCodeJsonData);
    const qrCodeDataUrl = await QRCode.toDataURL(jsonString);
    res.send(qrCodeDataUrl);
  } catch (error) {
    res.status(500).json({ error: "QR doredip bolmady." });
  }
});

router.delete("/computers/:id", async (req, res) => {
  const computerId = req.params.id;
  try {
    const deletedCount = await Computer.destroy({
      where: { id: computerId },
    });
    if (deletedCount === 0) {
      return res.status(404).json({ error: `ID ${computerId} bolan haryt yok.` });
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: "Pozub bolmady." });
  }
});
module.exports = router;