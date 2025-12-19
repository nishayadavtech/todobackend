const express = require("express");
const router = express.Router();

const controller = require("../Controller/Controller");

router.get("/tasks", controller.getTasks);
router.post("/tasks", controller.addTask);
router.put("/tasks/:id", controller.updateTask);
router.delete("/tasks/:id", controller.deleteTask);

module.exports = router;
