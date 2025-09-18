import * as Yup from 'yup';

export const fertilizerDetailsValidationSchema = Yup.object({
  dateDataCollected: Yup.string()
    .required('Date Data Collected is required')
    .test(
      'not-empty',
      'Date Data Collected must not be an empty string or null',
      value => value !== null && value.trim() !== ''
    ),
});