import React from 'react';

export default class EmployeeAdd extends React.Component {
  constructor() {
    super();
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  handleSubmit(e) {
    e.preventDefault();

    const form = document.forms.employeeAdd;

    const employee = {
      name: form.name.value,
      extension: parseInt(form.ext.value),
      email: form.email.value,
      title: form.title.value,
      dateHired: new Date(),
      currentlyEmployed: true,
    };

    this.props.createEmployee(employee);

    form.name.value = '';
    form.ext.value = '';
    form.email.value = '';
    form.title.value = '';
  }

  render() {
    return (
      <form name="employeeAdd" onSubmit={this.handleSubmit}>
        <div>
          <label>Name: </label>
          <input type="text" name="name" />
        </div>

        <div>
          <label>Extension: </label>
          <input type="text" name="ext" />
        </div>

        <div>
          <label>Email: </label>
          <input type="text" name="email" />
        </div>

        <div>
          <label>Title: </label>
          <input type="text" name="title" />
        </div>

        <button>Add</button>
      </form>
    );
  }
}
