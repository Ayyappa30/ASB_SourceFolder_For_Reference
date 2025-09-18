    export type Attachment = {
    attachementName: string;
    attachementLink: string;
    fileType: string;
  };
   
   export type DocumentInitialForms = {
   smallHolderDeclarationRawDoc:Attachment|null;
   participatoryAgreementRawDoc:Attachment|null;
   membershipFormRawDoc:Attachment|null;
  };