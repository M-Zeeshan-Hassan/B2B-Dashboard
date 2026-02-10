// RegistrationWrapper.jsx
import React, { useState } from "react";
import axios from "axios";
import CompanyForm from "./CompanyForm";
import LocationForm from "./LocationForm";
import SecurityForm from "./SecurityForm";
import simplifyLogo from "../Assets/simplify-title-logo.png"
import Button from './Button'
import { useNavigate } from 'react-router'
import { back, arrowClockwise, arrowLeft } from './Icons'
import { useForm } from 'react-hook-form';
import { useFetch } from '../Services/ApiService';
import NProgress from 'nprogress';
import 'nprogress/nprogress.css';





const RegistrationWrapper = () => {

  const [currentStep, setCurrentStep] = useState(1);

   const { postFetch } = useFetch("http://localhost:8000/api/signup");
    
      const navigate = useNavigate();

  const steps = [
    { id: 1, label: "Company" },
    { id: 2, label: "Locations" },
    { id: 3, label: "Branding & Security" },
    { id: 4, label: "Finish" },
  ];

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting, isDirty },
    reset,
    setValue,
    watch,trigger

  } = useForm();



  async function onSubmit(data) {

    console.log(data);

    try {
      NProgress.start();
      const response =  await postFetch(data);
      console.log(data);
      if (response?.message === "Success") {
            setCurrentStep(currentStep + 1);
           reset();
         }
   
       } catch (error) {
         console.error('Error in form submission:', error.message);
       } finally {
         NProgress.done();
       }

  }

  const nextStep = async () => {
  const valid = await trigger();
  if (valid && currentStep < 4) {
    setCurrentStep(currentStep + 1);
  }
};


  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  return (
    <>

      <div>
        <div className="max-w-[1200px] mx-auto">
          <nav className="w-full bg-transparent py-[35px] flex items-center justify-between border-b border-searchIcon cursor-pointer">

            <div className="logo-text flex items-center gap-3">
              <img style={{ width: "20px", backgroundColor: "transparent" }} src={simplifyLogo} alt="smiels-logo" />

              <span className='text-concreate font-semibold text-2xl sm:hidden'> SIMPLIFY  </span>
            </div>
            <ul className="flex items-center gap-8">
              {steps.map((step) => (
                <li key={step.id} className="flex gap-2 items-center">

                  <div
                    className={`w-4 h-4 text-xs rounded-full flex items-center justify-center
                        ${step.id === currentStep
                        ? "bg-concreate text-white"
                        : "bg-searchIcon text-white"
                      }`}
                  >
                    {step.id}
                  </div>
                  <span
                    className={`text-sm ${step.id === currentStep ? "text-concreate font-semibold" : "text-textColor3"
                      }`}

                  >
                    {step.label}
                  </span>
                </li>

              ))}
            </ul>
          </nav>
          <div className="mt-10 px-4">
            <div className="mb-10">
              <span className="text-sm text-textColor3 font-medium"> Welcome Back </span>
              <p className="text-concreate"> Let's complete your registration first, please provide your information.</p>
            </div>


            <form onSubmit={handleSubmit(onSubmit)}>
            {currentStep === 1 && (
              <CompanyForm
                register={register}
                errors={errors}
                setValue={setValue}
              />
            )}


            {currentStep === 2 && (
              <LocationForm
                register={register}
                errors={errors}
                setValue={setValue}
                watch={watch}
              />
            )}

            {currentStep === 3 && (
              <SecurityForm
                register={register}
                errors={errors}
                setValue={setValue}
              />
            )}

            {currentStep === 4 && (
              <>
              <p className="text-xl text-green-600 font-semibold">
                ✔ All steps completed —  Signup Finished!
              </p>
               <div className="flex flex-col items-start mt-10">
                <p className="text-green-600 font-medium text-base mb-6">
                  ✅  To Setup a New Password, please check your email.
                </p>
                <Button
                  label={"Back to Login"}
                  onClick={() => navigate("/login")}
                  icon={arrowClockwise}
                  className="xsm:w-full tracking-wide border border-searchIcon flex font-semibold bg-white text-textColor2"
                />
              </div>
              </>
            )}

            


            <div className='pb-5 pt-5 mt-5'>
              <div className='flex justify-between button'>

              
              { currentStep != 4 &&   <Button
                  type="button" label="Back" onClick={prevStep}
                  icon={arrowLeft}
                  className={` flex  border border-searchIcon bg-white text-textColor2
                  ${currentStep === 1 && "opacity-50 pointer-events-none"}`}
                /> }

                <div className='flex button  gap-2.5'>
                  { currentStep !=4 &&
                  <Button
                    type="reset" label="Reset"
                    icon={arrowClockwise} className={` flex   border border-searchIcon
                       bg-white text-textColor2`} onClick={() => reset()}
                  />
                  }
                  {currentStep < 3  ? (


                    <Button
                      type="button"
                      label="Next - locations"
                      onClick={nextStep}
                      className="inner-btn bg-textColor text-white"
                    />) : currentStep == 3 && (
                    <Button
                    
                         type="submit" label="Finish" 
                      className="inner-btn bg-textColor text-white"
                    />
                  )}
                </div>
                

              </div>
            </div>

            </form>

          </div>
        </div>
      </div>


    </>
  );
};

export default RegistrationWrapper;
