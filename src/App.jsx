import { Component} from 'react';
import './App.css'

export default class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      novaTarefa: '',
    }

    this.mudarTarefa = this.mudarTarefa.bind(this);
  }

  mudarTarefa(e) {
    this.setState({novaTarefa: e.target.value});
  }

  render() {
    const { novaTarefa} = this.state;
    
    return (
      <div className="main"> 
        <h1> {novaTarefa} </h1>
        <form>
          <input onChange={this.mudarTarefa} type="text" />
          <button type="submit">Adicionar</button>
        </form>
      </div>
    )
  }
}
