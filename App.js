import styled,{ThemeProvider} from "styled-components";
import {lightTheme} from "./utils/Themes";
import {BrowserRouter,Route,Routes} from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Authentication from "./pages/Authentication"
import { useState } from "react";
import ShopListing from "./pages/ShopListing";
import Favorite from './components/pages/Favorite'; 
import Cart from './components/pages/Cart';



const Container = styled.div`
  width:100%;
  height: 100vh;
  display: flexbox;
  flex-direction: ViewColumn;
  background: ${({theme}) => theme.big};
  color: ${({theme}) => theme.text_primary};
  overflow-x: Hidden;
  overflow-y: Hidden;
  transition: all 0.2 ease;

  `;


function App() {
  const[openAuth, setOpenAuth] = useState(false); 

  return (
    <ThemeProvider theme={lightTheme}>
        <BrowserRouter>
          <Container>
            <Navbar setOpenAuth={setOpenAuth}/>
             <Routes>
              <Route path="/" exact element={<Home/>}/>
              <Route path="/shop" exact element={<ShopListing/>}/>
              <Route path="/favorite" exact element={<Favorite/>}/>
              <Route path="/cart" exact element={<Cart/>}/>


             </Routes>
             {openAuth && <Authentication openAuth={openAuth} setOpenAuth={setOpenAuth}/>}
          </Container>
        </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
