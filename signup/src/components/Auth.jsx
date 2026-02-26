import { useState } from "react";
import hero from "../assets/hero.png";
import google from "../assets/google.png";
import apple from "../assets/apple.png";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-max flex flex-col">
      {/* Main Section */}
      <div className="flex flex-1">
        {/* LEFT SIDE */}
        <div className="hidden md:flex w-1/2 relative">
          <img src={hero} alt="Hero" className="w-full h-full object-cover" />

          <div className="absolute inset-0 bg-orange-400/80 flex flex-col justify-center items-center text-white text-center px-10">
            <h1 className="text-4xl font-bold mb-4">Chuks Kitchen</h1>
            <p className="text-lg max-w-md">
              Your journey to delicious, authentic Nigerian meals starts here.
              Sign up or log in to order your favorites today!
            </p>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-full md:w-1/2 flex items-center justify-center bg-gray-100 px-6 py-12">
          <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-lg">
            <h2 className="text-2xl font-semibold text-center mb-6 text-gray-800">
              {isLogin ? "Login Your Account" : "Create Your Account"}
            </h2>

            <form className="space-y-4">
              {/* Email */}
              <div>
                <label className="text-sm text-gray-600">Email</label>
                <input
                  type="email"
                  placeholder="name@gmail.com"
                  className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              {/* Phone (Sign up only) */}
              {!isLogin && (
                <div>
                  <label className="text-sm text-gray-600">Phone number</label>
                  <input
                    type="text"
                    placeholder="8123340690"
                    className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
              )}

              {/* Password */}
              <div>
                <label className="text-sm text-gray-600">Password</label>
                <input
                  type="password"
                  placeholder="QWE123#"
                  className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              {/* Confirm Password (Sign up only) */}
              {!isLogin && (
                <div>
                  <label className="text-sm text-gray-600">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    placeholder="QWE123#"
                    className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
              )}

              {/* Terms (Sign up only) */}
              {!isLogin && (
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <input type="checkbox" />
                  <span>
                    I agree to the Terms & Conditions and Privacy Policy
                  </span>
                </div>
              )}

              {/* Button */}
              <button
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-lg transition duration-300 cursor-pointer"
              >
                Continue
              </button>
            </form>

            {/* Divider */}
            <div className="text-center my-4 text-gray-500 text-sm">
              Or continue with
            </div>

            {/* Social Buttons */}
            <div className="space-y-3">
              <button className="w-full border py-2 rounded-lg hover:bg-gray-100 flex items-center justify-center gap-3 cursor-pointer">
                <img src={google} alt="Google" className="w-5 h-5" />
                Continue with Google
              </button>

              <div className="space-y-3">
              <button className="w-full border py-2 rounded-lg hover:bg-gray-100 flex items-center justify-center gap-3 cursor-pointer">
                <img src={apple} alt="Apple" className="w-5 h-5"  />
                Continue with Apple
              </button>
            </div>
            </div>

            {/* Toggle */}
            <div className="text-center mt-6 text-sm text-gray-600">
              {isLogin ? (
                <>
                  Don't have an account?{" "}
                  <button
                    onClick={() => setIsLogin(false)}
                    className="text-orange-500 font-medium cursor-pointer"
                  >
                    Create an account
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{" "}
                  <button
                    onClick={() => setIsLogin(true)}
                    className="text-orange-500 font-medium cursor-pointer"
                  >
                    Sign In
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="bg-[#6b4226] text-white px-10 py-10">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-semibold mb-3">Chuks Kitchen</h3>
            <p className="text-sm text-gray-300/50">
              Bringing the authentic flavors of Nigerian home cooking to your
              table, with passion and care.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-1 text-sm text-gray-300/50">
              <li>Home</li>
              <li>Explore</li>
              <li>My Order</li>
              <li>Account</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Contact Us</h4>
            <p className="text-sm text-gray-300/50">+234 801 234 5678</p>
            <p className="text-sm text-gray-300/50">hello@chukskitchen.com</p>
            <p className="text-sm text-gray-300/50">123 Taste Blvd, Lagos, Nigeria</p>
          </div>

          <div>
            
            <ul className="space-y-1 text-sm text-gray-300/50">
              <li>Facebook</li>
              <li>Twitter</li>
              <li>LinkedIn</li>
              <li>Instagram</li>
            </ul>
          </div>
        </div>

        <div className="text-xs text-gray-300/50 mt-8">
          © 2020 Lift Media. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Auth;
