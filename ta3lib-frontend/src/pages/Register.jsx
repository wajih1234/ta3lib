import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styless/Sign.css";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("https://ta3lib.onrender.com/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Registration failed");
      }

      // success → go login
      navigate("/login");

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="sign-container">
      <form className="sign-form" onSubmit={handleSubmit}>
        <h2>إنشاء حساب</h2>

        <input
          type="text"
          name="name"
          placeholder="الاسم"
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="البريد الإلكتروني"
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="كلمة المرور"
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "جاري التسجيل..." : "تسجيل"}
        </button>

        {error && <p className="error">{error}</p>}
      </form>
    </div>
  );
}

export default Register;