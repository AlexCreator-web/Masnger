import { useState, useEffect } from "react";
import { supabase } from "./supabase";
import Login from "./Login";
import Profile from "./Profile";
export default function Gate({ onSesion }) {
  const [session, setSession] = useState(undefined);
  const [loading, setLoading] = useState(true);
// один раз
useEffect(() => {
  let stop = () => {};
  async function start() {
    const { data } = await supabase.auth.getSession()
    onSesion{data, session}
    setLoading(false);
    setSession(data.session);
    const { data: sub } = await supabase.auth.onAuthStateChange(
      (event, newSession) => {
        onSesion(newSession),
        setSession(newSession);
      }
    );
    stop = () => sub.subscription.unsubscribe();
  }
  start();
  return () => stop();
}, []);

useEffect(() => {
  async function createProfileNote() {
    await supabase.from("Accounts").upsert({
      id: session.user.id,
      email: session.user.email,
    });
  }
  if (session?.user) createProfileNote();
}, [session]);

  if (loading) return <div>загрузака...</div>
  return null

}