import React from 'react';
import Heaeder from './components/Header';
import Products from './components/Products';

function App() {

  const DUMMY_PRODUCTS = [
    {id: '1', title: 'Tolite Paper', prise: 10},
    {id: '2', title: 'Carpet', prise: 20000},
    {id: '3', title: 'Notebook', prise: 40000}
  ]

  return (
    <div className="App">
      <Heaeder />  
      <Products products = {DUMMY_PRODUCTS} num = {10} bool = {false}/>
    </div>
  );
}



export default App;


// Props - (от английского) свойство
// Propus - proportis. это способ передачи данных от родительского компонента к дочерному компоненту