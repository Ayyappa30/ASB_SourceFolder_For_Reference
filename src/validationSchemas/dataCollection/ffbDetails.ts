import * as Yup from 'yup';

export const ffbDetailsValidationSchema = Yup.object({
  dataOfHarvest: Yup.string()
    .required('Date of Harvest is required')
    .test(
      'not-empty',
      'Date of Harvest must not be an empty string or null',
      value => value !== null && value.trim() !== '',
    ),
  ffbMt: Yup.string().required('FFB Mt is required'),
});
