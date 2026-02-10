import React from 'react'
import { location1, location2 } from '../Pages/Dashboard/Sale/Data';
import FormInput from './FormInput';

const LocationForm = ({register,errors,setValue,watch}) => {

    const setAddress = (event) => {

    const value = event.target.checked;

    if (value) {
      setValue("shipCity", watch("billCity"));
      setValue("shipState", watch("billState"));
      setValue("shipCountry", watch("billCountry"));
      setValue("shipZipCode", watch("billZipCode"));
      setValue("shipAddress1", watch("billAddress1"));
      setValue("shipAddress2", watch("billAddress2"));
    }
  }

  return (
    <>

       <div className=' grid-cols-2 sm:grid-cols-1 xsm:grid-cols-1 location mb-5 grid gap-5'>
                        {location1.map((field, index) => {
                            return (
                                <div key={index} className=''>
                                    <div className='mb-2.5 flex justify-between items-center'>
                                        <p className='text-heading font-semibold'> {field.title} </p>
                                        {index === 1 &&
                                            (<div className='flex gap-1'>
                                                <input type="checkbox" className='border-0' onChange={setAddress} />
                                                <span> Same as Bill To Address   </span>
                                            </div>)}
                                    </div >



                                    <FormInput
                                        register={register} errors={errors} fieldData={field.address} className={'mb-2.5'}
                                    />

                                    {
                                        location2.map((field2, index2) => {
                                            return (
                                                index === index2 && (

                                                    <div key={index2} className=' grid-cols-2 sm:grid-cols-1 xsm:grid-cols-1  grid gap-2.5'>
                                                        <FormInput
                                                            register={register} setValue={setValue} errors={errors} fieldData={field2.address} className={'mb-2.5'}
                                                        />

                                                    </div>))
                                        })}
                                </div>
                            )
                        })}
                    </div>


    
    
    
    </>
  )
}

export default LocationForm
