import React from 'react'
import { companyProfile } from '../Data/Data';
import SelectOptions from './SelectOptions';
import InputField from './InputField';
import TextArea from './TextArea';


const CompanyForm = ({register,errors,setValue}) => {


    return (
        <>

                <div className='xsm:overflow-x-auto   xsm:grid-cols-1 grid gap-5'>
                    <div>
                        <div className='grid-cols-3 md:grid-cols-2 sm:grid-cols-1 xsm:grid-cols-1 mb-3 grid gap-3'>
                            {
                                companyProfile.map((fields, index) => {
                                    return (

                                        <div key={index} className={`flex flex-col`}>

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

                <div>
                    <TextArea  placeholder="A short information about your company" label="About Company" 
                      inputName="about" register={register} customClass="text-concreate" />

                </div>

        </>
    )
}

export default CompanyForm
