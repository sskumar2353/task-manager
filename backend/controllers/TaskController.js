const db = require("../config/db");

const getTasks = (req, res) => {
  const sql = "SELECT * FROM tasks ORDER BY created_at DESC";

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.status(200).json(results);
  });
};

const createTask = (req, res) => {
  const {
    title,
    description,
    priority,
    status,
    deadline
  } = req.body;

  const sql = `
    INSERT INTO tasks
    (
      title,
      description,
      priority,
      status,
      deadline
    )
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      title,
      description,
      priority,
      status,
      deadline
    ],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.status(201).json({
        message: "Task Created Successfully",
        taskId: result.insertId
      });
    }
  );
};
const updateTask = (req, res) => {
  const { id } = req.params;

  const {
    title,
    description,
    priority,
    status,
    deadline
  } = req.body;

  const sql = `
    UPDATE tasks
    SET title = ?,
        description = ?,
        priority = ?,
        status = ?,
        deadline = ?
    WHERE id = ?
  `;

  db.query(
    sql,
    [
      title,
      description,
      priority,
      status,
      deadline,
      id
    ],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "Task Updated Successfully"
      });
    }
  );
};

const deleteTask = (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM tasks WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      message: "Task Deleted Successfully"
    });
  });
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask
};