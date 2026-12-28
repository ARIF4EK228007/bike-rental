const { goodsGroup } = require("../models");

exports.create = async (req, res) => {
  const { title, name = title, description, baseGoodsGroup } = req.body || {};
  if (typeof name !== "string" || !name.trim()) {
    return res.status(400).json({ message: "Name required" });
  }
  res.status(201).json(await goodsGroup.create({ name, description, baseGoodsGroup }));
};
