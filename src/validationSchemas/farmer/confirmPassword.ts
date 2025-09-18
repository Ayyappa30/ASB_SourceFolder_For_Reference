import * as Yup from 'yup';

export const getConfirmPasswordValidationSchema = (
  t: (key: string) => string,
) =>
  Yup.object().shape({
    password: Yup.string()
      .required(t('password_required'))
      .min(8, t('password_min'))
      .max(30,'Maximum of 30 characters reached')
      .matches(/[a-z]/, t('password_lowercase'))
      .matches(/[A-Z]/, t('password_uppercase'))
      .matches(/\d/, t('password_number'))
      .matches(/[@$!%*?&#^()\-_=+]/, t('password_special'))
      .matches(/^\S*$/, t('password_no_spaces')),

    confirmPassword: Yup.string()
      .required(t('confirm_password_required'))
      .oneOf([Yup.ref('password')], t('passwords_must_match')),
  });
