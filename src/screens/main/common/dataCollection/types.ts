export type Attachment = {
  attachementLink: string;
  attachementName: string;
  fileType: string;
  disabled: boolean | string;
};

export type FarmDocument = {
  farmID: string;
  landTitleDocument: Attachment | null;
  supportingDocument: Attachment | null;
  mpobLicense: Attachment | null;
  mspoCerticiate: Attachment | null;
  registerationDocument: Attachment | null;
  supportingDocuments?: Attachment[] | null; // for dynamic supporting documents
};

export type DocumentInitialForms = {
  nationalIDDocument: Attachment;
  farms: FarmDocument[];
};

//   Farmer DEtails
export interface FarmerDetailsFormValues {
  pertaniagaMembershipFee: string;
  pertaniagaMembershipCategory: string;
  icAvailability: string;
  deathCertificateAvailability: string;
  ishfDeclarationFormAvailability: string;
  pertaniagaMembershipFormAvailability: string;
  OwnerOccupation: string;
}

// FARM DETAILS

type TrusteeDetails = {
  name: string;
  ICNumber: string;
  contactNumber: string;
  occupation: string;
  homeAddress: string;
};

type ManagerDetails = {
  name: string;
  ICNumber: string;
  contactNumber: string;
};

type OwnerDetail = {
  name: string;
  landDivision: string;
};

type LandDetails = {
  ISHCategory: string;
  ISHStatus: string;
  spocArea: string;
  ownerShipType: string;
  currectFarmStatus: string;
  existingDisputes: string;
  ownerDetails: OwnerDetail[];
  formAssessmentDate: string;
  soilDesktopAssessment: string;
  fieldDesktopAssessment: string;
  generalTopography: string;
  methodOfFarmDevelopment: string;
  previousLandUsage: string;
  seedingSource: string;
  firstYearOfPlanting: string;
  yearOfCurrentPalm: string;
  totalNoOfTreesFieldAssessment: string;
  specificConversation: string;
  infrastructure: string;
  otherCrops: string;
  unusedArea: string;
};

type BasicData = {
  rissGroup: string;
  trusteeIcNumber: string;
  trusteeOccupation: string;
  trusteeHomeAddress: string;
  managerIcNumber: string;
  ishCategory: string;
  ishStatus: string;
  spocAreaId: string;
  currentFarmStatus: string;
  existingDisputes: string;
  farmAssessmentDate: string;
  soilTypeDesktopAssessment: string;
  soilTypeFieldAssessment: string;
  generalTopography: string;
  methodOfFarmDevelopment: string;
  previousLandUsage: string;
  seedingSource: string;
  firstYearOfPlanting: string;
  yearPlantingOfCurrentPalm: string;
  totalNumberOfTreesFieldAssessment: string;
  specificConservation: string;
  infrastructre: string;
  otherCrops: string;
  unUsedArea: string;
};

type Address = {
  building: string;
  street: string;
  cityTownId: string;
  districtId: string;
  stateId: string;
  districtName: string;
  stateName: string;
};

type Coordinate = {
  longitude: string;
  latitude: string;
};

type ManagementDetails = {
  hcvStatus: string;
  hcvManagement: string;
  dateOfHcvAssessment: string;
  Riparian: string;
  ffbEndBuyer: string;
  ffbTrader: string;
  iplan: string;
  coordinates: Coordinate[];
  farmManagement: string;
  harvestingManagement: string;
  chemicalManagement: string;
  fertilizerManagement: string;
  transportationManagement: string;
};

type CertificationDetails = {
  mpobRegisteredArea: string;
  mpobLicenseActivity: string;
  mpobRegisteredLocation: string;
  rspoMemberFileReviewStartDate: string;
  rspoMemberFileReviewEndDate: string;
  dateForFirstRSPOCertificate: string;
  rspoMembersDate: string;
  rspoFarmAuditStartDate: string;
  rspoFarmAuditEndDate: string;
  rspoExpiryDate: string;
};

export type FarmFormValues = {
  farmID: string;
  farmerID: string;
  collectionCenter: string;
  basicData: BasicData;
  management: ManagementDetails;
  certification: CertificationDetails;
};

// Chemical Details

export type ChemicalDetailsForm = {
  dataInput: string;
  dataUsage: string;
  chemicalNames: string;
  activeIngredients: string;
  weightPerBagBarrel: string;
  applicationFarm: string;
  unit: string;
  pricePerBagBarrel: string;
  Remark: string;
};

// Expense details
export type ExpenseDetailsForm = {
  dateReceipt: string;
  dataInput: string;
  categrous: string;
  ratesTotal: string;
  unit: string;
  wagesRM: string;
  Remark: string;
};

// Types for the form values
export interface FertilizerDetailsForm {
  dateDataCollected: string;
  dataInput: string;
  applicationDate: string;
  fertilizerName: string;
  manufacturer: string;
  weightPerBagBarrel: string;
  pricePerBag_barrel: string;
  totalBagApplied: string;
  unit: string;
  appAssignedFertilizerGroup: string;
  yearGap: string;
  monthGap: string;
  receiveddate: string;
  Remark: string;
  appratioN: string;
  appratioP2O5: string;
  appratioK20: string;
  appratioMgO: string;
  appratioCAO: string;
  appratioB: string;
  appratioB203: string;
  others: string;
}

// FFB details
export interface FFBDetailsFormValues {
  dataInput: string;
  dataOfHarvest: string;
  ffbMt: string;
  farmRatio: string;
  priceFmTonne: string;
  Remark: string;
}

//   workerDEtails

export interface WorkerDetail {
  idNumber: string;
  permitNumber: string;
  birthdate: string;
  yearStartWorking: string;
  trainingChemicalHandling: string;
  trainingChemicalType: string;
  trainingFirstAid: string;
  trainingManuring: string;
  trainingHarvesting: string;
  workerType: string;
  employeeAggrement: string;
  kitsProvider: string[];
  otherAmenities: string[];
}

export interface WorkerDetailsFormValues {
  companyNmae: string;
  workers: WorkerDetail[];
}
