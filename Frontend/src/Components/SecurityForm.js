// SecurityForm.jsx
import React from "react";
import { useForm } from "react-hook-form";
import { userDetail } from "../Pages/Dashboard/Team/Data"
import SelectOptions from './SelectOptions';
import InputField from './InputField';
import { useEffect } from "react";

const SecurityForm = ({ register, errors, setValue, }) => {


  
 

  return (


    <>
   
      <h2>Branding & Security</h2>

      <div className='xsm:overflow-x-auto   xsm:grid-cols-1 grid gap-5'>
        <div>
          <div className='grid-cols-3 md:grid-cols-2 sm:grid-cols-1 xsm:grid-cols-1 mb-3 grid gap-3'>
            {
              userDetail.map((fields, index) => {
                return (

                  index != 3 && <div key={index} className={`flex flex-col`}>

                    {fields.isSelect ?

                      (<SelectOptions field={fields} setValue={setValue} register={register}
                        errors={errors} />)
                      :
                      (<InputField fields={fields} errors={errors}
                        register={register} />
                      )
                    }
                  </div>
                )

              })}

          </div>
        </div>

      </div>
      </>

  
  );
};

export default SecurityForm;
