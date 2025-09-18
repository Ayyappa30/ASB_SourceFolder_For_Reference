// core

export interface PersonalDetailsType {
  farmerId: string;
  // nationalIdentificationNumber: string;
  contactName: string;
  status: string;
}

export interface AddressDetailsType {
  building: string;
  street: string;
  line1?: string;
  line2?: string;
  cityTownId: string;
  districtId: string;
  pincode?: string;
  stateId: string;
}

export interface PersonalDetailsErrorType {
  nationalIdentificationNumber: string;
}

export interface AddressDetailsErrorType {
  building: string;
  street: string;
  city: string;
  district: string;
  state: string;
}

export interface OtherDetailsType {
  statusOfIndividual: string;
  statusOfIndividualOthers: string;
  paymentBasis: string;
}

export interface OtherDetailsErrorType {
  statusOfIndividual: string;
  statusOfIndividualOthers: string;
  paymentBasis: string;
}

export interface ManagementDetailsType {
  typeofFarmManagement: string;
  managerName: string;
  managerContactNumber: string;
  trusteeName: string;
  trusteeContactNumber: string;
}

export interface ManagementDetailsErrorType {
  supplyTheirFFB: string;
  typeOfManagement: string;
  managerName: string;
  managersContactNumber: string;
  trusteeName: string;
  trusteesContactNumber: string;
  farmGroup: string;
  farmNumber: string;
}

export interface FarmAddressType {
  lotNo: string;
  farmAddressStreet: string;
  farmAddressCity: string;
  farmAddressDistrict: string;
  farmAddressstate: string;
  farmId: string;
}

export interface FarmAddressErrorType {
  lotNo: string;
  farmAddressStreet: string;
  farmAddressCity: string;
  farmAddressDistrict: string;
  farmAddressstate: string;
  farmId: string;
}

export interface OwnershipDetailsType {
  landOwnerDetails: {
    landOwnerName: string;
    landDivision: string;
  }[];

  isFarmerClaimTheOwnership: string | boolean;
  typeOfOwnership: string;
  doesFarmerHaveClearProofOfOwnership: string | boolean;
}

export interface OwnershipDetailsErrorType {
  farmOwnership: string;
  typeOfOwnership: string;
  landOwnersName: { landOwnerName: string; landDivision: string }[];
  landTitleDocuments: string;
  supportingDocuments: string;
  proofOfland: string;
}

export interface FarmDetailType {
  landTitleArea: string;
  registeredArea: string;
  statusOfLandUse: string;
  dateOfRegistered: string;
  entranceCoordinateslatitude: string;
  entranceCoordinateslongitude: string;
  shapefileAvailability: string;
  firstYearPlanting: string;
  previousPlanting: string;
  yearOfPlantedOilPalm: string;
  historyUseOfFire: string;
  historyUseOfBannedChemicals: string;
  typeOfChemical: string;
  generalTopography: string;
  soilTypeDesktopAssessment: string;
  soilTypeFieldAssessment: string;
  HCVStatus: string;
  HCVType: string;
  farmGroup: string;
}

export interface FarmDetailErrorType {
  landTitleArea: string;
  registeredArea: string;
  statusOfLandUse: string;
  dateOfRegistered: string;
  entranceCoordinateslatitude: string;
  entranceCoordinateslongitude: string;
  shapefileAvailability: string;
  firstYearPlanting: string;
  previousPlanting: string;
  yearOfPlantedOilPalm: string;
  historyUseOfFire: string;
  historyUseOfBannedChemicals: string;
  typeOfChemical: string;
  generalTopography: string;
  soilTypeDesktopAssessment: string;
  soilTypeFieldAssessment: string;
  HCVStatus: string;
  HCVType: string;
  farmGroup: string;
  collectionCenterName: string;
  collectionCenterID: string;
  supplyTheirFFB: string;
  firstYearLandDevelopment: string;
}

export interface CertificationDetailsType {
  mpobLicenseStatus: string;
  mpobRegisteredName: string;
  mpobLicenseNumber: string | number;
  mpobExpiryDate: string;
  mspoCertificationStatus: string;
  mspoSocArea: string;
  mspoCertificationNumber: string | number;
  mspoRegisteredName: string;
  mspoExpiryDate: string;
  rspoCertificationStatus: string;
  rspoRegisteredName: string;
  rspoLicenseNumber: string | number;
  rspoExpiryDate: string;
  activeStatus: boolean;
}

export interface CertificationDetailsErrorType {
  MPOBLicenseStatus: string;
  MSPOLicenseStatus: string;
  RSPOLicenseStatus: string;
  MPOBRegisteredName: string;
  MPOBLicenseNumber: string;
  MPOBLicenseExpiryDate: string;
  MSPORegisteredName: string;
  MSPOLicenseNumber: string;
  MSPOLicenseExpiryDate: string;
  RSPORegisteredName: string;
  RSPOLicenseNumber: string;
  RSPOLicenseExpiryDate: string;
}

