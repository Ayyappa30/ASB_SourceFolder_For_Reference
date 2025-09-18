// core
import {StyleSheet} from 'react-native';
import {moderateScale, scale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../themes';

export const styles = StyleSheet.create({
  flex_1: {flex: 1, paddingTop: moderateScale(20)},
  container: {
    flex: 1,
    paddingHorizontal: moderateScale(20),
  },
  bodyContentContainer: {
    flexGrow: 1,
  },
  addBtnContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: moderateScale(10),
  },
  addBtn: {
    paddingVertical: moderateScale(9),
    paddingHorizontal: moderateScale(15),
    flexDirection: 'row',
    gap: scale(12),
    borderRadius: scale(6),
    alignItems: 'center',
    borderWidth: scale(1),
    borderColor: COLORS.primary,
    borderStyle: 'dashed',
  },
  bulkUploadButton: {
    paddingVertical: moderateScale(9),
    paddingHorizontal: moderateScale(17),
    flexDirection: 'row',
    gap: scale(12),
    borderRadius: scale(6),
    alignItems: 'center',
    backgroundColor: COLORS.primary,
  },
  header: {
    textAlign: 'center',
    marginBottom: moderateScale(15),
    ...FONTS.txtStyleFuturaSemiBold(14, COLORS.black_1),
  },
  uploadContainer_1: {
    padding: moderateScale(20),
    borderRadius: scale(4),
    borderWidth: scale(1),
    borderStyle: 'dashed',
    borderColor: '#0885864D',
    alignItems: 'center',
    justifyContent: 'center',
    gap: scale(8),
    marginVertical: moderateScale(10),
  },
  chooseFile: {
    fontWeight: '700',
    ...FONTS.txtStyleFuturaMedium(16, COLORS.black_4),
  },
  supportFormat: FONTS.txtStyleFuturaMedium(12, COLORS.gray_2),
  uploadButton: {marginTop: moderateScale(15)},
  multipileFarmContainer: {
    paddingBottom: scale(15),
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: moderateScale(20),
  },
  farmSelectionRow: {
    flex: 1,
    flexWrap: 'wrap',
    flexDirection: 'row',
    rowGap: scale(11),
  },
  farmTitleContainer: {
    borderBottomColor: COLORS.primary,
    borderBottomWidth: 1,
    alignSelf: 'flex-start',
    paddingHorizontal: scale(10),
    paddingBottom: scale(11),
  },
  closeIconContainer: {alignSelf: 'flex-end', marginBottom: 20},
  centeredView: {
    alignItems: 'center',
    position: 'absolute',
    zIndex: 2,
    height: '190%',
    width: '100%',
    backgroundColor: 'rgba(0,0,0,.1)',
  },
  modalView: {
    margin: '60%',
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 15,
    width: '80%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
});
