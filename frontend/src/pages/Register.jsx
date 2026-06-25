import { useState, useContext } from "react";
import AppContext from "../context/AppContext";

const Register = () => {
  const { register } = useContext(AppContext);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    accessCode: "",
  });

  const changeHandler = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    const data = await register(formData);

    if (data) {
      alert("Registration Successful");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10">
      <h1 className="text-3xl font-bold mb-5">Register</h1>

      <form onSubmit={submitHandler} className="space-y-4">
        <input
          name="name"
          placeholder="Name"
          className="border p-2 w-full"
          onChange={changeHandler}
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          className="border p-2 w-full"
          onChange={changeHandler}
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          className="border p-2 w-full"
          onChange={changeHandler}
        />

        <input
          name="accessCode"
          placeholder="Admin Access Code (Optional)"
          className="border p-2 w-full"
          onChange={changeHandler}
        />

        <button
          type="submit"
          className="bg-green-500 text-white px-4 py-2"
        >
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;