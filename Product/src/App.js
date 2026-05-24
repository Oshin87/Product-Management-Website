import './App.css';
import {Routes,Route, Link} from 'react-router-dom';
import Display from './components/Display';
import Addproduct from './components/AddProduct';
import UpdateProduct from './components/UpdateProduct';
import Delete from './components/Delete';

function App() {
  return (
    <div>
      <h1>App</h1>
      <ul style={{display:"flex", listStyleType:"none", justifyContent:"space-around"}}>
        <li><Link to='/'>Display</Link></li>
        <li><Link to='/add'>Add product</Link></li>
        <li><Link to='/delete'>Delete</Link></li>
      </ul>
      <Routes>
        <Route path='/' Component={Display}></Route>
        <Route path='/add' Component={Addproduct}></Route>
        <Route path='/update' Component={UpdateProduct}></Route>
        <Route path='/delete' Component={Delete}></Route>        
      </Routes>
    </div>
  );
}

export default App;