export interface LabourDetailsType {
  farmID: string;
  farmIDFromBE: string | null;
  isLabourUsedOnthePlot: string;
  noOfLabour: string;
  labourDetails: {
    labourName: string;
    gender: string;
    countryOfOrigin: string;
    typeOfWork: string;
    typeOfLabour: string;
    statusOfWorkPermitAvailability: string;
  }[];
}

export interface LabourDetailsErrorType {
  //  farmID: string;
  isLabourUsedOnthePlot: string;
  noOfLabour: string;
  labourDetails: {
    labourName: string;
    gender: string;
    countryOfOrigin: string;
    typeOfWork: string;
    typeOfLabour: string;
    statusOfWorkPermitAvailability: string;
  }[];
}
export interface FfbType {
  ffpDeliveryDate: string;
  ffpProductionVolume: string;
  status?: string;
}
export interface FFBDetailsType {
  farmID: string;
  farmIDFromBE: string | null;
  entries: FfbType[];
}

export interface FFbErrorType {
  ffpDeliveryDate: string;
  ffpProductionVolume: string;
  status?: string;
}
export interface FFBDetailsErrorType {
  // farmID:string;
  entries: FFbErrorType[];
}

export interface FarmDataType {
  lotNumber: string;
  farmAddress: {
    building: string;
    street: string;
    cityTownId: string;
    districtId: string;
    stateId: string;
    districtName?: string;
    stateName?: string;
  };
  farm1Group: string;
  collectionCenterName: string;
  collectionCenterId: string;
  doThisFamerStillSuppliestheCollectionCenter: string;
  landTitleArea: string;
  registeredArea: string;
  statusOfLandUseInLandTitle: string;
  yearOfRegistered: string;
  entranceCoOrdinateLatitude: string;
  entranceCoOrdinateLongitude: string;
  kmlshapeFileAvailability: string;
  firstYearPlanting: string;
  firstYearLandDevelopment: string;
  previousPlanting: string;
  historyUseOfFire: string;
  firstYearOfPlantedOilPalm: string;
  historyUseOfBannedChemical: string;
  typeOfChemicalUsed: string;
  topography: string;
  typeOfSoilDesktopAssesment: string;
  typeOfSoilFieldAssessment: string;
  hcvStatus: string;
  typeOfHcv: string;
  status: string;
  remarks: string;
  documentStatus: string;
}

export interface FarmDataErrorType {
  landTitleArea: string;
  registeredArea: string;
  statusOfLandUse: string;
  dateOfRegistered: string;
  entranceCoordinateslatitude: string;
  entranceCoordinateslongitude: string;
  shapefileAvailability: string;
  firstYearPlanting: string;
  previousPlanting: string;
  yearOfPlantedOilPalm: string;
  historyUseOfFire: string;
  historyUseOfBannedChemicals: string;
  typeOfChemical: string;
  generalTopography: string;
  soilTypeDesktopAssessment: string;
  soilTypeFieldAssessment: string;
  HCVStatus: string;
  HCVType: string;
  farmGroup: string;
  collectionCenterName: string;
  collectionCenterID: string;
  supplyTheirFFB: string;
  firstYearLandDevelopment: string;
  lotNo: string;
  farmAddressStreet: string;
  farmAddressCity: string;
  farmAddressDistrict: string;
  farmAddressstate: string;
  farmId: string;
}

export interface FarmerDetailsType {
  personalDetails: PersonalDetailsType;
  homeAddress: AddressDetailsType;
  otherDetails: OtherDetailsType;
}

export interface FarmerDetailsErrorType {
  personalDetails: PersonalDetailsErrorType;
  addressDetails: AddressDetailsErrorType;
  otherDetails: OtherDetailsErrorType;
}

export interface FarmDetailsType {
  farmID: string;
  farmIDFromBE: string | null;
  managementDetails: ManagementDetailsType;
  ownershipDetails: OwnershipDetailsType;
  farm: FarmDataType;
  certificationDetails: CertificationDetailsType;
}

export interface FarmDetailsErrorType {
  managementDetails: ManagementDetailsErrorType;
  ownershipDetails: OwnershipDetailsErrorType;
  farm: FarmDataErrorType;
  certificationDetails: CertificationDetailsErrorType;
}

export interface FormType {
  farmerDetails: FarmerDetailsType;
  farmDetails: FarmDetailsType[];
  labourDetails: LabourDetailsType[];
  ffbDetails: FFBDetailsType[];
}

export interface ErrorType {
  farmerDetails: FarmerDetailsErrorType;
  farmDetails: FarmDetailsErrorType[];
  labourDetails: LabourDetailsErrorType[];
  ffbDetails: FFBDetailsErrorType[];
}
