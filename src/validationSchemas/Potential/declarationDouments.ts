import * as Yup from 'yup';

const attachmentSchema = Yup.object({
  attachementName: Yup.string().required(),
  attachementLink: Yup.string().required(),
  fileType: Yup.string().required(),
});

export const documentValidationSchema = Yup.object().shape({
  smallHolderDeclarationRawDoc: Yup.object().shape(attachmentSchema.fields).notRequired(),
  participatoryAgreementRawDoc: Yup.object().shape(attachmentSchema.fields).notRequired(),
  membershipFormRawDoc: Yup.object().shape(attachmentSchema.fields).notRequired(),
}).test(
  'at-least-one-valid',
  'At least one document must be uploaded with all required fields',
  function (value) {
    if (!value) return false;

    const { smallHolderDeclarationRawDoc, participatoryAgreementRawDoc, membershipFormRawDoc } = value;

    const isValidAttachment = (attachment?: any) => {
      return attachment && 
             attachment.attachementName &&
             attachment.attachementLink &&
             attachment.fileType;
    };

    return (
      isValidAttachment(smallHolderDeclarationRawDoc) ||
      isValidAttachment(participatoryAgreementRawDoc) ||
      isValidAttachment(membershipFormRawDoc)
    );
  }
);
