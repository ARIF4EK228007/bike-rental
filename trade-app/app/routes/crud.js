module.exports = function routes(controller) {
  const router = require("express").Router();
  router.param("id", (req, res, next, id) => {
    if (!/^[1-9]\d*$/.test(id) || Number(id) > 2147483647) {
      return res.status(400).json({ message: "Invalid ID" });
    }
    next();
  });
  router.route("/").post(controller.create).get(controller.findAll).delete(controller.deleteAll);
  router.route("/:id").get(controller.findOne).put(controller.update).delete(controller.delete);
  return router;
};
