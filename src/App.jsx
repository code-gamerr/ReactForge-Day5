import {BrowserRouter, Routes, Route} from "react-router-dom";
import LandingPage from "./pages/LandingPage.jsx";
import ChatBot from "./pages/Chatbot.jsx";


function App(){
return(
    <BrowserRouter basename={import.meta.env.BASE_URL}>
    <Routes>
        <Route path = "/" element= {<LandingPage/>}/>
        <Route path = "/chat" element= {<ChatBot/>}/>
   
    </Routes>
    </BrowserRouter>
);
}

export default App;
