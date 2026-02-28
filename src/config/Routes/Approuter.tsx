import { BrowserRouter, Route, Routes } from "react-router";
import Home from "../../pages/Home";


export default function AppRouter() {
    
    return<>
        <BrowserRouter>
            <Routes>
                <Route element = {<Home />}  path='/'/>
                
            </Routes>
        </BrowserRouter>
    </>
}