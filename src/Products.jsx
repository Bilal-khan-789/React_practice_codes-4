
// This is the Example of Nested Routes

// <Outlet /> :- // The function of Outlet is to render the component of the child route within the parent rout
                 // when the user clicks on the phone link the phone component will be displayed in place of <Outlet />
                 // when the user clicks on the Laptop link the phone component will be displayed in the same place of <Outlet />  

import {Link, Outlet} from "react-router-dom"

function Products() {
  return (
    <div>
        <h2>Products Page</h2>
        <nav>
            <Link to="phone">Phone</Link> |
            <Link to="laptop">Laptop</Link> |
        </nav>
        <Outlet /> 

    </div>
  )
}

export default Products