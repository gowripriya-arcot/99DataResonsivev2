// import { useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";

// export default function Register() {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [mobile, setMobile] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");

//   const handleRegister = (e) => {
//     e.preventDefault();

//     if (!name || !email || !mobile || !password || !confirmPassword) {
//       alert("Please fill all fields");
//       return;
//     }

//     if (password !== confirmPassword) {
//       alert("Passwords do not match");
//       return;
//     }

//     const registeredUser = {
//       name,
//       email,
//       mobile,
//       password,
//     };

//     localStorage.setItem("registeredUser", JSON.stringify(registeredUser));

//     alert("Registration successful. Please login now.");

//     navigate("/login", {
//       replace: true,
//       state: location.state || {},
//     });
//   };

//   return (
//     <div className="flex min-h-screen items-start justify-center bg-gray-100 px-4 pt-6">
//       <form
//         onSubmit={handleRegister}
//         className="w-full max-w-md rounded-lg bg-white p-8 shadow-md"
//       >
//         <h2 className="mb-6 text-center text-2xl font-bold text-[#0f1535]">
//           Register
//         </h2>

//         <input
//           type="text"
//           placeholder="Full Name"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           className="mb-4 w-full rounded border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
//         />

//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           className="mb-4 w-full rounded border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
//         />

//         <input
//           type="text"
//           placeholder="Mobile Number"
//           value={mobile}
//           onChange={(e) => setMobile(e.target.value)}
//           className="mb-4 w-full rounded border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           className="mb-4 w-full rounded border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
//         />

//         <input
//           type="password"
//           placeholder="Confirm Password"
//           value={confirmPassword}
//           onChange={(e) => setConfirmPassword(e.target.value)}
//           className="mb-4 w-full rounded border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
//         />

//         <button
//           type="submit"
//           className="mb-2 w-full rounded bg-red-500 py-3 text-white transition hover:bg-red-600"
//         >
//           Register
//         </button>

//         <button
//           type="button"
//           onClick={() => navigate("/login", { state: location.state })}
//           className="mb-2 w-full rounded border border-gray-300 py-3 text-[#0f1535] transition hover:bg-gray-50"
//         >
//           Go to Login
//         </button>

//         <button
//           type="button"
//           onClick={() => navigate("/")}
//           className="w-full rounded border border-gray-300 py-3 text-[#0f1535] transition hover:bg-gray-50"
//         >
//           Back to Home
//         </button>
//       </form>
//     </div>
//   );
// }







import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
} from "lucide-react";

export default function Register() {
  const navigate = useNavigate();
  const location = useLocation();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    const loggedInUser = localStorage.getItem("user");
    if (loggedInUser && !location.state?.action) {
      navigate("/");
    }
  }, [navigate, location.state]);

  const handleRegister = (e) => {
    e.preventDefault();

    if (!name || !email || !mobile || !password || !confirmPassword) {
      alert("Please fill all fields");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const registeredUser = {
      name: name.trim(),
      email: email.trim(),
      mobile: mobile.trim(),
      password: password.trim(),
    };

    localStorage.setItem("registeredUser", JSON.stringify(registeredUser));

    alert("Registration successful. Please login now.");

    navigate("/login", {
      state: location.state || {},
    });
  };

  return (
    <div className="min-h-screen bg-[#eef2f6] px-4 py-4">
  <div className="mx-auto max-w-[1100px]">
    
    <div className="mx-auto w-full max-w-[340px] rounded-[24px] bg-white px-4 py-5 shadow-md">

      {/* BACK */}
      <button
        onClick={() => navigate(-1)}
        className="mb-3 flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-red-500"
      >
        <ArrowLeft size={14} />
        Back
      </button>

      {/* TITLE */}
      <h1 className="text-[22px] font-bold text-slate-900">
        Create Account
      </h1>

      <p className="mt-1 text-xs text-slate-500">
        Create your account to continue
      </p>

      {/* FORM */}
      <form onSubmit={handleRegister} className="mt-4 space-y-3">

        {/* Name */}
        <div>
          <label className="text-xs font-semibold text-slate-700">
            Full Name
          </label>
          <div className="flex h-10 items-center rounded-lg border bg-[#f8fafc] px-3 mt-1">
            <User size={14} className="text-slate-400" />
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter name"
              className="w-full bg-transparent px-2 text-xs outline-none"
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="text-xs font-semibold text-slate-700">
            Email
          </label>
          <div className="flex h-10 items-center rounded-lg border bg-[#f8fafc] px-3 mt-1">
            <Mail size={14} className="text-slate-400" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email"
              className="w-full bg-transparent px-2 text-xs outline-none"
            />
          </div>
        </div>

        {/* Phone */}
        <div>
          <label className="text-xs font-semibold text-slate-700">
            Phone
          </label>
          <div className="flex h-10 items-center rounded-lg border bg-[#f8fafc] px-3 mt-1">
            <Phone size={14} className="text-slate-400" />
            <input
              type="text"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="Enter phone"
              className="w-full bg-transparent px-2 text-xs outline-none"
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label className="text-xs font-semibold text-slate-700">
            Password
          </label>
          <div className="flex h-10 items-center rounded-lg border bg-[#f8fafc] px-3 mt-1">
            <Lock size={14} className="text-slate-400" />
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full bg-transparent px-2 text-xs outline-none"
            />
            <button type="button" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
            </button>
          </div>
        </div>

        {/* Confirm Password */}
        <div>
          <label className="text-xs font-semibold text-slate-700">
            Confirm Password
          </label>
          <div className="flex h-10 items-center rounded-lg border bg-[#f8fafc] px-3 mt-1">
            <Lock size={14} className="text-slate-400" />
            <input
              type={showConfirmPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm"
              className="w-full bg-transparent px-2 text-xs outline-none"
            />
            <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
              {showConfirmPassword ? <EyeOff size={14} /> : <Eye size={14} />}
            </button>
          </div>
        </div>

        {/* BUTTON */}
        <button className="h-10 w-full rounded-lg bg-red-500 text-xs font-bold text-white hover:bg-red-600">
          Create Account
        </button>
      </form>

      {/* FOOTER */}
      <p className="mt-4 text-center text-xs text-slate-500">
        Already have an account?{" "}
        <Link to="/login" className="text-red-500 font-semibold">
          Sign In
        </Link>
      </p>
    </div>
  </div>
</div>

  );
}