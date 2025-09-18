import * as Yup from 'yup';



 const stringRequired = (message: string = 'This field is required') =>
  Yup.string().required(message);
 
  const optionalString = Yup.string().nullable().notRequired();

export const personalDetailsSchema = Yup.object().shape({
  farmerId: optionalString,
  // farmerName: optionalString,
  // nationalIdentificationNumber: Yup.string()
  // .required('NRIC is required')
  // .matches(malaysianNRICRegex, 'Invalid Malaysian NRIC format (e.g., 800101-14-1234)'),
  // gender: optionalString,
  // contactNumber: Yup.string()
  //   .matches(malaysianPhoneRegex, 'Invalid Malaysian mobile number (e.g., 0123456789)')
  //   .required('Contact number is required'),
  contactName: optionalString,
});


export const addressDetailsSchema = Yup.object().shape({
   building: optionalString,
      street: optionalString,
      line1: optionalString,
      line2: optionalString,
      cityTownId: optionalString,
      districtId: optionalString,
      pincode: optionalString,
      stateId: optionalString,
});


export const otherDetailsSchema = Yup.object().shape({
  statusOfIndividual: Yup.string()
    .required('Status of individual is required'),
    
  statusOfIndividualOthers: Yup.string().when('statusOfIndividual', {
    is: 'others',
    then: (schema) =>
      schema.required('Please specify status when "Other" is selected'),
    otherwise: (schema) => schema.nullable(), // or optionalString
  }),

  paymentBasis: optionalString,
});

