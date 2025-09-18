import * as Yup from 'yup';

const optionalString = Yup.string().nullable().notRequired();
const stringRequired = (message: string = 'This field is required') =>
  Yup.string().required(message);
export const ffbSchema = Yup.object().shape({
  farmID: optionalString,
  ffb: Yup.array().of(
    Yup.object().shape({
      ffbDeliveryDate: optionalString,
      ffbProductionVolume: optionalString,
      ffbReceiptFile: Yup.mixed().nullable().notRequired(),
    }),
  ),
});
