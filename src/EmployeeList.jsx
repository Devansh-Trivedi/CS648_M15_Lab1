import React from 'react';
import EmployeeFilter from './EmployeeFilter.jsx';
import EmployeeAdd from './EmployeeAdd.jsx';

function EmployeeTable(props) {
  const employeeRows = props.employees.map((employee) => (
    <EmployeeRow
      key={employee._id}
      employee={employee}
      deleteEmployee={props.deleteEmployee}
    />
  ));

  return (
    <table border="1" width="100%">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Extension</th>
          <th>Email</th>
          <th>Title</th>
          <th>Date Hired</th>
          <th>Currently Employed?</th>
          <th>Delete</th>
        </tr>
      </thead>
      <tbody>{employeeRows}</tbody>
    </table>
  );
}

function EmployeeRow(props) {
  const employee = props.employee;

  return (
    <tr>
      <td>{employee._id}</td>
      <td>{employee.name}</td>
      <td>{employee.extension}</td>
      <td>{employee.email}</td>
      <td>{employee.title}</td>
      <td>{employee.dateHired.toDateString()}</td>
      <td>{employee.currentlyEmployed ? 'Yes' : 'No'}</td>
      <td>
        <button onClick={() => props.deleteEmployee(employee._id)}>
          Delete
        </button>
      </td>
    </tr>
  );
}

export default class EmployeeList extends React.Component {
  constructor() {
    super();

    this.state = {
      employees: [],
    };

    this.createEmployee = this.createEmployee.bind(this);
    this.deleteEmployee = this.deleteEmployee.bind(this);
  }

  componentDidMount() {
    this.loadData();
  }

  loadData() {
    fetch('/api/employees')
      .then((response) => response.json())
      .then((data) => {
        data.employees.forEach((employee) => {
          employee.dateHired = new Date(employee.dateHired);
        });

        this.setState({
          employees: data.employees,
        });
      })
      .catch((err) => console.log(err));
  }

  createEmployee(employee) {
    fetch('/api/employees', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(employee),
    })
      .then((response) => response.json())
      .then(() => this.loadData())
      .catch((err) => console.log(err));
  }

  deleteEmployee(id) {
    fetch(`/api/employees/${id}`, {
      method: 'DELETE',
    })
      .then((response) => response.json())
      .then(() => this.loadData())
      .catch((err) => console.log(err));
  }

  render() {
    return (
      <React.Fragment>
        <h1>Employee Management Application</h1>
        <EmployeeFilter />
        <EmployeeTable
          employees={this.state.employees}
          deleteEmployee={this.deleteEmployee}
        />
        <EmployeeAdd createEmployee={this.createEmployee} />
      </React.Fragment>
    );
  }
}
