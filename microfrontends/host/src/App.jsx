import React, { Suspense} from 'react';

const Products = React.lazy(() => import('products/Products'))
import './App.css'

function App() {


  return (
    <div>
      <h1>Host Application</h1>
        <Suspense fallback={<div>Loading remote...</div>}>
            <Products />
        </Suspense>
    </div>
  )
}

export default App
