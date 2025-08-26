import React from 'react'
import  { useState,useContext } from 'react'
import AuthLayout from '../../component/Layouts/AuthLayout'
import Input from '../../component/Inputs/Input'
import { Link, useNavigate } from 'react-router-dom'
import { validateEmail } from '../../utilis/helper'
import ProfilePhotoSelector from '../../component/Inputs/ProfilePhotoSelector'  
import { UserContext } from '../../context/userContext'
import uploadImage from '../../utilis/uploadImage'
import axiosInstance from '../../utilis/axiosInstance'
import { API_PATHS } from '../../utilis/apiPaths'

const SignUp = () => {
  const [profilePic, setProfilePic] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState(""); 
  const [error, setError] = useState(null);
  
  const {updateUser} = useContext(UserContext);

  const navigate = useNavigate();

  const handleSignUp = async (e) => {
  e.preventDefault();
  let profileImageUrl = "";

  if (!fullName) {
    setError("Please enter your full name");
    return;
  }
  if (!validateEmail(email)) {
    setError("Please enter a valid email address");
    return;
  }
  if (!password) {
    setError("Please enter a password");
    return;
  }
  if (password.length < 8) {
    setError("Password must be at least 8 characters long");
    return;
  }
  setError(null);

  try {
    // upload image if provided
    if (profilePic) {
      const imgUploadRes = await uploadImage(profilePic);
      profileImageUrl = imgUploadRes?.imageUrl || "";
    }

    const response = await axiosInstance.post(API_PATHS.AUTH.REGISTER, {
      fullName,
      email,
      password,
      profileImageUrl,
    });

    const { token, user } = response.data;

    if (token) {
      localStorage.setItem("token", token);
      updateUser(user);
      navigate("/dashboard");
    }
  } catch (error) {
    if (error.response && error.response.data.message) {
      setError(error.response.data.message);
    } else {
      setError("Something went wrong, try again.");
    }
  }
};


  return (
    <AuthLayout>
      <div className = "lg:w-[100%] h-auto md:h-full mt-5 flex flex-col justify-center ">
        <h3 className = "text-xl font-semibold text-black">Create an Account</h3>
        <p className = "text-xs text-slate-700 mt-[5px] mb-6"> Join us today by entering your details below</p>

        <form onSubmit={handleSignUp}>
          <ProfilePhotoSelector 
                image = {profilePic} setImage = {setProfilePic} 
          />
          <div className="grid grid-cols-1 gap-4">
              <Input
                value={fullName}
                onChange={({target}) => setFullName(target.value)}
                label="Full Name"
                placeholder="John Doe"
                type="text"
              />

              <Input
                  value={email}
                  onChange={({target}) => setEmail(target.value)}
                  label="Email Address"
                  placeholder="example@gmail.com"
                  type = "text"
              />

              <Input
                value={password}
                onChange={({target}) => setPassword(target.value)}
                label="Password"
                placeholder="Min 8 Characters"
                type="password"
              /> 
          </div>
          {error && (
            <p className="text-red-500 text-xs pb-2.5">{error}</p>
          )}
          
          <button type="submit" className="btn-primary">
            SIGN UP
          </button>

          <p className="text-[13px] text-slate-800 mt-3">
            Already have an account?{" "}
            <Link className="font-medium text-primary underline" to="/login">
              Login
            </Link>
          </p>
        </form>
      </div>
    </AuthLayout>
  )
}

export default SignUp
