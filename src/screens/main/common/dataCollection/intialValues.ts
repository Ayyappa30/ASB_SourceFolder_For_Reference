import {
  ChemicalDetailsForm,
  DocumentInitialForms,
  ExpenseDetailsForm,
  FarmerDetailsFormValues,
  FarmFormValues,
  FertilizerDetailsForm,
  FFBDetailsFormValues,
  WorkerDetailsFormValues,
} from './types';

export const initialDocumentValues: DocumentInitialForms = {
  nationalIDDocument: {
    attachementLink: '',
    attachementName: '',
    fileType: '',
    disabled: '',
  },
  farms: [
    {
      farmID: '',
      landTitleDocument: null,
      supportingDocument: null,
      mpobLicense: null,
      mspoCerticiate: null,
      registerationDocument: null,
      supportingDocuments: null,
    },
    {
      farmID: '',
      landTitleDocument: null,
      supportingDocument: null,
      mpobLicense: null,
      mspoCerticiate: null,
      registerationDocument: null,
      supportingDocuments: null,
    },
  ],
};

export const initialFarmerState: FarmerDetailsFormValues = {
  pertaniagaMembershipFee: '',
  pertaniagaMembershipCategory: '',
  icAvailability: '',
  deathCertificateAvailability: '',
  ishfDeclarationFormAvailability: '',
  pertaniagaMembershipFormAvailability: '',
  OwnerOccupation: '',
};

export const initialFarmValues: FarmFormValues = {
  farmID: '',
  farmerID: '',
  collectionCenter: '',
  basicData: {
    rissGroup: '',
    trusteeIcNumber: '',
    trusteeOccupation: '',
    trusteeHomeAddress: '',
    managerIcNumber: '',
    ishCategory: '',
    ishStatus: '',
    spocAreaId: '',
    currentFarmStatus: '',
    existingDisputes: '',
    farmAssessmentDate: '',
    soilTypeDesktopAssessment: '',
    soilTypeFieldAssessment: '',
    generalTopography: '',
    methodOfFarmDevelopment: '',
    previousLandUsage: '',
    seedingSource: '',
    firstYearOfPlanting: '',
    yearPlantingOfCurrentPalm: '',
    totalNumberOfTreesFieldAssessment: '',
    specificConservation: '',
    infrastructre: '',
    otherCrops: '',
    unUsedArea: '',
  },
  management: {
    hcvStatus: '',
    hcvManagement: '',
    dateOfHcvAssessment: '',
    Riparian: '',
    ffbEndBuyer: '',
    ffbTrader: '',
    iplan: '',
    coordinates: [
      {
        longitude: '',
        latitude: '',
      },
    ],
    farmManagement: '',
    harvestingManagement: '',
    chemicalManagement: '',
    fertilizerManagement: '',
    transportationManagement: '',
  },
  certification: {
    mpobRegisteredArea: '',
    mpobLicenseActivity: '',
    mpobRegisteredLocation: '',
    rspoMemberFileReviewStartDate: '',
    rspoMemberFileReviewEndDate: '',
    dateForFirstRSPOCertificate: '',
    rspoMembersDate: '',
    rspoFarmAuditStartDate: '',
    rspoFarmAuditEndDate: '',
    rspoExpiryDate: '',
  },
};

export const initialChemicalDetailsData: ChemicalDetailsForm = {
  dataInput: '',
  dataUsage: '',
  chemicalNames: '',
  activeIngredients: '',
  weightPerBagBarrel: '',
  applicationFarm: '',
  unit: '',
  pricePerBagBarrel: '',
  Remark: '',
};

// Initial State
export const initialExpenseData: ExpenseDetailsForm = {
  dateReceipt: '',
  dataInput: '',
  categrous: '',
  ratesTotal: '',
  unit: '',
  wagesRM: '',
  Remark: '',
};

// Initial values for Formik
export const initialFertilizerData: FertilizerDetailsForm = {
  dateDataCollected: '',
  dataInput: '',
  applicationDate: '',
  fertilizerName: '',
  manufacturer: '',
  weightPerBagBarrel: '',
  totalBagApplied: '',
  unit: '',
  appAssignedFertilizerGroup: '',
  yearGap: '',
  monthGap: '',
  receiveddate: '',
  Remark: '',
  appratioN: '',
  appratioP2O5: '',
  appratioK20: '',
  appratioMgO: '',
  appratioCAO: '',
  appratioB: '',
  appratioB203: '',
  others: '',
  pricePerBag_barrel: '',
};

export const initialFFBDetails: FFBDetailsFormValues = {
  dataInput: '',
  dataOfHarvest: '',
  ffbMt: '',
  farmRatio: '',
  priceFmTonne: '',
  Remark: '',
};

export const initialWorkerDetailsState: WorkerDetailsFormValues = {
  companyNmae: '',
  workers: [
    {
      idNumber: '',
      permitNumber: '',
      birthdate: '',
      yearStartWorking: '',
      trainingChemicalHandling: '',
      trainingChemicalType: '',
      trainingFirstAid: '',
      trainingManuring: '',
      trainingHarvesting: '',
      workerType: '',
      employeeAggrement: '',
      kitsProvider: [],
      otherAmenities: [],
    },
  ],
};
