import { useState, useEffect } from "react";
import "./index.css";
const App = () => {
  const [theme, setTheme] = useState("dark");
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Form submitted");
    const formData = new FormData(e.target);
    const data = {
      name: formData.get("name"),
      age: formData.get("age"),
      address: formData.get("address"),
      gender: formData.get("gender"),
      description: formData.get("description"),
    };
    console.log("Form submitted ", data);
    try {
      const response = await fetch(
        "https://intro-demo-project.onrender.com/enter/message",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        },
      );
      const result = await response.json();
      console.log("Response from server ", result);
      alert("Message is submitted successfully to your loved ones 🙌🙌");
      e.target.reset();
    } catch (err) {
      console.log("Error in submitting form ", err);
    }
  };

  return (
    <div className="min-h-screen bg-white/90 text-black dark:bg-black/80 dark:text-white flex flex-col items-center justify-center">
      <button
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        className="mb-4 px-3 py-1 rounded bg-gray-700 hover:bg-gray-600 cursor-pointer"
      >
        Toggle Theme
      </button>
      <form onSubmit={handleSubmit} className="bg-black/60 p-6 rounded-lg">
        <fieldset className="border rounded p-3 grid grid-cols-2 gap-3 mb-4">
          <legend>Personal Information</legend>
          <label htmlFor="name">Name: </label>
          <input
            name="name"
            type="text"
            id="name"
            placeholder="Enter your good name"
          />
          <label htmlFor="age">Age: </label>
          <input
            name="age"
            type="number"
            id="age"
            placeholder="Enter your age"
          />
          <label htmlFor="address">Address: </label>
          <input
            name="address"
            type="text"
            id="address"
            placeholder="Enter your address"
          />
          <label htmlFor="gender">Gender: </label>
          <select className="bg-white text-black" name="gender" id="gender">
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="nan">I will not tell</option>
          </select>
        </fieldset>
        <div>
          <label htmlFor="description">
            Tell me what you want to share with me:{" "}
          </label>
          <br />
          <textarea
            className="border text-white w-full p-3 rounded mt-2"
            name="description"
            id="description"
            placeholder="Enter your desire"
          ></textarea>
        </div>
        <button
          type="submit"
          className="hover:bg-blue-600 cursor-pointer mt-4 bg-blue-500 px-2 py-1 rounded-sm"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default App;
