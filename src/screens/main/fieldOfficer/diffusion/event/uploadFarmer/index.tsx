// core
import {DocumentPickerResponse, types} from '@react-native-documents/picker';
import React, {useCallback, useState} from 'react';
import {FlatList, Platform, Text, TouchableOpacity, View} from 'react-native';
import RNFS from 'react-native-fs';
import {moderateScale} from 'react-native-size-matters';
import * as XLSX from 'xlsx';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

// utility
import {toSnakeCase} from '../../../../../../utility/common';
import {documentPicker} from '../../../../../../utility/documentPicker';

// routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  Diffusion_Event_UploadFarmerRouteProp,
  NavigationProp,
} from '../../../../../../routes';

// redux
import {useAppDispatch} from '../../../../../../redux/hooks';
import {
  addBulkParticipantRequest,
  extractICNumberRequest,
  inviteParticipantRequest,
} from '../../../../../../redux/slices/main/fieldOfficer/diffusion/eventModuleSlice';

// svg icons
import Add from '../../../../../../assets/svg/common/add.svg';
import NoFarmer from '../../../../../../assets/svg/event/noFarmer.svg';
import ModalClose from '../../../../../../assets/svg/modal/close.svg';
import Close1 from '../../../../../../assets/svg/training/dashboard/closeIcon.svg';
import SuccessLarge from '../../../../../../assets/svg/training/dashboard/successLarge.svg';

// custom components
import BaseContainer from '../../../../../../components/baseContainer';
import Button from '../../../../../../components/button';
import CrazyModal from '../../../../../../components/crazyModal';
import FarmerCard from '../../../../../../components/farmerCard';
import FarmerListHeader from '../../../../../../components/farmerListHeader';
import FileUploadModal from '../../../../../../components/fileUploadModal';
import {NavigationHeader} from '../../../../../../components/header';
import InputField from '../../../../../../components/inputField';
import {showToast} from '../../../../../../components/toastMessage';

