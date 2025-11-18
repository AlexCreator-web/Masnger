 import { useState } from "react";
 import { supabase } from "./supabase";

export default function Login() {
   const [email, setEmail] = useState("");
   const [password, setPassword] = useState("");

   async function handleSignIn(e) {
     e.preventDefault();
     const { data, error } = await supabase.auth.signInWithPassword({ email, password });
     if (error) alert(error.message);
     else console.log("Вход выполнен:", data);
   }

   async function handleSignUp(e) {
     e.preventDefault();
     const { data, error } = await supabase.auth.signUp({ email, password });
     if (error) alert(error.message);
     else console.log("Регистрация успешна:", data);
   }

   return (
     <div className="login-container">
     <h1>Вход / Регистрация</h1>
       <form>
         <input
           onChange={(e) => setEmail(e.target.value)}
           placeholder="Email"
           type="email"
           required
         />
         <input
           onChange={(e) => setPassword(e.target.value)}
           placeholder="Пароль"
           type="password"
           required
         />
         <button onClick={handleSignIn}>Sign In</button>
         <button onClick={handleSignUp}>Sign Up</button>
       </form>
     </div>
   );
 }


// import { useState } from "react";
// import { supabase } from "./supabase";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   async function handleSignIn(e) {
//     e.preventDefault();
//     const { data, error } = await supabase.auth.signInWithPassword({ email, password });
//     if (error) alert(error.message);
//     else console.log("Вход выполнен:", data);
//   }

//   async function handleSignUp(e) {
//     e.preventDefault();
//     const { data, error } = await supabase.auth.signUp({ email, password });
//     if (error) alert(error.message);
//     else console.log("Регистрация успешна:", data);
//   }

//   return (
//     <div className="login-container">
//       <h1>Вход / Регистрация</h1>
//       <form>
//         <input
//           onChange={(e) => setEmail(e.target.value)}
//           placeholder="Email"
//           type="email"
//           required
//         />
//         <input
//           onChange={(e) => setPassword(e.target.value)}
//           placeholder="Пароль"
//           type="password"
//           required
//         />
//         <button onClick={handleSignIn}>Sign In</button>
//         <button onClick={handleSignUp}>Sign Up</button>
//       </form>
//     </div>
//   );
// }
