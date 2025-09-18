import * as Yup from 'yup';
import {
  addressDetailsSchema,
  otherDetailsSchema,
  personalDetailsSchema,
} from './farmerDetails';
import {farmSchema} from './farmDetails';
import {ffbSchema} from './ffbDetails';
import {labourSchema} from './labourDetails';

export const traceToPlantationSchema = Yup.object().shape({
  farmerDetails: Yup.object().shape({
    personalDetails: personalDetailsSchema,
    homeAddress: addressDetailsSchema,
    otherDetails: otherDetailsSchema,
  }),
  farmDetails: Yup.array().of(farmSchema),
  labourDetails: Yup.array().of(labourSchema),
  ffbDetails: Yup.array().of(ffbSchema),
});
