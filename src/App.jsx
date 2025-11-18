//1 При старте GATE определяет есть ли сессия
//2 APP получает сессию и решает что показать
//3 Если сессия null перенаправляем в Login для входа/регистрации
//4 Если есть сессия показываем Home, Users, Profile
//5 Когда выходим редирект в Login 
 
 
 
 
 
 
 
 
 
 
 
 
 import { useState } from "react";
import Gate from "./Gate";
 import Home from "./Home";
 import Users from "./Users"; 
 import Login from "./Login";
 import { BrowserRouter ,Link, Routes, Route, Navigate, Outlet} from "react-router-dom";
 function App() {

  const [session,setSession] = useState(undefined)

  function Privet(){
    if (session === undefined) return"загрузка..."
    if (session === null) return <Navigate to="/login" replace/>
    return <Outlet/>

   return (
    <BrowserRouter>
    <Gate onSesion={setSession} />

      <nav>
        <Link to="/">Домашния</Link>
        <Link to="/users">Пользаватели</Link>
        <Link to="/profile">Профиль</Link>
      </nav>

    <Routes>
      <Route path="/login" element={<Login/>}/>
    </Routes>

    <Route path="/" element={<Home />}></Route>
          <Route path="/users" element={<Users />}></Route>
          <Route
            path="/profile"
            element={<Profile session={session} />}
          ></Route>

      <Routes>
          <Route path="/" element={<Home></Home>}></Route>
          <Route path="/users" element={<Users></Users>}></Route>
          {/* <Route path="/profile" element={<Profile></Profile>}></Route> */}
      </Routes>

    </BrowserRouter>
   );
 }
 export default App};
