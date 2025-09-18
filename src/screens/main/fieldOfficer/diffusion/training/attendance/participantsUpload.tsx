import {DocumentPickerResponse, types} from '@react-native-documents/picker';
import React, {useState} from 'react';
import {FlatList, Text, TouchableOpacity, View} from 'react-native';
import RNFS from 'react-native-fs';
import * as XLSX from 'xlsx';

// Styles
import {styles} from './styles';

// Routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  Diffusion_Training_UploadParticipantsRouteProp,
  NavigationProp,
} from '../../../../../../routes';

// utility
import {documentPicker} from '../../../../../../utility/documentPicker';

// redux
import {useAppDispatch} from '../../../../../../redux/hooks';
import {markAttendanceRequest} from '../../../../../../redux/slices/main/fieldOfficer/diffusion/trainingModuleSlice';

// SVG Icons
import Add from '../../../../../../assets/svg/common/add.svg';
import {default as Close1} from '../../../../../../assets/svg/training/dashboard/closeIcon.svg';
import SuccessLarge from '../../../../../../assets/svg/training/dashboard/successLarge.svg';

// Custom components
import BaseContainer from '../../../../../../components/baseContainer';
import Button from '../../../../../../components/button';
import CrazyModal from '../../../../../../components/crazyModal';
import FarmerCard from '../../../../../../components/farmerCard';
import FarmerListHeader from '../../../../../../components/farmerListHeader';
import FileUploadModal from '../../../../../../components/fileUploadModal';
import {NavigationHeader} from '../../../../../../components/header';
import {NoParticipant} from '../../../../../../components/noDataFound';
import {showToast} from '../../../../../../components/toastMessage';

const Diffusion_Training_UploadParticipants: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<Diffusion_Training_UploadParticipantsRouteProp>();
  const id = route?.params?.id;

  // States
  const [isFileUploadLoading, setIsFileUploadLoading] = useState(false);
  const [participantList, setParticipantList] = useState<any[]>([]);
  const [isUploadModalVisible, setIsUploadModalVisible] = useState(false);
  const [uploadedFile, setUploadedFile] =
    useState<DocumentPickerResponse | null>(null);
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

  // Helper functions to update selected items
  const addItemToSelection = (itemId: string, prev: string[]) =>
    prev.includes(itemId) ? [...prev] : [...prev, itemId];

  const removeItemFromSelection = (itemId: string, prev: string[]) =>
    prev.filter(id => id !== itemId);

  // Toggle header checkbox separately
  const toggleHeaderCheck = () => {
    setIsHeaderChecked(!isHeaderChecked);
    if (!isHeaderChecked) {
      participantList.forEach(item => {
        setSelectedItems(prev => addItemToSelection(item?.id, prev));
      });
    } else {
      participantList.forEach(item => {
        setSelectedItems(prev => removeItemFromSelection(item?.id, prev));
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
        // rightIcon={<Search />}
        // headerRightIconPress={() =>
        //   navigation.navigate(
        //     'diffusion_training_searchParticipant_fieldOfficer',
        //     {id: id},
        //   )
        // }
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

  const handleFileUpload = async () => {
    if (uploadedFile === null) return;

    try {
      // Read file as base64 string
      const fileContent = await RNFS.readFile(uploadedFile.uri, 'base64');

      // Parse the base64 file content
      const workbook = XLSX.read(fileContent, {type: 'base64'});

      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const jsonData = XLSX.utils.sheet_to_json(sheet);

      if (jsonData?.length > 0) {
        const updatedData = jsonData.map((item: any) => ({
          id: item['id'] ?? item['S.NO'],
          participantMobileNumber: item['Phone Number'],
          participantName: item['Participant Name'],
          participantEmail: item['Participant Email'],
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
  };

  const handleMarkAttendance = () => {
    if (selectedItems?.length == 0) return;

    const selectedParticipants = participantList.filter(participant =>
      selectedItems.includes(participant?.id),
    );

    const payload = {
      eventId: id,
      updateAttendanceMarkParticipantDto: selectedParticipants.map(item => ({
        participantId: item.id,
        attendanceMarked: true,
      })),
    };
    dispatch(
      markAttendanceRequest({
        data: payload,
        async callBack(response: any) {
          setIsUpdateSuccessModalVisible(true);
        },
        async errCallBack(response: any) {
          console.log('errr');
          showToast(
            'error',
            'Fail To Mark Attendance',
            'Fail To Mark Attendance',
          );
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
          title="Add Participant"
          navigation={navigation}
          rightIcon={<Add />}
          onRightIconPress={() => setIsUploadModalVisible(true)}
        />
      }
      bodyChildren={
        <View style={styles.container_2}>
          <Text style={styles.farmerUpload}>
            Participants Upload - {participantList?.length}
          </Text>
          <View style={styles.container}>
            <View style={styles.farmerListContainer}>
              <FlatList
                data={participantList}
                keyExtractor={item => item.id.toString()}
                stickyHeaderIndices={[0]}
                ListHeaderComponent={renderHeader}
                renderItem={renderItem}
                nestedScrollEnabled={true}
                onEndReachedThreshold={0.5}
                ListEmptyComponent={<NoParticipant />}
              />
            </View>
          </View>
          <View style={styles.buttonContainer_2}>
            <Button
              label="Mark Attendance"
              onPress={() => handleMarkAttendance()}
            />
          </View>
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

          {/* mark attendance success modal */}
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
                Attendance Has Been Marked Successfully
              </Text>
              <View style={styles.modalFooter}>
                <Button label={'Close'} onPress={() => handleClose()} />
              </View>
            </View>
          </CrazyModal>
        </View>
      }
    />
  );
};

export default Diffusion_Training_UploadParticipants;
