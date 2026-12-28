function invalid(message) {
  throw Object.assign(new Error(message), { status: 400 });
}

module.exports = function crud(model) {
  const pk = model.primaryKeyAttribute;
  const fields = model.getAttributes();
  const group = model.name === "goodsGroup";
  function values(body, creating) {
    if (!body || Array.isArray(body) || typeof body !== "object") invalid("Expected JSON object");
    const data = {};
    for (const [key, value] of Object.entries(body)) {
      const k = group && key === "title" ? "name" : key;
      if (!Object.hasOwn(fields, k) || Object.hasOwn(data, k) ||
          (k === pk && (!creating || fields[k].autoIncrement))) invalid("Unexpected field: " + key);
      const field = fields[k];
      const type = field.type.key;
      if (value === null ? field.allowNull === false :
          type === "INTEGER" ? !Number.isInteger(value) || value < 1 || value > 2147483647 :
          type === "BOOLEAN" ? typeof value !== "boolean" :
          type === "DATE" ? typeof value !== "string" || !Number.isFinite(Date.parse(value)) :
          type === "DECIMAL" ? !["number","string"].includes(typeof value) || !/^\d{1,8}(\.\d{1,2})?$/.test(value) :
          typeof value !== "string" || (type === "STRING" && !value.trim())) invalid("Invalid " + k);
      data[k] = value;
    }
    if (!Object.keys(data).length) invalid("No fields supplied");
    return data;
  }
  const where = req => ({ [pk]: Number(req.params.id) });
  const missing = res => res.status(404).json({ message: "Record not found" });
  return {
    async create(req, res) {
      res.status(201).json(await model.create(values(req.body, true)));
    },
    async findAll(req, res) {
      res.json(await model.findAll({ order: [[pk, "ASC"]] }));
    },
    async findOne(req, res) {
      const item = await model.findByPk(Number(req.params.id));
      return item ? res.json(item) : missing(res);
    },
    async update(req, res) {
      const data = values(req.body, false);
      const [count, rows] = await model.update(data, { where: where(req), returning: true });
      return count ? res.json(rows[0]) : missing(res);
    },
    async delete(req, res) {
      const deleted = await model.destroy({ where: where(req) });
      return deleted ? res.json({ deleted }) : missing(res);
    },
    async deleteAll(req, res) {
      if (req.get("X-Confirm-Delete") !== "all") invalid("Set X-Confirm-Delete: all");
      res.json({ deleted: await model.destroy({ where: {} }) });
    }
  };
};
