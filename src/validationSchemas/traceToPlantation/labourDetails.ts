import * as Yup from 'yup';

const optionalString = Yup.string().nullable().notRequired();
 const stringRequired = (message: string = 'This field is required') =>
  Yup.string().required(message);



export const labourSchema = Yup.object().shape({
  noOfLabour: optionalString,
  isLabourUsedOnthePlot: stringRequired(),
  labourDetails: Yup.array().of(
    Yup.object().shape({
      labourName: stringRequired('Labour Name is required'),
      gender: stringRequired('Gender is required'),
      countryOfOrigin: stringRequired('Country of Origin is required'),
      typeOfWork: stringRequired('Type of work is required'),
      typeOfLabour: stringRequired('Type of Labour is required'),
      statusOfWorkPermitAvailability: stringRequired('Status of work permit is required'),
    })
  ).when('isLabourUsedOnthePlot', {
    is: (val: string) => val?.toLowerCase() === 'yes',
    then: (schema) =>
      schema.min(1, 'At least one labour detail is required'),
    otherwise: (schema) => schema.max(0, 'Labour details must be empty'),
  }),
});

