import { Component } from "react";
import { FaPlus, FaEdit, FaWindowClose } from "react-icons/fa";


import "./App.css";

export default class App extends Component {
  state = {
    newTask: "",
    taskList: [
      'tomar cachaça',
      'beber pinga'
    ]
  };

  handleChange = (e) => {
    this.setState({ newTask: e.target.value });
  };

  render() {
    const { newTask, taskList } = this.state;
    return (
      <div className="main">
        <h1>To-Do List</h1>
        <form className="form">
          <h1> {newTask} </h1>
          <input onChange={this.handleChange} 
          type="text" 
          value={newTask} />
          
          <button type="submit">
            <FaPlus />
          </button>
        </form>

        <ul className="task-list">
          {taskList.map((task, index) => {
            return (
              <>
              <li key={index}>{task}</li>
              <div> 
                <FaEdit />
                <FaWindowClose />
              </div>
              </>
            );
          })}
        </ul>
      </div>
    );
  }
}