const RenderEmptyList = () => {
  return (
    <View style={styles.emptyListContainer}>
      <NoFarmer />
      <Text style={styles.noFarmerText}>There are no Participants</Text>
    </View>
  );
};
const Diffusion_Event_UploadFarmer: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<Diffusion_Event_UploadFarmerRouteProp>();
  const {id, inviteParticipant} = route?.params ?? {};

  // States
  const [isFileUploadLoading, setIsFileUploadLoading] = useState(false);
  const [isUploadModalVisible, setIsUploadModalVisible] = useState(false);
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
  const [uploadedFile, setUploadedFile] =
    useState<DocumentPickerResponse | null>(null);
  const [filterQuery, setFilterQuery] = useState({
    name: '',
    farmerId: '',
    farmId: '',
  });
  const [participantList, setParticipantList] = useState<any[]>([]);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [isHeaderChecked, setIsHeaderChecked] = useState(false);
  const [isUpdateSuccessModalVisible, setIsUpdateSuccessModalVisible] =
    useState(false);

  // Toggle selection for individual items
  const toggleSelection = (id: string) => {
    setSelectedItems(prev =>
      prev.includes(id) ? prev.filter(itemId => itemId !== id) : [...prev, id],
    );
  };

  const filterData = (item: any) => {
    setSelectedItems(prev => prev.filter(itemId => itemId !== item?.id));
  };

  // Toggle header checkbox separately
  const toggleHeaderCheck = () => {
    setIsHeaderChecked(!isHeaderChecked);
    if (!isHeaderChecked) {
      participantList.forEach(item => {
        setSelectedItems(prev =>
          prev.includes(item?.id) ? [...prev] : [...prev, item?.id],
        );
      });
    } else {
      participantList.forEach(item => {
        filterData(item);
      });
    }
  };

  const pickFile = async () => {
    const pickedFile = await documentPicker([
      types.xls,
      types.xlsx,
      ...types.csv,
    ]);
    if (pickedFile) {
      setIsFileUploadLoading(true);
      setTimeout(() => {
        setUploadedFile(pickedFile);
        setIsFileUploadLoading(false);
      }, 1000);
    }
  };

  const renderHeader = () => {
    return (
      <FarmerListHeader
        noOfFarmer={participantList?.length}
        checkBox
        isHeaderChecked={isHeaderChecked}
        toggleHeaderCheck={toggleHeaderCheck}
        // rightIcon={<Filter />}
        // headerRightIconPress={() => setIsFilterModalVisible(true)}
      />
    );
  };

  const renderItem = ({item}: {item: any}) => {
    return (
      <FarmerCard
        item={item}
        checkBox
        selectedItems={selectedItems}
        toggleSelection={toggleSelection}
        navigationTo={() => toggleSelection(item?.id)}
      />
    );
  };
  const handleFileUpload = useCallback(async () => {
    if (uploadedFile === null) return;

    try {
      // Read file as base64 string
      let uri = uploadedFile?.uri;
      if (Platform.OS == 'ios') {
        const filePath = uploadedFile.uri.replace('file://', '');
        uri = decodeURIComponent(filePath);
      }
      const fileContent = await RNFS.readFile(uri, 'base64');

      // Parse the base64 file content
      const workbook = XLSX.read(fileContent, {type: 'base64'});

      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const jsonData = XLSX.utils.sheet_to_json(sheet, {raw: false});

      if (jsonData?.length > 0) {
        const updatedData = jsonData.map((item: any) => ({
          id: item['S.NO'],
          participantMobileNumber: item['Phone Number'],
          participantName: item['Participant Name'],
          participantEmail: item['Participant Email'],
          gender: item['Gender'],
          participantAge: item['Age'],
          participantICNumber: item['IC Number'],
          participantStatus: item['Participant Status'],
          typesOfParticipant: item['Type of Participant'],
          collectionCenter: item['Collection Centre'],
          profileImage: item['Participant Image'],
          eventParticipationMode: item['Event Participation'],
          organisation: item['Organisation'],
        }));
        if (isHeaderChecked) {
          updatedData.forEach(item => {
            setSelectedItems(prev =>
              prev.includes(item?.id) ? [...prev] : [...prev, item?.id],
            );
          });
        }
        setParticipantList(prev => [...prev, ...updatedData]);
      }
    } catch (error) {
      console.error('Error reading file:', error);
    }

    setIsUploadModalVisible(false);
    setUploadedFile(null);
  }, [uploadedFile]);

  const handleSendInvite = () => {
    if (selectedItems?.length == 0) return;

    const selectedParticipants = participantList.filter(participant =>
      selectedItems.includes(participant?.id),
    );

    const payload = {
      eventId: id,
      participantData: selectedParticipants.map(item => ({
        participantName: item.participantName,
        participantMobileNumber: item?.participantMobileNumber,
        participantEmail: item.participantEmail,
      })),
    };
    dispatch(
      inviteParticipantRequest({
        data: payload,
        async callBack(response: any) {
          setIsUpdateSuccessModalVisible(true);
        },
        async errCallBack(response: any) {
          showToast('error', response, '');
        },
      }),
    );
  };

  const handleAddParticipant = () => {
    if (selectedItems?.length == 0) return;

    const selectedParticipants = participantList.filter(participant =>
      selectedItems.includes(participant?.id),
    );

    const icNumberArray = selectedParticipants.map(
      item => item?.participantICNumber,
    );

    const icNumberArrayPayload = {
      icNumberArray: icNumberArray,
    };

    dispatch(
      extractICNumberRequest({
        data: icNumberArrayPayload,
        async callBack(response: any) {
          const icData = response?.data;

          const icDataMap = icData.reduce((acc: any, curr: any) => {
            acc[curr.icNumber] = curr.withYearOnly;
            return acc;
          }, {});

          const payload = {
            participants: selectedParticipants.map(item => {
              const icInfo = icDataMap[item?.participantICNumber] ?? {};
              return {
                participantName: item?.participantName,
                participantMobileNumber: item?.participantMobileNumber,
                gender: toSnakeCase(icInfo.gender ?? ''),
                participantAge: icInfo.age?.toString() ?? '',
                participantICNumber: item?.participantICNumber,
                participantStatus: toSnakeCase(item?.participantStatus),
                typesOfParticipant: toSnakeCase(item?.typesOfParticipant),
                collectionCenter: item?.collectionCenter,
                profileImage: item?.profileImage,
                eventParticipationMode: toSnakeCase(
                  item?.eventParticipationMode,
                ),
                organisation: item?.organisation,
                eventId: id,
              };
            }),
          };

          console.log('payload', payload);

          dispatch(
            addBulkParticipantRequest({
              data: payload,
              async callBack(response: any) {
                setIsUpdateSuccessModalVisible(true);
              },
              async errCallBack(response: any) {
                showToast('error', response, '');
              },
            }),
          );
        },
        async errCallBack(response: any) {
          showToast('error', 'Invalid IC Number', '');
        },
      }),
    );
  };

  const handleClose = () => {
    setIsUpdateSuccessModalVisible(false);
    navigation.goBack();
  };

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader
          title={inviteParticipant ? 'Invite Participant' : 'Add Participant'}
          navigation={navigation}
          rightIcon={<Add />}
          onRightIconPress={() => setIsUploadModalVisible(true)}
        />
      }
      bodyChildren={
        <>
          <View style={styles.container}>
            <Text
              style={[
                {marginVertical: moderateScale(15)},
                FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1),
              ]}>
              Participants Upload - {participantList?.length}
            </Text>
            <View style={styles.container_1}>
              <View style={styles.farmerListContainer}>
                <FlatList
                  data={participantList}
                  keyExtractor={item => item.id.toString()}
                  stickyHeaderIndices={[0]}
                  ListHeaderComponent={renderHeader}
                  renderItem={renderItem}
                  nestedScrollEnabled={true}
                  ListEmptyComponent={RenderEmptyList}
                />
              </View>
            </View>

            <View style={{marginTop: moderateScale(20)}}>
              <Button
                label={inviteParticipant ? 'Send Invite' : 'Add Participant'}
                onPress={() =>
                  inviteParticipant
                    ? handleSendInvite()
                    : handleAddParticipant()
                }
                disabled={selectedItems?.length == 0}
              />
            </View>
          </View>
          {/* upload modal */}

          <FileUploadModal
            isVisible={isUploadModalVisible}
            handleClose={() => {
              setIsUploadModalVisible(false);
              setUploadedFile(null);
            }}
            pickFile={pickFile}
            supportingFormat="Supported formates: XLX & CSV"
            uploadedFile={uploadedFile}
            handleRemoveFile={() => setUploadedFile(null)}
            isFileUploading={isFileUploadLoading}
            handleFileUpload={handleFileUpload}
            header="Upload Participants"
          />

          {/* filter modal */}
          <CrazyModal isVisible={isFilterModalVisible}>
            <View style={styles.filterHeader}>
              <Text style={[FONTS.txtStyleFuturaSemiBold(14, COLORS.black_1)]}>
                Filter
              </Text>
              <TouchableOpacity
                hitSlop={15}
                onPress={() => {
                  setIsFilterModalVisible(false);
                }}>
                <ModalClose />
              </TouchableOpacity>
            </View>
            <View style={styles.headerHR} />
            <View style={{marginVertical: moderateScale(10)}}>
              <InputField
                label="Name"
                placeholder="Enter Name"
                placeholderTextColor={COLORS.gray_1}
                value={filterQuery?.name}
                onChange={value =>
                  setFilterQuery(prev => ({...prev, name: value}))
                }
              />

              <InputField
                label="Farmer ID"
                placeholder="Enter Farmer ID"
                placeholderTextColor={COLORS.gray_1}
                value={filterQuery?.farmerId}
                onChange={value =>
                  setFilterQuery(prev => ({...prev, farmerId: value}))
                }
              />
              <InputField
                label="Farm ID"
                placeholder="Enter Farm ID"
                placeholderTextColor={COLORS.gray_1}
                value={filterQuery?.farmId}
                onChange={value =>
                  setFilterQuery(prev => ({...prev, farmId: value}))
                }
              />
            </View>
            <Button
              buttonStyle={styles.searchButton}
              label="Search"
              onPress={() => setIsFilterModalVisible(false)}
            />
          </CrazyModal>

          {/* invite success modal */}
          <CrazyModal isVisible={isUpdateSuccessModalVisible}>
            <View style={styles.closeIconContainer}>
              <TouchableOpacity hitSlop={15} onPress={() => handleClose()}>
                <Close1 />
              </TouchableOpacity>
            </View>
            <View style={styles.modalContentContainer}>
              <SuccessLarge />
              <Text style={styles.promptContainer}>Success!</Text>
              <Text style={[styles.promptContainer_1, {lineHeight: 35}]}>
                {inviteParticipant
                  ? 'Invitation Has Been Sent Successfully'
                  : 'Participant Registration Submitted For Approval'}
              </Text>
              <View style={styles.modalFooter}>
                <Button label={'Close'} onPress={() => handleClose()} />
              </View>
            </View>
          </CrazyModal>
        </>
      }
    />
  );
};

export default Diffusion_Event_UploadFarmer;
