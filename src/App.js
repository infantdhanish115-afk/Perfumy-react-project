import Navbar from "./component/Navbar";
import Search from "./component/Search";
import About from "./component/About";
import Footer from "./component/Footer";
import Products from "./component/Products";

function App() {
    return (
        <>
            <Navbar></Navbar>
            <Search></Search>
            <Products></Products>
            <About></About>
            <Footer></Footer>
        </>
    )
}

export default App