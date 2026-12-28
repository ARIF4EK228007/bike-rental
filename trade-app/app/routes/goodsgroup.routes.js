const router = require("express").Router();
const controller = require("../controllers/goodsgroup.controller");
router.post("/", controller.create);
module.exports = router;
