const db = require("../Modal/dbconnect");


exports.getTasks = (req, res) => {
  const sql = "SELECT * FROM tasks";
  db.query(sql, (err, result) => {
    if (err) return res.status(500).send(err);
    res.send(result);
  });
};


exports.addTask = (req, res) => {
  const { task } = req.body;

  const sql = "INSERT INTO tasks (task) VALUES (?)";
  db.query(sql, [task], (err) => {
    if (err) return res.status(500).send(err);
    res.send({ message: "Task added " });
  });
};

exports.updateTask = (req, res) => {
  const { id } = req.params;
  const { completed } = req.body;

  const sql = "UPDATE tasks SET completed = ? WHERE id = ?";
  db.query(sql, [completed, id], (err) => {
    if (err) return res.status(500).send(err);
    res.send({ message: "Task updated " });
  });
};


exports.deleteTask = (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM tasks WHERE id = ?";
  db.query(sql, id, (err) => {
    if (err) return res.status(500).send(err);
    res.send({ message: "Task deleted " });
  });
};
