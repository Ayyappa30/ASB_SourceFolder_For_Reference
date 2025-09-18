import * as Yup from 'yup';

export const getFarmerSignUpValidationSchema = (t: (key: string) => string) => {
  const nameRegex = /^[A-Za-z0-9]+(?: [A-Za-z0-9]+)*$/;

  return Yup.object().shape({
    name: Yup.string()
      .required(t('name_required')) // e.g., "Name is required"
      .test(
        'no-leading-trailing-spaces',
        t('name_no_leading_trailing_spaces'),
        value => value?.trim() === value,
      )
      .test(
        'no-multiple-spaces',
        t('name_no_multiple_spaces'),
        value => !/\s{2,}/.test(value || ''),
      )
      .matches(
        nameRegex,
        t('name_letters_numbers_spaces_only'),
      ),

    email: Yup.string().email(t('email_invalid')).notRequired(),

    mobile: Yup.string()
      .required(t('mobile_required'))
      .matches(/^\d+$/, t('mobile_digits_only'))
      .test('valid-malaysian-prefix', t('mobile_must_start_with_01'), value => {
        if (!value) return false;
        const validPrefixes = [
          '010',
          '011',
          '012',
          '013',
          '014',
          '016',
          '017',
          '018',
          '019',
          '015',
        ];
        return validPrefixes.includes(value.substring(0, 3));
      })
      .test('valid-malaysian-length', t('mobile_length_based_on_prefix'), value => {
        if (!value) return false;
        const prefix = value.substring(0, 3);
        if (prefix === '011' || prefix === '015') return value.length === 11;
        return value.length === 11;
      }),
  });
};
