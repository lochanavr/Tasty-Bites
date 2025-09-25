const express = require('express');
const router = express.Router();

const {
    createEmployee,
    getEmployee,
    updateEmployee,
    deleteEmployee
} = require('../controllers/controllers'); // make sure path is correct

// Create a new employee
router.post('/employee', createEmployee);

// Get all employees
router.get('/employee', getEmployee);

// Get a single employee by ID
router.get('/employee/:id', getEmployee);

// Update an employee by ID
router.put('/employee/:id', updateEmployee);

// Delete an employee by ID
router.delete('/employee/:id', deleteEmployee);

module.exports = router;
