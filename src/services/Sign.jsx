import * as Yup from "yup";
import Swal from "sweetalert2";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { Link, useNavigate } from "react-router-dom";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { useDispatch } from "react-redux";
import { setUser } from "../Redux/AuthSlice";
import { Logo } from "../assets";
import "@fontsource/lobster";

const Sign = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const Signschema = Yup.object().shape({
    email: Yup.string().email("Invalid email").required("email required"),
    password: Yup.string()
      .min(7, "password must be at least 7 characters")
      .required("password required"),
  });

  const handelsubmit = async (values) => {
    const auth = getAuth();

    try {
      const creatUser = await signInWithEmailAndPassword(
        auth,
        values.email,
        values.password
      );

      const user = creatUser.user;
      const token = await user.getIdToken();

      localStorage.setItem("token", token);

      dispatch(
        setUser({
          username: user.displayName,
          email: user.email,
          token,
        })
      );

      Swal.fire({
        title: "Welcome Back 👋",
        text: "Login Successful",
        icon: "success",
        background: "#1f2937",
        color: "#fff",
        confirmButtonColor: "#4db5ff",
        timer: 1500,
        showConfirmButton: false,
        toast: true,
        position: "bottom-end",
      }).then(() => {
        navigate("/");
      });
    } catch (error) {
      Swal.fire({
        title: "Login Failed",
        text: "Invalid email or password ❌",
        icon: "error",
        background: "#1f2937",
        color: "#fff",
        confirmButtonColor: "#4db5ff",
        timer: 1500,
        showConfirmButton: false,
        toast: true,
        position: "bottom-end",
      });
      console.log(error)
    }
    
  };

  return (
  <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4">

      <div className="w-full max-w-5xl grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT SIDE */}
        <div className="flex flex-col items-center justify-center text-center md:text-left">

          <img
            src={Logo}
            className="w-24 h-24 md:w-28 md:h-28 mb-4"
          />

          <h1 className="font-lobster text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
            Walaa <span className="text-[#4db5ff]">Mahmoud</span>
          </h1>

          <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm md:text-base">
            Welcome back to your online store
          </p>

        </div>

        {/* RIGHT SIDE */}
        <div className="w-full flex justify-center">

          <div className="w-full max-w-md bg-white/90 dark:bg-[#1e293b]
            backdrop-blur-md rounded-2xl p-6 md:p-8
            shadow-[0_10px_40px_rgba(77,181,255,0.15)]
            border border-gray-200 dark:border-gray-700">

            <h2 className="text-xl md:text-2xl font-bold text-center 
              text-gray-900 dark:text-white mb-6">
              Sign In
            </h2>

            <Formik
              initialValues={{ email: "", password: "" }}
              validationSchema={Signschema}
              onSubmit={handelsubmit}
            >
              {({ isSubmitting }) => (
                <Form className="space-y-5">

                  {/* EMAIL */}
                  <div>
                    <label className="text-sm text-[#4db5ff] font-medium">
                      Email
                    </label>

                    <Field
                      name="email"
                      type="email"
                      placeholder="Enter your email"
                      className="w-full mt-1 px-4 py-2 rounded-lg
                        bg-white dark:bg-gray-800
                        border border-gray-200 dark:border-gray-700
                        focus:border-[#4db5ff]
                        focus:ring-2 focus:ring-[#4db5ff]/20
                        outline-none"
                    />

                    <ErrorMessage
                      name="email"
                      component="div"
                      className="text-red-500 text-xs mt-1"
                    />
                  </div>

                  {/* PASSWORD */}
                  <div>
                    <label className="text-sm text-[#4db5ff] font-medium">
                      Password
                    </label>

                    <Field
                      name="password"
                      type="password"
                      placeholder="Enter your password"
                      className="w-full mt-1 px-4 py-2 rounded-lg
                        bg-white dark:bg-gray-800
                        border border-gray-200 dark:border-gray-700
                        focus:border-[#4db5ff]
                        focus:ring-2 focus:ring-[#4db5ff]/20
                        outline-none"
                    />

                    <ErrorMessage
                      name="password"
                      component="div"
                      className="text-red-500 text-xs mt-1"
                    />
                  </div>

                  {/* BUTTON */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-2 rounded-lg text-white font-semibold
                      bg-[#4db5ff] hover:bg-[#3aa0e6]
                      transition shadow-md"
                  >
                    {isSubmitting ? "Logging in..." : "Login"}
                  </button>

                  {/* LINK */}
                  <p className="text-center text-sm text-gray-600 dark:text-gray-400">
                    Don’t have an account?{" "}
                    <Link to="/register" className="text-[#4db5ff] font-semibold">
                      Sign up
                    </Link>
                  </p>

                </Form>
              )}
            </Formik>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Sign;