import logo from './logo.svg';
import './App.css';
import TodoList from './component/TodoList';
import ColorPicker from './component/ColorPicker';
import Cart from './component/Cart';
import SocialPost from './component/SocialPost';
import Quiz from './component/Quiz';

function App() {
  return (
    <div className="App">
      <TodoList />
      <ColorPicker /> 
      <Cart />
      <SocialPost />
      <Quiz />
    </div>
  );
}

export default App;
