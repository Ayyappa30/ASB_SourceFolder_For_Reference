import * as Yup from 'yup';

export const expenseDetailsValidationSchema = Yup.object({
  dateReceipt: Yup.string()
    .required('Date Receipt is required')
    .test(
      'not-empty',
      'Date Receipt must not be an empty string or null',
      value => value !== null && value.trim() !== ''
    ),
});