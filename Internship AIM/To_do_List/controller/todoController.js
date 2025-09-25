const Task = require("../model/todoSchema");
const express = require("express");
const mongoose = require("mongoose");

const createTask = async (req, res) => {
  try {
    const { title, description, status, dueDate } = req.body;

    const alreadyExists = await Task.findOne({ title: title });
    if (alreadyExists) {
      console.log("message: task already exists", alreadyExists);
      return res.json({ message: "Task already exists with this title" });
    }


    const newTask = await Task.create(req.body);
    return res.json({ result: newTask, message: "Task created successfully" });
  } catch (error) {
    console.error("Error creating task:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};


const getTasks = async (req, res) => {
  try {
    const id = req.params.id;

    if (id) {
      const task = await Task.findById(id);
      if (!task) 
        return res.json({
         message: "No Task found" 
        });
      return res.json({ result: task, message: "Task fetched successfully" });
    }

    const allTasks = await Task.find();
    return res.json({ result: allTasks, message: "All tasks fetched successfully" });
  } catch (error) {
    console.error("Error fetching tasks:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};


const updateTask = async (req, res) => {
  try {
    const id = req.params.id;
    const { title, description, status, dueDate } = req.body;

    const task = await Task.findById(id);
    if (!task) return res.json({ message: "Task not found" });

    const updateData = {};
    if (title) updateData.title = title;
    if (description) updateData.description = description;
    if (status) updateData.status = status;
    if (dueDate) updateData.dueDate = dueDate;

    const updated = await Task.updateOne({ _id: id }, updateData);
    return res.json({ result: updated, message: "Task updated successfully" });
  } catch (error) {
    console.error("Error updating task:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};


const deleteTask = async (req, res) => {
  try {
    const id = req.params.id;

    const task = await Task.findById(id);
    if (!task) return res.json({ message: "Task ID not found" });

    await Task.deleteOne({ _id: id });
    return res.json({ message: "Task deleted successfully" });
  } catch (error) {
    console.error("Error deleting task:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = {
  createTask,
  getTasks,
  updateTask,
  deleteTask
};
