import {StyleSheet} from 'react-native';
import {COLORS, FONTS} from '../../../../../../themes';

export const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 50,
  },
  container_1: {
    width: '80%',
  },
  welcomeText: {
    marginTop: 5,
    lineHeight: 20,
  },
  bodyContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.primary,
    margin: 20,
    borderRadius: 10,
    backgroundColor: COLORS.orange_12,
    width: '90%',
  },
  emptyDataContainer: {
    width: '90%',
    height: 200,
    margin: 10,
    borderRadius: 10,
    backgroundColor: COLORS.white,
    elevation: 10,
    shadowColor: COLORS.black,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  bodyContainer_1: {
    alignItems: 'center',
    backgroundColor: COLORS.white,
  },
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    // paddingHorizontal: 20,
    paddingVertical: 10,
  },
  cardContainer: {
    height: 90,
    width: '30%',
    backgroundColor: COLORS.white,
    elevation: 10,
    shadowColor: COLORS.black,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: '5%',
    marginBottom: '5%',
    borderRadius: 10,
  },
  cardText: {
    marginTop: 8,
  },
  body: {
    paddingHorizontal: 20,
    marginTop: 15,
    flex: 1,
  },
  inputBoxStyle: {
    height: 40,
  },
  buttonStyle: {
    height: 40,
    position: 'absolute',
    bottom: 20,
    marginHorizontal: 20,
  },
  profileRow: {
    flexDirection: 'row',
    marginTop: 20,
    alignItems: 'center',
  },
  profileText: {
    flex: 1,
    marginStart: 20,
    ...FONTS.txtStyleFuturaSemiBold(16, COLORS.black),
  },
  settingsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },
  settingsText: {
    flex: 1,
    marginStart: 20,
    ...FONTS.txtStyleFuturaSemiBold(16, COLORS.black),
  },

  supportRow: {
    flexDirection: 'row',
    alignItems: 'center',
     marginTop: 20,
  },
  supportText: {
    flex: 1,
    marginStart: 20,
    ...FONTS.txtStyleFuturaSemiBold(16, COLORS.black),
  },
});
