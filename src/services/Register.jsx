import * as Yup from "yup";
import { getAuth, createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { Formik, Form, Field, ErrorMessage } from "formik";
import Swal from "sweetalert2";
import { Link, useNavigate } from "react-router-dom";
import { Logo } from "../assets";
import "@fontsource/lobster";

const Register = () => {
  const navigate = useNavigate();

  const RegisterSchema = Yup.object().shape({
    name: Yup.string().required("UserName is required"),
    email: Yup.string().email("Invalid email").required("email required"),
    password: Yup.string()
      .min(7, "password must be at least 7 characters")
      .required("password required"),
    repassword: Yup.string()
      .oneOf([Yup.ref("password")], "password must match")
      .required("confirm password required"),
  });

  const handelsubmit = async (values) => {
    const auth = getAuth();

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        values.email,
        values.password
      );

      await updateProfile(userCredential.user, {
        displayName: values.name,
      });

      Swal.fire({
        title: "Welcome 🎉",
        text: "Account created successfully",
        icon: "success",
        background: "#1f2937",
        color: "#fff",
        confirmButtonColor: "#4db5ff",
        timer: 1500,
        showConfirmButton: false,
        toast: true,
        position: "bottom-end",
      });

      setTimeout(() => {
        navigate("/sign");
      }, 1500);
    } catch (error) {
      Swal.fire({
        title: "Registration Failed",
        text: "Something went wrong ❌",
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
            Create your account and start shopping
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
              Sign Up
            </h2>

            <Formik
              initialValues={{
                name: "",
                email: "",
                password: "",
                repassword: "",
              }}
              validationSchema={RegisterSchema}
              onSubmit={handelsubmit}
            >
              {({ isSubmitting }) => (
                <Form className="space-y-5">

                  {/* NAME */}
                  <div>
                    <label className="text-sm text-[#4db5ff] font-medium">
                      Username
                    </label>

                    <Field
                      name="name"
                      type="text"
                      placeholder="Enter your name"
                      className="w-full mt-1 px-4 py-2 rounded-lg
                        bg-white dark:bg-gray-800
                        border border-gray-200 dark:border-gray-700
                        focus:border-[#4db5ff]
                        focus:ring-2 focus:ring-[#4db5ff]/20
                        outline-none"
                    />

                    <ErrorMessage
                      name="name"
                      component="div"
                      className="text-red-500 text-xs mt-1"
                    />
                  </div>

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

                  {/* CONFIRM PASSWORD */}
                  <div>
                    <label className="text-sm text-[#4db5ff] font-medium">
                      Confirm Password
                    </label>

                    <Field
                      name="repassword"
                      type="password"
                      placeholder="Confirm your password"
                      className="w-full mt-1 px-4 py-2 rounded-lg
                        bg-white dark:bg-gray-800
                        border border-gray-200 dark:border-gray-700
                        focus:border-[#4db5ff]
                        focus:ring-2 focus:ring-[#4db5ff]/20
                        outline-none"
                    />

                    <ErrorMessage
                      name="repassword"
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
                    {isSubmitting ? "Creating..." : "Create Account"}
                  </button>

                  {/* LINK */}
                  <p className="text-center text-sm text-gray-600 dark:text-gray-400">
                    Already have an account?{" "}
                    <Link to="/sign" className="text-[#4db5ff] font-semibold">
                      Sign in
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

export default Register;