const Employee = require('../model/schema'); 
const express = require('express');
const mongoose = require('mongoose');

// Create Employee
const createEmployee = async (req, res) => {
    try {
        const { name, age, designation, salary } = req.body;

        // Check if employee already exists
        const alreadyExists = await Employee.findOne({ name: name });
        if (alreadyExists) {
            console.log("message: already exists", alreadyExists);
            return res.json({ message: "Employee already exists with this name" });
        }

        // Create new employee
        const data = await Employee.create(req.body);
        if (data) {
            return res.json({ result: data, msg: "Employee created successfully" });
        } else {
            return res.json({ message: "Error creating employee" });
        }
    } catch (error) {
        console.log("Error:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

// Get Employee(s)
const getEmployee = async (req, res) => {
    try {
        const id = req.params.id;

        if (id) {
            const dataOne = await Employee.findOne({ _id: id });
            if (dataOne) {
                return res.json({ result: dataOne, message: "Employee data fetched" });
            } else {
                return res.json({ message: "No data found" });
            }
        }

        const findAll = await Employee.find();
        if (findAll) {
            return res.json({ result: findAll, msg: "All employees fetched successfully" });
        } else {
            return res.json({ message: "Something went wrong" });
        }
    } catch (error) {
        console.log("Error fetching:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

// Update Employee
const updateEmployee = async (req, res) => {
    try {
        const { name, age, designation, salary } = req.body;
        const id = req.params.id;

        const check = await Employee.findOne({ _id: id });
        if (!check) {
            return res.json({ message: "Employee not found" });
        }

        const updateData = {};
        if (name) updateData.name = name;
        if (age) updateData.age = age;
        if (designation) updateData.designation = designation;
        if (salary) updateData.salary = salary;

        const updated = await Employee.updateOne({ _id: id }, updateData);
        if (updated) {
            return res.json({ result: updated, message: "Employee updated successfully" });
        } else {
            return res.json({ message: "Failed to update employee" });
        }
    } catch (error) {
        console.log("Error:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

// Delete Employee
const deleteEmployee = async (req, res) => {
    try {
        const id = req.params.id;

        const check = await Employee.findOne({ _id: id });
        if (!check) {
            return res.json({ message: "Employee ID not found" });
        }

        const deleted = await Employee.deleteOne({ _id: id });
        if (deleted) {
            return res.json({ message: "Employee deleted successfully" });
        } else {
            return res.json({ message: "Failed to delete employee" });
        }
    } catch (error) {
        console.log("Error:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

module.exports = {
    createEmployee,
    getEmployee,
    updateEmployee,
    deleteEmployee
};
