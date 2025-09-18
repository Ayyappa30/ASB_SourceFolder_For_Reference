// core
import {types} from '@react-native-documents/picker';
import React, {useRef, useState} from 'react';
import {
  Animated,
  ScrollView,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import {scale} from 'react-native-size-matters';
import {TabView} from 'react-native-tab-view';

// styles and themes
import {COLORS, FONTS} from '../../../../../themes';
import {styles} from './styles';

// routes
import {useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../../../routes';

// svg icons

// utility
import {documentPicker} from '../../../../../utility/documentPicker';

// redux
import {useAppDispatch} from '../../../../../redux/hooks';
import {fileUploadRequest} from '../../../../../redux/slices/main/fieldOfficer/diffusion/eventModuleSlice';
import {uploadReport} from '../../../../../redux/slices/main/fieldOfficer/diffusion/reportsAndAnalyticsModuleSlice';

// custom components
import BaseContainer from '../../../../../components/baseContainer';
import FileUploadModal from '../../../../../components/fileUploadModal';
import {MainHeader} from '../../../../../components/header';
import {showToast} from '../../../../../components/toastMessage';
import DiffusionEventReports from './eventReports';
import DiffusionParticipantData from './participantData';
import DiffusionSurveyReports from './surveyReports';
import DiffusionTrainingReports from './trainingReports';

const Diffusion_Reports: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();
  const layout = useWindowDimensions();

  // states
  const [index, setIndex] = useState(0);
  const [isUploadModalVisible, setIsUploadModalVisible] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<any>(null);
  const [isFileUploadLoading, setIsFileUploadLoading] = useState(false);

  // ref
  const tabBarScrollViewRef = useRef<ScrollView | null>(null);

  const renderScene = ({route}: {route: any}) => {
    switch (route.key) {
      case 'first':
        return <DiffusionEventReports />;
      case 'second':
        return <DiffusionParticipantData />;
      case 'third':
        return <DiffusionTrainingReports />;
      case 'fourth':
        return <DiffusionSurveyReports />;

      default:
        return null;
    }
  };

  const routes = [
    {key: 'first', title: 'Event Reports'},
    {key: 'second', title: 'Participant Data'},
    {key: 'third', title: 'Training Reports'},
    {key: 'fourth', title: 'Survey Reports'},
  ];

  const renderTabBar = (props: any) => {
    return (
      <View style={styles.tabBarContainer}>
        <ScrollView
          horizontal
          ref={tabBarScrollViewRef}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.contentContainer}>
          {props.navigationState.routes.map((route: any, i: any) => {
            const isActive = props.navigationState.index === i;
            return (
              <TouchableOpacity
                key={i?.toString()}
                style={{
                  alignItems: 'center',
                }}
                onPress={() => setIndex(i)}>
                <View style={styles.headerContainer}>
                  <Animated.Text
                    style={[
                      isActive
                        ? FONTS.txtStyleFuturaSemiBold(14, COLORS.primary)
                        : FONTS.txtStyleFuturaRegular(14, COLORS.gray_1),
                    ]}>
                    {route.title}
                  </Animated.Text>
                </View>

                {isActive && <View style={styles.underline} />}
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>
    );
  };

  const pickFile = async () => {
    const pickedFile = await documentPicker([
      types.xls,
      types.xlsx,
      types.pdf,
      ...types.csv,
    ]);
    const uploadedFile: any = [pickedFile];
    if (uploadedFile?.length > 0) {
      setIsFileUploadLoading(true);
      const formData = new FormData();
      const durations: any = [];

      uploadedFile?.forEach((file: any) => {
        formData.append('files', file);
        durations.push(file?.duration ?? '1');
      });
      formData.append('duration', durations.join(','));

      dispatch(
        fileUploadRequest({
          data: formData,
          async callBack(response: any) {
            setUploadedFile(response?.successRes[0]);
          },
          async errCallBack(response: any) {
            setUploadedFile(null);
            showToast('error', 'Fail To Upload File', response);
          },
        }),
      ).finally(() => {
        setIsFileUploadLoading(false);
      });
    }
  };

  const handleFileUpload = () => {
    const payload = {
      url: uploadedFile?.key,
      sourceType: 'reports',
      uploadedFileName: decodeURIComponent(uploadedFile?.fileName ?? ''),
      type: uploadedFile?.fileName?.split('.')?.pop()?.toLowerCase(),
      pageCount: uploadedFile?.PageCount,
    };
    dispatch(
      uploadReport({
        data: payload,
        async callBack(response: any) {
          setIsUploadModalVisible(false);
          showToast('success', response?.message, '');
          setUploadedFile(null);
        },
        async errCallBack(error: any) {
          showToast('error', 'Failed to upload reports', '');
        },
      }),
    );
  };

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={<MainHeader navigation={navigation} />}
      bodyChildren={
        <View style={styles.flex_1}>
          <View style={styles.headerTextContainer}>
            <Text style={styles.headerText}>Reports & Analytics</Text>
            {/* <TouchableOpacity
              activeOpacity={0.5}
              hitSlop={15}
              onPress={() => setIsUploadModalVisible(true)}>
              <Add />
            </TouchableOpacity> */}
          </View>
          <TabView
            navigationState={{index, routes}}
            renderScene={renderScene}
            renderTabBar={renderTabBar}
            onIndexChange={newIndex => {
              setIndex(newIndex);
              if (tabBarScrollViewRef.current) {
                tabBarScrollViewRef.current.scrollTo({
                  x: newIndex * scale(80), // Adjust the scroll position based on tab width
                  animated: true,
                });
              }
            }}
            initialLayout={{width: layout.width}}
          />
          <FileUploadModal
            isVisible={isUploadModalVisible}
            handleClose={() => {
              setIsUploadModalVisible(false);
              setUploadedFile(null);
            }}
            pickFile={pickFile}
            supportingFormat="Supported formates: PDF, XLX & CSV"
            uploadedFile={uploadedFile}
            handleRemoveFile={() => setUploadedFile(null)}
            isFileUploading={isFileUploadLoading}
            handleFileUpload={handleFileUpload}
            header="Upload Reports"
          />
        </View>
      }
    />
  );
};

export default Diffusion_Reports;
