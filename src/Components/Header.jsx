import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
// import NavDropdown from "react-bootstrap/NavDropdown";
import Dropdown from 'react-bootstrap/Dropdown';
import image from "../assets/images/1.svg";
import { Link } from "react-router";
import { useContext } from "react";
import { Context } from "./ContextAPI";
import { Button } from "react-bootstrap";
import { ToastContainer } from "react-toastify";

 
function Header() {

      const {cartItem, isLogin} = useContext(Context);  //taking cartItems and isLogin state from Context

      const totalItems = cartItem ? cartItem.length : 0;


  return (
    <>
<ToastContainer/>
    <Navbar expand="lg" className="bg-primary">
      <Container className="fs-4">
    
          <Link to = {`/`} className="px-4 ">
          <img src={image} alt=""  className="w-full "/>
          </Link>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
              <Link to = '/' className="text-white text-decoration-none mt-2 px-2">Home</Link>
              <Link to = '/product' className="text-white text-decoration-none mt-2 px-2">Product</Link>
              
               <Link to = '/about' className="text-white text-decoration-none mt-2 px-2">About</Link>
               <Link to = '/product-listings'className="text-white text-decoration-none mt-2  px-2" >Product Listing</Link>
            <Dropdown>
              <Dropdown.Toggle className="text-light fs-4" id="dropdown-basic">
                Dropdown Button
              </Dropdown.Toggle>

              <Dropdown.Menu className="">
                <Dropdown.Item  className="fs-4 px-4 py-3">Action</Dropdown.Item>
                <Dropdown.Item  className="fs-4 px-4 py-3">Another action</Dropdown.Item>
                <Dropdown.Item  className="fs-4 px-4 py-3">Something else</Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </Nav>
        </Navbar.Collapse>
        <Link to={`view-carts`}>
         <Button variant="warning me-3">View Cart ({totalItems})</Button>
         </Link>


                        {
                            isLogin
                            ?
                                <Button variant="warning">My Account</Button>
                            :
                                <Button variant="warning">Login </Button>

                        }
      </Container>
    </Navbar>
    </>
  );
}

export default Header;
