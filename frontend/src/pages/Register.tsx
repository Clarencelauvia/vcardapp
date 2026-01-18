import { RiVisaLine } from "react-icons/ri";
import { SiMastercard } from "react-icons/si";
import { Link } from "react-router-dom";
import { FaUser, FaLock, FaUserTag, FaEnvelope, FaCalendarAlt, FaEye, FaGlobe, FaMapMarkerAlt, FaShieldAlt  } from "react-icons/fa";
import countries from "../pages/countries.json";

type Country = {
  name: string,
  dial_code : string
}


const Register = () => {

    return(
        <div className="min-h-screen flex w-full bg-gradient-to-br from-blue-900 via-indigo-800
         to-purple-900 items-center justify-center p-4">
          {/* Animation for the background */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply fliter blur-3xl opacity-20 animate-pulse delay-1000 "> </div>
            <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-100"> </div>
            <div className="absolute top-1/2 left-1/3 w-60 h-60 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse delay-500"></div>
          </div>
          {/* elements of floating card */}
          <div className="absolute top-10 left-10 opacity-10">
            <RiVisaLine size={100} className="text-white" />
          </div>
          <div className="absolute bottom-5 right-10 opacity-10">
            <SiMastercard size={100} className="text-white" />
          </div>

          <form action="" className="relative z-10 w-full max-w-md">
            <div className="bg-gradient-to-br from-blue/30 to-white/5 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-white/20">
           {/* logo and title */}
           <div className="flex flex-col items-center mb-8">
            <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl shadow-lg nb-4">
            <FaLock className="text-white text-2xl"/>
            </div>
            <h1 className="text-white text-3xl font-bold tracking-tight">VCARD <span className="text-cyan-300">APP</span></h1>
            <p className="text-gray-300 text-sm mt-2">Secure Virtual Card Application</p>
          </div>
          {/* first div to place first name and last name together */}
       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           {/* First name */}
          <div className="mb-6">
            <label htmlFor="" className="text-gray-300 text-sm font-medium mb-2 flex items-center">
              <FaUser className="mr-2"/> First Name
            </label>
            <div className="relative">
              <input 
              type="text"
              placeholder="Enter First Name" 
              className=" w-full bg-white/10 border  border-white/20 rounded-sm py-1 px-2 pl-9 text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 focus:border-transparent transition-all duration-300"
              />
             <FaUser className="absolute left-4 top-2.5 text-gray-400"/>
            </div>

          </div>

          {/* Last Name */}
          <div className="mb-6">
                <label htmlFor="" className="text-gray-300 text-sm font-medium mb-2 flex items-center">
              <FaUserTag className="mr-2"/> Last Name
            </label>
            <div className="relative">
              <input 
              type="text"
              placeholder="Enter First Name" 
              className=" w-full bg-white/10 border  border-white/20 rounded-sm py-1 px-2 pl-9 text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 focus:border-transparent transition-all duration-300"
                   />
             <FaUserTag className="absolute left-4 top-2.5 text-gray-400"/>
            </div>
            

          </div>
       </div>

        {/* second div to place email and date of birth */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           {/* email*/}
          <div className="mb-6">
            <label htmlFor="" className="text-gray-300 text-sm font-medium mb-2 flex items-center ">
              <FaEnvelope className="mr-2"/> Email
            </label>
            <div className="relative">
              <input 
              type="text"
              placeholder="name@eg.com" 
              className=" w-full bg-white/10 border  border-white/20 rounded-sm py-1 px-2 pl-9 text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 focus:border-transparent transition-all duration-300"
                     />
             <FaEnvelope className="absolute left-4 top-2.5 text-gray-400"/>
            </div>

          </div>

          {/* date of birth */}
          <div className="mb-6">
                <label htmlFor="" className="text-gray-300 text-sm font-medium mb-2  flex items-center">
              <FaCalendarAlt className="mr-2"/> Date of Birth
            </label>
            <div className="relative">
              <input 
              type="date"
              placeholder="Date of Birth" 
              className=" w-full bg-white/10 border  border-white/20 rounded-sm py-1 px-2 pl-9 text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 focus:border-transparent transition-all duration-300"
              />
             <FaCalendarAlt className="absolute left-4 top-2.5 text-gray-400"/>
            </div>
            

          </div>
       </div>

       {/* third div to place password and confirm password */}
       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* enter password  */}
          <div className="mb-6">
            <label className="text-gray-300 text-sm font-medium mb-2 flex items-center">
              <FaLock className="mr-2" /> Password
            </label>
            <div className="relative">
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full bg-white/10 border border-white/20 rounded-sm py-1 px-2 pl-10 text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 focus:border-transparent transition-all duration-300"
                 
              />
              <FaLock className="absolute left-4 top-2.5 text-gray-400" />
              <div className="absolute right-4 top-2.5">
                <FaEye className="text-cyan-400" />
              </div>
            </div>
            <div className=" mt-1">
              <span className="text-[10px] text-gray-400">Must be at least 8 characters</span>
            </div>
          </div>
          {/* confirm password  */}
           <div className="mb-6">
            <label className="text-gray-300 text-sm font-medium mb-2 flex items-center">
              <FaLock className="mr-2" /> Confirm Password
            </label>
            <div className="relative">
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full bg-white/10 border border-white/20 rounded-sm py-1 px-2 pl-10 text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 focus:border-transparent transition-all duration-300"
                 
              />
              <FaLock className="absolute left-4 top-2.5 text-gray-400" />
              <div className="absolute right-4 top-2.5">
                <FaEye className="text-cyan-400" />
              </div>
            </div>
            
          </div>

       </div>

       {/* fourth div to place the phone and address */}
       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Enter phone */}
          <div className="mb-6">
                <label htmlFor="" className="text-gray-300 text-sm font-medium mb-2  flex items-center">
              <FaGlobe className="mr-2"/> Phone Number
            </label>
            <div className="  grid grid-cols-1 md:grid-cols-2 gap-2  ">
              {/* country code select */}
              <select className="w-11/12 text-xs bg-white/10 border  border-white/20 rounded-sm py-2 px-1 pl-3 text-white placeholder-gray-400 focus:outline-none focus:ring-1 ocus:ring-cyan-400 focus:border-transparent transition-all duration-300">
         {(countries as Country[]).map((country) => (
      <option 
        key={country.dial_code} 
        value={country.dial_code}
        data-name={country.name}
        title={`${country.name}`}
        className="bg-gray-800 text-white"
      >
        {/* {country.name} */}
         {country.dial_code}
      </option>
    ))}
    </select>
    {/* input for telephone number  */}
      <input       type="number"
              placeholder="Phone number" 
              min={0}
              className=" w-full text-xs bg-white/10 border border-white/20 rounded-sm py-2 px-1 pl-3 text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 focus:border-transparent transition-all duration-300"
              />

            </div>
            

          </div>

          {/* enter address  */}
          <div className="mb-6">
                <label htmlFor="" className="text-gray-300 text-sm font-medium mb-2  flex items-center">
              <FaMapMarkerAlt className="mr-2"/> Address
            </label>
            <div className="relative">
              <input 
              type="text"
              placeholder="Enter Address" 
              className=" w-full bg-white/10 border  border-white/20 rounded-sm py-1 px-2 pl-9 text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 focus:border-transparent transition-all duration-300"
              />
             <FaMapMarkerAlt className="absolute left-4 top-2.5 text-gray-400"/>
            </div>
            

          </div>
          


       </div>

          {/* Register Button */}
          
          <Link to={"/userdashboard"}>
          <button 
            type="submit"
            className="w-full bg-gradient-to-r  cursor-pointer from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold py-3 px-4 rounded-xl shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-xl mb-3"
          >
            Create User Account
          </button>
          </Link>
 <div className="flex items-center my-6">
            <div className="flex-1 h-px bg-white/20"></div>
            <div className="px-4 text-gray-400 text-sm">Or Already have an account?</div>
            <div className="flex-1 h-px bg-white/20"></div>
          </div>
            <div className="text-gray-400 text-sm">
              Have an account?
                   <Link to="/login">
  <button
    className="text-cyan-300 hover:text-cyan-200 ml-1 transition-colors duration-300 font-semibold cursor-pointer"
    type="button"
  >
    Login
  </button>
    </Link>

            </div>

               {/* Security Note */}
                      <div className="mt-5 pt-2 border-t border-white/10">
                        <div className="flex items-center justify-center text-gray-400 text-xs">
                          <FaShieldAlt className="mr-2" />
                <span> Secure Virtual Card App</span>
                        </div>
                      </div>








































            </div>
            
          </form>

        </div>

    );
}

export default Register;