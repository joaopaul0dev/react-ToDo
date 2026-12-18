import { Component } from "react";
import { FaPlus, FaEdit, FaWindowClose } from "react-icons/fa";

import "./App.css";

export default class App extends Component {
  state = {
    newTask: "",
    taskList: [],
    index: -1,
  };

  handleSubmit = (e) => {
    e.preventDefault();
    const { taskList, index } = this.state;
    const newTask = this.state.newTask.trim();

    if (!newTask || taskList.indexOf(newTask) !== -1) return;

    if (index === -1) {
      this.setState({
        taskList: [...taskList, newTask],
        newTask: "",
      });
    } else {
      const newTaskList = [...taskList];
      newTaskList[index] = newTask;

      this.setState({
        taskList: newTaskList,
        index: -1,
        newTask: "",
      });
    }
  };

  handleChange = (e) => {
    this.setState({ newTask: e.target.value });
  };

  handleEdit = (index) => {
    const { taskList } = this.state;
    this.setState({
      newTask: taskList[index],
      index,
    });
  };

  handleDelete = (index) => {
    this.setState((prevState) => ({
      taskList: prevState.taskList.filter((_, i) => i !== index),
      index: prevState.index === index ? -1 : prevState.index,
      newTask: prevState.index === index ? "" : prevState.newTask,
    }));
  };

  render() {
    const { newTask, taskList } = this.state;

    return (
      <div className="main">
        <h1>To-Do List</h1>
        <form onSubmit={this.handleSubmit} className="form">
          <input
            onChange={this.handleChange}
            type="text"
            value={newTask}
          />
          <button type="submit">
            <FaPlus />
          </button>
        </form>

        <ul className="task-list">
          {taskList.map((task, index) => (
            <li key={index}>
              <span>{task}</span>
              <div className="task-actions">
                <FaEdit onClick={() => this.handleEdit(index)} />
                <FaWindowClose onClick={() => this.handleDelete(index)} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    );
  }
}
