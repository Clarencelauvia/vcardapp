import { FaFacebook, FaTwitter, FaGoogle, FaLock, FaEnvelope, FaShieldAlt, FaEye } from "react-icons/fa";
import { RiVisaLine } from "react-icons/ri";
import { SiMastercard } from "react-icons/si";
import { Link } from "react-router-dom";

const Login = () => {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-blue-900 via-indigo-800 to-purple-900 flex items-center justify-center p-4">
      {/* Animation for the  Background  */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/3 w-60 h-60 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse delay-500"></div>
      </div>

      {/* element of floating card */}
      <div className="absolute top-10 left-10 opacity-10">
        <RiVisaLine size={100} className="text-white" />
      </div>
      <div className="absolute bottom-10 right-10 opacity-10">
        <SiMastercard size={100} className="text-white" />
      </div>

      <form className="relative z-10 w-full max-w-md">
        <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-white/20">
          {/*  Logo & Title */}
          <div className="flex flex-col items-center mb-8">
            <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl shadow-lg mb-4">
              <FaLock className="text-white text-2xl" />
            </div>
            <h1 className="text-white text-3xl font-bold tracking-tight">VCARD<span className="text-cyan-300">APP</span></h1>
            <p className="text-gray-300 text-sm mt-2">Secure Virtual Card Application</p>
          </div>

          {/* Email*/}
          <div className="mb-6">
            <label className="text-gray-300 text-sm font-medium mb-2 flex items-center">
              <FaEnvelope className="mr-2" /> Email Address
            </label>
            <div className="relative">
              <input 
                type="email" 
                placeholder="name@example.com"
                className="w-full bg-white/10 border border-white/20 rounded-xl py-3 px-4 pl-12 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-300"
                 
              />
              <FaEnvelope className="absolute left-4 top-3.5 text-gray-400" />
            </div>
          </div>

          {/* Password Input */}
          <div className="mb-8">
            <label className="text-gray-300 text-sm font-medium mb-2 flex items-center">
              <FaLock className="mr-2" /> Password
            </label>
            <div className="relative">
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full bg-white/10 border border-white/20 rounded-xl py-3 px-4 pl-12 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-300"
                 
              />
              <FaLock className="absolute left-4 top-3.5 text-gray-400" />
              <div className="absolute right-4 top-3.5">
                <FaEye className="text-cyan-400" />
              </div>
            </div>
            <div className="flex justify-end mt-2">
              <span className="text-xs text-gray-400">Must be at least 8 characters</span>
            </div>
          </div>

          {/* Login Button */}
          <button 
            type="submit"
            className="w-full bg-gradient-to-r from-cyan-500 cursor-pointer to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold py-3 px-4 rounded-xl shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-xl mb-6"
          >
            Login to Dashboard
          </button>

         
          <div className="flex items-center my-6">
            <div className="flex-1 h-px bg-white/20"></div>
            <div className="px-4 text-gray-400 text-sm">Or continue with</div>
            <div className="flex-1 h-px bg-white/20"></div>
          </div>

     {/* Favicons for social icons */}
          <div className="flex justify-center space-x-4 mb-8">
            <button 
              className="bg-white/10 hover:bg-white/20 border cursor-pointer border-white/20 p-3 rounded-xl text-white transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-lg flex items-center justify-center w-12 h-12"
              aria-label="Login with Google"
            >
              <FaGoogle size={20} />
            </button>
            <button 
              className="bg-white/10 hover:bg-white/20 border cursor-pointer border-white/20 p-3 rounded-xl text-white transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-lg flex items-center justify-center w-12 h-12"
              aria-label="Login with Facebook"
            >
              <FaFacebook size={20} />
            </button>
            <button 
              className="bg-white/10 hover:bg-white/20 cursor-pointer border border-white/20 p-3 rounded-xl text-white transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-lg flex items-center justify-center w-12 h-12"
              aria-label="Login with Twitter"
            >
              <FaTwitter size={20} />
            </button>
          </div>

          {/* Links to redirect either to create account or Forgot password */}
          <div className="flex justify-between text-sm">
           <Link to="/resetpass">
            <button 
              className="text-cyan-300 hover:text-cyan-200 transition-colors duration-300 flex items-center"
              type="button"
            >
              <span className="border-b border-dashed border-cyan-300/50 cursor-pointer">Forgot Password?</span>
            </button>
           </Link>
            <div className="text-gray-400">
              No Account? 
      <Link to="/register">
  <button
    className="text-cyan-300 hover:text-cyan-200 ml-1 transition-colors duration-300 font-semibold cursor-pointer"
    type="button"
  >
    Create Now
  </button>
    </Link>

            </div>
          </div>

          {/* Security design */}
          <div className="mt-8 pt-6 border-t border-white/10">
            <div className="flex items-center justify-center text-gray-400 text-xs">
              <FaShieldAlt className="mr-2" />
    <span> Secure Virtual Card App</span>
            </div>
          </div>

          
        </div>
      </form>

    </div>
  );
};

export default Login;