// import { useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import { addToCart, addToWishlist } from "../utils/cart";

// export default function Login() {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleLogin = (e) => {
//     e.preventDefault();

//     if (!email || !password) {
//       alert("Please enter email and password");
//       return;
//     }

//     const storedRegisteredUser = localStorage.getItem("registeredUser");

//     if (!storedRegisteredUser) {
//       alert("You are a new user. Please register first.");
//       navigate("/register", { state: location.state || {} });
//       return;
//     }

//     const registeredUser = JSON.parse(storedRegisteredUser);

//     const loginEmail = email.trim();
//     const loginPassword = password.trim();

//     if (
//       registeredUser.email.trim() !== loginEmail ||
//       registeredUser.password.trim() !== loginPassword
//     ) {
//       alert("Invalid login details or please register first.");
//       return;
//     }

//     const loggedInUser = {
//       name: registeredUser.name,
//       email: registeredUser.email,
//       mobile: registeredUser.mobile,
//     };

//     localStorage.setItem("user", JSON.stringify(loggedInUser));
//     alert("Login successful");

//     const action = location.state?.action;
//     const product = location.state?.product;
//     const from = location.state?.from || "/";

//     if (action === "addToCart" && product) {
//       addToCart(product);
//       navigate(from, { replace: true });
//       return;
//     }

//     if (action === "buyNow" && product) {
//       addToCart(product);
//       navigate("/payment", {
//         replace: true,
//         state: {
//           title: product.title,
//           price: product.price,
//           image: product.heroImage,
//           itemKey: product.slug,
//           fromCart: false,
//         },
//       });
//       return;
//     }

//     if (action === "wishlist" && product) {
//       addToWishlist(product);
//       navigate(from, { replace: true });
//       return;
//     }

//     navigate("/", { replace: true });
//   };

//   return (
//     <div className="flex min-h-screen items-start justify-center bg-gray-100 px-4 pt-6">
//       <form
//         onSubmit={handleLogin}
//         className="w-full max-w-md rounded-lg bg-white p-8 shadow-md"
//       >
//         <h2 className="mb-6 text-center text-2xl font-bold text-[#0f1535]">
//           Login
//         </h2>

//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           className="mb-4 w-full rounded border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           className="mb-4 w-full rounded border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
//         />

//         <button
//           type="submit"
//           className="mb-2 w-full rounded bg-red-500 py-3 text-white transition hover:bg-red-600"
//         >
//           Login
//         </button>

//         <button
//           type="button"
//           onClick={() => navigate("/register", { state: location.state })}
//           className="mb-2 w-full rounded border border-gray-300 py-3 text-[#0f1535] transition hover:bg-gray-50"
//         >
//           Go to Register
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
  Mail,
  Lock,
  Eye,
  EyeOff,
} from "lucide-react";
import { addToCart, addToWishlist } from "../utils/cart";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const loggedInUser = localStorage.getItem("user");
    if (loggedInUser && !location.state?.action) {
      navigate("/");
    }
  }, [navigate, location.state]);

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    const storedRegisteredUser = localStorage.getItem("registeredUser");

    if (!storedRegisteredUser) {
      alert("You are a new user. Please register first.");
      navigate("/register", { state: location.state || {} });
      return;
    }

    const registeredUser = JSON.parse(storedRegisteredUser);

    const loginEmail = email.trim();
    const loginPassword = password.trim();

    if (
      registeredUser.email.trim() !== loginEmail ||
      registeredUser.password.trim() !== loginPassword
    ) {
      alert("Invalid login details or please register first.");
      return;
    }

    const loggedInUser = {
      name: registeredUser.name,
      email: registeredUser.email,
      mobile: registeredUser.mobile,
    };

    localStorage.setItem("user", JSON.stringify(loggedInUser));
    window.dispatchEvent(new Event("authChanged"));

    if (rememberMe) {
      localStorage.setItem("rememberedEmail", loginEmail);
    } else {
      localStorage.removeItem("rememberedEmail");
    }

    alert("Login successful");

    const action = location.state?.action;
    const product = location.state?.product;
    const from = location.state?.from || "/";

    if (action === "addToCart" && product) {
      addToCart(product);
      navigate(from);
      return;
    }

    if (action === "buyNow" && product) {
      addToCart(product);
      navigate("/payment", {
        state: {
          title: product.title,
          price: product.price,
          image: product.heroImage,
          itemKey: product.slug,
          fromCart: false,
        },
      });
      return;
    }

    if (action === "wishlist" && product) {
      addToWishlist(product);
      navigate(from);
      return;
    }

    navigate("/");
  };

  useEffect(() => {
    const savedEmail = localStorage.getItem("rememberedEmail");
    if (savedEmail) {
      setEmail(savedEmail);
      setRememberMe(true);
    }
  }, []);

  return (
    <div className="mx-auto w-full max-w-[430px] rounded-[28px] bg-white px-6 py-8 shadow-[0_20px_60px_rgba(15,23,42,0.10)] sm:px-8 sm:py-10">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-red-500"
      >
        <ArrowLeft size={16} />
        Back
      </button>

      <h1 className="text-[28px] font-bold text-slate-900">
        Sign In
      </h1>

      <p className="mt-1 text-sm text-slate-500">
        Enter your details to access your account
      </p>

      <form onSubmit={handleLogin} className="mt-8 space-y-5">
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Email Address
          </label>
          <div className="flex h-12 items-center rounded-xl border border-slate-200 bg-[#f8fafc] px-4">
            <Mail size={18} className="text-slate-400" />
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-full w-full bg-transparent px-3 text-sm text-slate-800 outline-none placeholder:text-slate-400"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Password
          </label>
          <div className="flex h-12 items-center rounded-xl border border-slate-200 bg-[#f8fafc] px-4">
            <Lock size={18} className="text-slate-400" />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-full w-full bg-transparent px-3 text-sm text-slate-800 outline-none placeholder:text-slate-400"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="text-slate-400 transition hover:text-slate-600"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 text-sm">
          <label className="flex items-center gap-2 text-slate-500">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-red-500 focus:ring-red-500"
            />
            Remember me
          </label>

          <button
            type="button"
            className="font-semibold text-red-500 transition hover:text-red-600"
          >
            Forgot Password
          </button>
        </div>

        <button
          type="submit"
          className="flex h-12 w-full items-center justify-center rounded-xl bg-[#ff2d2d] text-sm font-bold text-white shadow-sm transition hover:bg-[#eb2525]"
        >
          Sign In
        </button>
      </form>

      <p className="mt-7 text-center text-sm text-slate-500">
        Don&apos;t have an account?{" "}
        <Link
          to="/register"
          state={location.state}
          className="font-semibold text-red-500 transition hover:text-red-600"
        >
          Sign Up
        </Link>
      </p>
    </div>
  );
}