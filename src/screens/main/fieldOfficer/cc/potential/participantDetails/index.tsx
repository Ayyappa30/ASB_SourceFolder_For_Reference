import {useRoute} from '@react-navigation/native';
import React from 'react';
import {Linking, ScrollView, Text, TouchableOpacity, View} from 'react-native';
import FastImage from 'react-native-fast-image';
import {moderateScale} from 'react-native-size-matters';
import BaseContainer from '../../../../../../components/baseContainer';
import Button from '../../../../../../components/button';
import {NavigationHeader} from '../../../../../../components/header';
import {CC_ParticipantDetailsRouteProps} from '../../../../../../routes';
import {COLORS, FONTS} from '../../../../../../themes';
import {
  formatString,
  getInitials,
  screenWidth,
} from '../../../../../../utility/common';
import RenderDetails from './conponent/detailsRow';
import {styles} from './styles';

const RenderProfile = ({data}: {data: any}) => {
  const colors = (item: string) => {
    if (item == 'verified') {
      return COLORS.green_20;
    } else if (item == 'not_verified') {
      return COLORS.orange_10;
    } else if (item == 'in_progress') {
      return COLORS.blue_21;
    } else if (item == 'rejected') {
      return COLORS.red_1;
    }
  };
  let statusText = {color: COLORS.black_3};
  if (data?.ishstatus === 'verified') {
    statusText = {color: COLORS.green_7};
  } else if (data?.ishstatus === 'not_verified') {
    statusText = {color: COLORS.orange_6};
  } else if (data?.ishstatus === 'in_progress') {
    statusText = {color: COLORS.blue_4};
  } else if (data?.ishstatus === 'rejected') {
    statusText = {color: COLORS.blue_4};
  }

  return (
    <View style={styles.listItemContainer}>
      <View style={styles.farmerDetails}>
        {data?.profileImage ? (
          <FastImage
            source={{
              uri: data?.profilepicurl,
              priority: FastImage.priority.high,
              cache: FastImage.cacheControl.immutable,
            }}
            style={styles.farmerImage}
          />
        ) : (
          <View style={[styles.farmerImage, styles.letterStyle]}>
            <Text style={styles.letterTxt}>
              {getInitials(data?.farmerName)}
            </Text>
          </View>
        )}
        <View style={styles.farmerDetailsContainer}>
          <Text numberOfLines={1} style={styles.farmerName}>
            {data?.farmerName}
          </Text>
          {data?.farmerId && (
            <Text
              style={
                styles.farmerId
              }>{`Participant ID#${data?.farmerId}`}</Text>
          )}
        </View>
      </View>
      <View
        style={[
          styles.farmerStatusContainer,
          {
            backgroundColor: colors(data?.ishstatus) ?? COLORS.gray_2,
            borderRadius: 10,
          },
        ]}>
        {/*
            Extract the status label to avoid nested ternary in JSX
          */}
        {(() => {
          let statusLabel = '';
          if (data?.ishstatus === 'verified') {
            statusLabel = 'Verified';
          } else if (data?.ishstatus === 'not_verified') {
            statusLabel = 'Yet To Verify';
          } else if (data?.ishstatus === 'in_progress') {
            statusLabel = 'Partially Verified';
          }else if (data?.ishstatus == 'rejected') {
      statusLabel = 'Rejected';
    }
          return (
            <Text style={[styles.farmerStatus, statusText]}>{statusLabel}</Text>
          );
        })()}
      </View>
    </View>
  );
};
const CC_ParticipantDetails: React.FC = ({navigation}: any) => {
  const route = useRoute<CC_ParticipantDetailsRouteProps>();
  const data = route?.params?.data;

  const formatFarmerAddress = (farmerAddress: any): string => {
    if (!farmerAddress) return '';

    const building = farmerAddress.building || '';
    const street = farmerAddress.street || '';
    const pincode = farmerAddress.pincode || '';
    const city = farmerAddress.cityTown?.name || '';
    const state = farmerAddress.state?.name || '';

    // Create address parts and filter out empty strings
    const addressParts = [building, street, pincode, city, state].filter(
      Boolean,
    );

    return addressParts.join(', ');
  };
  const farmer = data;
  const fullAddress = formatFarmerAddress(farmer.farmeraddress);

  const openMapWithCoords = (latitude: string, longitude: string) => {
    if (!latitude || !longitude) return;

    const lat = parseFloat(latitude);
    const lng = parseFloat(longitude);
    const url = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

    Linking.openURL(url).catch(err => console.error('Error opening map:', err));
  };

  return (
    <BaseContainer
      headerChild={
        <NavigationHeader
          title={'Participant'}
          navigation={navigation}
          // rightIcon={<Scanner />}
          // titleStyle={styles.titleStyle}
        />
      }
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      bodyChildren={
        <>
          <ScrollView>
            <View style={[styles.container]}>
              <RenderProfile data={data} />
              <View style={styles.infoContainer}>
                <RenderDetails
                  label_1={'Participant IC Number'}
                  value_1={data?.icNumber}
                  label_2={'Organisation'}
                  value_2={data?.organisation}
                />
                <RenderDetails
                  label_1={'MPOB Number'}
                  value_1={data?.mpobCertificationNumber}
                  label_2={'Contact Number'}
                  value_2={data?.mobileNumber}
                />

                <RenderDetails
                  label_1={'Document Completeness'}
                  value_1={data?.documentCompletion + '%'}
                  label_2={'TTP Completeness'}
                  value_2={data?.progressCompletion + '%'}
                  status={data.ishstatus}
                />

                <RenderDetails label_1={'Home Address'} value_1={fullAddress} />
                <RenderDetails
                  label_1={'Remark'}
                  value_1={data?.tvPhaseReason ?? '-'}
                />
                <View
                  style={{
                    flexDirection: 'row',
                    // gap: 10,
                    justifyContent: 'space-between',
                  }}>
                  <Button
                    label={'TTP Data'}
                    onPress={() => {
                      navigation.navigate('tv_trace_traceToPlantation', {
                        data: {
                          ...data,
                          id: data.farmerId,
                          form: {
                            id: data.id,
                          },
                        },
                        type: 'CC',
                      });
                    }}
                    type="outlined"
                    buttonStyle={{width: '45%'}}
                  />
                  <Button
                    label={'TTP Documents'}
                    buttonStyle={{width: '45%'}}
                    onPress={() => {
                      navigation.navigate('traceToPlantationDocumentDetails', {
                        data: {
                          ...data,
                          form: {
                            id: data.id,
                          },
                        },
                        type: 'CC',
                      });
                    }}
                    type="outlined"
                  />
                </View>
              </View>

              <View style={styles.infoContainer}>
                <RenderDetails
                  label_1={'Farm ID'}
                  value_1={data?.farms?.[0]?.farmID}
                  label_2={'Farm Location'}
                  value_2={
                    <Text
                      style={{
                        ...FONTS.txtStyleFuturaSemiBold(12, COLORS?.blue_4),
                        textDecorationLine: 'underline',
                      }}
                      onPress={() =>
                        openMapWithCoords(
                          data?.entranceCoOrdinateLatitude,
                          data?.entranceCoOrdinateLongitude,
                        )
                      }>
                      Farm Entrance Location
                    </Text>
                  }
                />

                <RenderDetails
                  label_1={'Type of management'}
                  value_1={
                    data?.farms[0]?.farmManagementDetails
                      ?.typeofFarmManagement ?? '-'
                  }
                  label_2={'Farm area'}
                  value_2={data?.farms[0]?.registeredArea}
                />

                <RenderDetails
                  label_1={'collection center'}
                  value_1={data?.farms[0]?.collectionCenterName}
                  label_2={'Lot number'}
                  value_2={data?.farms[0]?.lotNumber}
                />
              </View>
            </View>
          </ScrollView>
          <Button
            label={
              data?.eSignAction === 'view'
                ? 'View Documents'
                : 'Upload Documents'
            }
            buttonStyle={{
              marginHorizontal: moderateScale(16),
              width: screenWidth - moderateScale(32),
            }}
            onPress={() => {
              if (data?.eSignAction === 'view') {
                // Navigate to view-only mode
                navigation.navigate('cc_DocumentsDeclaration', {
                  data: data,
                  isViewOnly: true,
                });
              } else {
                // Navigate to upload mode
                navigation.navigate('cc_DocumentsDeclaration', {
                  data: data,
                  isViewOnly: false,
                });
              }
            }}
          />
        </>
      }
    />
  );
};

export default CC_ParticipantDetails;

// const participantDetails = {
//   icNumber: '123456789',
//   organisation: 'ASB',
//   number: '1234567890',
//   mpobNumber: '1234567890',
//   document: 80,
//   ttpCompletion: 90,
//   address: '134,Jalan Kampar, 30250, Ipoh, Perak',
//   farmId: 'FARM123',
//   location: 'hhttps://maps.google.com/?q=3.139003,101.686855',
//   managementType: 'Management 1',
//   area: 'Area 1',
//   lotNumber: 'LOT123',
//   collectionCenter: '',
//   remark: '',
// };
