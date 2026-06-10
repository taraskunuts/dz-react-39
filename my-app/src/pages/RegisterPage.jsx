import { useState } from "react";
import { useDispatch } from "react-redux";
import { register } from "../redux/auth/operations";
import { useNavigate } from "react-router-dom";

export default function RegisterPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = e => {
    e.preventDefault();

    dispatch(register({ name, email, password })).then(res => {
      if (res.meta.requestStatus === "fulfilled") {
        navigate("/contacts");
      }
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={e => setName(e.target.value)} placeholder="name" />
      <input value={email} onChange={e => setEmail(e.target.value)} placeholder="email" />
      <input value={password} onChange={e => setPassword(e.target.value)} placeholder="password" type="password" />
      <button type="submit">Register</button>
    </form>
  );
}