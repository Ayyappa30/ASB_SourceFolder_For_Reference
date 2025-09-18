import * as Yup from 'yup';

const documentSchema = Yup.object({
  attachementName: Yup.string().required('Attachment name is required'),
  attachementLink: Yup.string().required('Attachment link is required'),
  fileType: Yup.string().required('File type is required'),
  duration: Yup.number().required('Duration is required'),
  id: Yup.number().required('ID is required'),
});

const traceDocumentationValidationSchema = Yup.object().shape({
  nationalIdDocument: Yup.object()
    .nullable()
    .shape({
      attachementName: Yup.string().required(),
      attachementLink: Yup.string().required(),
      fileType: Yup.string().required(),
      duration: Yup.number().required(),
      id: Yup.number().required(),
    }),

  otherDocuments: Yup.mixed().nullable(),

  formDocuments: Yup.object().shape({
    landTitleDocument: Yup.object()
      .nullable()
      .shape({
        attachementName: Yup.string().required(),
        attachementLink: Yup.string().required(),
        fileType: Yup.string().required(),
        duration: Yup.number().required(),
        id: Yup.number().required(),
      }),

    supportingDocument: Yup.array()
      .nullable()
      .of(documentSchema),
  }),

  labourDocuments: Yup.object().shape({
    labourDocument: Yup.array()
      .nullable()
      .of(documentSchema),
  }),

  ffbDocuments: Yup.object().shape({
    ffbDocument: Yup.object()
      .nullable()
      .shape({
        attachementName: Yup.string().required(),
        attachementLink: Yup.string().required(),
        fileType: Yup.string().required(),
        duration: Yup.number().required(),
        id: Yup.number().required(),
      }),
  }),

  farmOtherDocuments: Yup.mixed().nullable(),

  farmId: Yup.string().required('Farm ID is required'),
  farmCode: Yup.string().required('Farm Code is required'),
});