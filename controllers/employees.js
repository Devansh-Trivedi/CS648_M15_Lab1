import Employee from '../models/Employee.js';

// GET all employees
const getAllEmployees = async (req, res) => {
  try {
    const employees = await Employee.find({});
    res.status(200).json({ employees, count: employees.length });
  } catch (err) {
    res.status(500).json({ msg: err });
  }
};

// GET single employee
const getEmployee = async (req, res) => {
  try {
    const { id: employeeId } = req.params;

    const employee = await Employee.findOne({ _id: employeeId });

    if (!employee) {
      return res
        .status(404)
        .json({ msg: `No employee with ID ${employeeId} found.` });
    }

    res.status(200).json({ employee });
  } catch (err) {
    res.status(500).json({ msg: err });
  }
};

// CREATE employee
const createEmployee = async (req, res) => {
  try {
    const employee = await Employee.create(req.body);
    res.status(201).json({ employee });
  } catch (err) {
    res.status(500).json({ msg: err });
  }
};

// UPDATE employee
const updateEmployee = async (req, res) => {
  try {
    const { id: employeeId } = req.params;

    const employee = await Employee.findOneAndUpdate(
      { _id: employeeId },
      req.body,
      { new: true, runValidators: true },
    );

    if (!employee) {
      return res
        .status(404)
        .json({ msg: `No employee with ID ${employeeId} found.` });
    }

    res.status(200).json({ employee });
  } catch (err) {
    res.status(500).json({ msg: err });
  }
};

// DELETE employee
const deleteEmployee = async (req, res) => {
  try {
    const { id: employeeId } = req.params;

    const employee = await Employee.findOneAndDelete({ _id: employeeId });

    if (!employee) {
      return res
        .status(404)
        .json({ msg: `No employee with ID ${employeeId} found.` });
    }

    res.status(200).json({ msg: 'Employee deleted successfully' });
  } catch (err) {
    res.status(500).json({ msg: err });
  }
};

export {
  getAllEmployees,
  getEmployee,
  createEmployee,
  updateEmployee,
  deleteEmployee,
};
