import * as Yup from 'yup';

// const malaysianPhoneRegex = /^01\d\d{8}$/
const malaysianPhoneRegex = /^01\d{8,9}$/;
const stringRequired = (message: string = 'This field is required') =>
  Yup.string().required(message);
const optionalString = Yup.string().nullable().notRequired();

export const managementDetailsSchema = Yup.object().shape({
  typeofFarmManagement: stringRequired(),
  managerName: optionalString,
  managerContactNumber: Yup.string()
    .nullable()
    .notRequired()
    .test(
      'is-valid-phone-or-empty',
      'Invalid Malaysian mobile number (must be 10 or 11 digits, e.g., 0123456789)',
      value => !value || malaysianPhoneRegex.test(value),
    ),

  trusteeName: optionalString,
  trusteeContactNumber: Yup.string()
    .nullable()
    .notRequired()
    .test(
      'is-valid-phone-or-empty',
      'Invalid Malaysian mobile number (must be 10 or 11 digits, e.g., 0123456789)',
      value => !value || malaysianPhoneRegex.test(value),
    ),
});

export const ownershipDetailsSchema = Yup.object().shape({
  farmOwnership: optionalString,
  typeOfOwnership: optionalString,
  landOwnersName: Yup.array().of(
    Yup.object().shape({
      landOwnerName: optionalString,
      landDivision: optionalString,
    }),
  ),
  landTitleDocuments: Yup.array().of(optionalString),
  supportingDocuments: Yup.array().of(optionalString),
  proofOfland: optionalString,
});

export const farmInfoSchema = Yup.object().shape({
  lotNumber: optionalString,
  farmAddress: Yup.object().shape({
    building: optionalString,
    street: stringRequired(),
    line1: optionalString,
    line2: optionalString,
    cityTownId: stringRequired(),
    districtId: stringRequired(),
    pincode: optionalString,
    stateId: stringRequired(),
  }),
  farm1Group: optionalString,
  collectionCenterName: stringRequired(),
  collectionCenterId: optionalString,
  doThisFamerStillSuppliestheCollectionCenter: stringRequired(),
  landTitleArea: optionalString,
  registeredArea: optionalString,
  statusOfLandUseInLandTitle: optionalString,
  yearOfRegistered: optionalString,
  entranceCoOrdinateLatitude: optionalString,
  entranceCoOrdinateLongitude: optionalString,
  kmlshapeFileAvailability: optionalString,
  firstYearPlanting: optionalString,// newly added
  firstYearLandDevelopment: optionalString,
  previousPlanting: optionalString,
  historyUseOfFire: optionalString,
  firstYearOfPlantedOilPalm: optionalString,
  historyUseOfBannedChemical: optionalString,
  typeOfChemicalUsed: optionalString,
  topography: optionalString,
  typeOfSoilDesktopAssesment: optionalString,
  typeOfSoilFieldAssessment: optionalString,
  hcvStatus: optionalString,
  typeOfHcv: Yup.string().when('HCVStatus', {
    is: 'yes',
    then: schema => schema.required('HCV Type is required'),
    otherwise: schema => schema.nullable(), // or optionalString
  }),
  status: optionalString,
  remarks: optionalString,
  documentStatus: optionalString,
});

export const certificationDetailsSchema = Yup.object().shape({
  mpobLicenseStatus: optionalString,
  mspoCertificationStatus: optionalString,
  rspoCertificationStatus: optionalString,
  mpobRegisteredName: Yup.string().when('mpobLicenseStatus', {
    is: 'yes',
    then: schema => schema.required('MPOB Registered Name is required'),
    otherwise: schema => schema.nullable(), // or optionalString
  }),
  mpobLicenseNumber: Yup.string().when('mpobLicenseStatus', {
    is: 'yes',
    then: schema => schema.required('MPOB License Number is required'),
    otherwise: schema => schema.nullable(), // or optionalString
  }),
  mpobExpiryDate: Yup.string().when('mpobLicenseStatus', {
    is: 'yes',
    then: schema => schema.required('MPOB License Expiry Date is required'),
    otherwise: schema => schema.nullable(), // or optionalString
  }),
  mspoRegisteredName: Yup.string().when('mspoCertificationStatus', {
    is: 'yes',
    then: schema => schema.required('MSPO Spoc Area is required'),
    otherwise: schema => schema.nullable(), // or optionalString
  }),
  mspoCertificationNumber: Yup.string().when('mspoCertificationStatus', {
    is: 'yes',
    then: schema => schema.required('MSPO Certification Number is required'),
    otherwise: schema => schema.nullable(), // or optionalString
  }),
  mspoExpiryDate: Yup.string().when('mspoCertificationStatus', {
    is: 'yes',
    then: schema => schema.required('MSPO License Expiry Date is required'),
    otherwise: schema => schema.nullable(), // or optionalString
  }),
  rspoRegisteredName: Yup.string().when('rspoCertificationStatus', {
    is: 'yes',
    then: schema => schema.required('RSPO Registered Name is required'),
    otherwise: schema => schema.nullable(), // or optionalString
  }),
  rspoLicenseNumber: Yup.string().when('rspoCertificationStatus', {
    is: 'yes',
    then: schema => schema.required('RSPO Certification Number is required'),
    otherwise: schema => schema.nullable(), // or optionalString
  }),
  rspoExpiryDate: Yup.string().when('rspoCertificationStatus', {
    is: 'yes',
    then: schema => schema.required('RSPO License Expiry Date is required'),
    otherwise: schema => schema.nullable(), // or optionalString
  }),
});

export const farmSchema = Yup.object().shape({
  farmID: optionalString,
  managementDetails: managementDetailsSchema,
  ownershipDetails: ownershipDetailsSchema,
  farm: farmInfoSchema,
  certificationDetails: certificationDetailsSchema,
});
