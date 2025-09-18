// core
import React, {useEffect, useRef, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import Pdf from 'react-native-pdf';
import Video, {VideoRef} from 'react-native-video';

// styles and themes
import {COLORS} from '../../../../../../themes';
import {styles} from './styles';

// Routes
import {useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../../../../routes';

// Redux
import {useAppDispatch, useAppSelector} from '../../../../../../redux/hooks';
import {
  ccmarkAsCompleteRequest_Farmer,
  getCCLessonDetailsRequest_Farmer,
} from '../../../../../../redux/slices/main/farmer/cc/trainingModuleSlice';

// svg icons
import Close from '../../../../../../assets/svg/training/dashboard/closeIcon.svg';
import SuccessLarge from '../../../../../../assets/svg/training/dashboard/successLarge.svg';
import Jpg from '../../../../../../assets/svg/training/jpg.svg';
import Mp4 from '../../../../../../assets/svg/training/mp4.svg';
import PdfSvg from '../../../../../../assets/svg/training/pdf.svg';

// custom components
import BaseContainer from '../../../../../../components/baseContainer';
import Button from '../../../../../../components/button';
import CrazyModal from '../../../../../../components/crazyModal';
import {NavigationHeader} from '../../../../../../components/header';
import {showToast} from '../../../../../../components/toastMessage';

const CC_ViewLesson: React.FC = ({route}: any) => {
  const dispatch = useAppDispatch();
  const ccFarmerDetails = useAppSelector(
    state => state?.ccHomeModuleSliceFarmer?.ccFarmerDetails,
  );

  const navigation = useNavigation<NavigationProp>();
  const {data, previousData, isLastLesson, lessonList} = route.params;
  const {id, eventId} = data;

  // states
  const [lessonDetails, setLessonDetails] = useState<any>(null);
  const videoRef = useRef<VideoRef>(null);
  const [otherLessonList, setOtherLessonList] = useState<any[]>([]);
  const [currentLesson, setCurrentLessson] = useState(id);
  const [isUpdateSuccessModalVisible, setIsUpdateSuccessModalVisible] =
    useState(false);

  const [paramData, setParamData] = useState(data);
  const [previousParamData, setPreviousParamData] = useState(previousData);
  const [isParamLastLesson, setIsParamLastLesson] = useState(isLastLesson);

  const [isFirstLesson, setIsFirstLesson] = useState(false);
  const [isCurrentCompleted, setIsCurrentCompleted] = useState(false);
  const [isPreviousCompleted, setIsPreviousCompleted] = useState(false);

  const [videoDuration, setVideoDuration] = useState(0);
  const [videoProgressPercent, setVideoProgressPercent] = useState(0);
  const [readMore, setReadMore] = useState(false);

  const shouldShowButton = !isCurrentCompleted;
  const shouldDisableButton = !isFirstLesson && !isPreviousCompleted;

  const getLessonDetails = () => {
    dispatch(
      getCCLessonDetailsRequest_Farmer({
        data: {
          lessonId: currentLesson,
          participantId: ccFarmerDetails?.participantId,
          eventId: eventId,
        },
        async callBack(response: any) {
          setLessonDetails(response?.LessonData);
          setOtherLessonList(response?.OtherLessons);
        },
        async errCallBack(error: any) {
          console.error('Error fetching lesson details:', error);
        },
      }),
    );
  };

  const renderItem = ({item, index}: {item: any; index: number}) => {
    if (item?.id == currentLesson) return null;

    const currentIndex = lessonList?.findIndex((l: any) => l.id === item.id);
    const previousItem = currentIndex > 0 ? lessonList[currentIndex - 1] : item;
    const isLastLesson = currentIndex === lessonList.length - 1;

    let lessonIcon = null;
    if (item?.profileType == 'text') {
      lessonIcon = <PdfSvg />;
    } else if (item?.profileType == 'poster') {
      lessonIcon = <Jpg />;
    } else if (item?.profileType == 'video') {
      lessonIcon = <Mp4 />;
    }

    return (
      <TouchableOpacity
        activeOpacity={0.5}
        style={styles.space_1}
        onPress={() => {
          setCurrentLessson(item?.id);
          setParamData(item);
          setPreviousParamData(previousItem);
          setIsParamLastLesson(isLastLesson);
        }}>
        <View style={styles.otherLessonContainer}>{lessonIcon}</View>
        <View>
          <Text numberOfLines={1} style={styles.otherLessonTitle}>
            {item?.title}
          </Text>
          <Text style={styles.duration}>{item?.duration}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  const handleMarkComplete = () => {
    const isVideoCompleted =
      lessonDetails?.profileType == 'video' ? videoProgressPercent >= 95 : true;

    const payload: any = {
      lessonId: currentLesson,
      // participantId: farmerDetails?.id,
      participantId: ccFarmerDetails?.participantId,
      isCompleted: isVideoCompleted,
      eventId: eventId,
      // score: videoProgressPercent,
    };
    if (lessonDetails?.profileType == 'video') {
      payload.score = videoProgressPercent;
    }
    dispatch(
      ccmarkAsCompleteRequest_Farmer({
        data: payload,
        async callBack(response: any) {
          console.log('Mark Completed Res', response);
          setIsUpdateSuccessModalVisible(true);
        },
        async errCallBack(response: any) {
          showToast('error', response, '');
        },
      }),
    );
  };

  const handleClose = () => {
    setIsUpdateSuccessModalVisible(false);
    navigation.goBack();
  };

  // useEffect(() => {
  //   if (
  //     lessonDetails?.profileType === 'video' &&
  //     videoDuration > 0 &&
  //     lessonDetails?.lessonHistory?.[0]?.score
  //   ) {
  //     const percent = parseFloat(lessonDetails.lessonHistory[0].score || '0');
  //     const resumePosition = (percent / 100) * videoDuration;

  //     if (
  //       videoRef.current &&
  //       resumePosition > 0 &&
  //       lessonDetails?.lessonHistory?.[0]?.score <= 95
  //     ) {
  //       videoRef.current.seek(resumePosition);
  //     } else {
  //       videoRef?.current?.seek(0);
  //     }
  //   }
  // }, [lessonDetails, videoDuration]);

  useEffect(() => {
    setOtherLessonList([]);
    getLessonDetails();
    if (videoRef.current) {
      videoRef.current.seek(0);
    }
  }, [currentLesson]);

  useEffect(() => {
    setIsFirstLesson(paramData?.id === previousParamData?.id);
    setIsCurrentCompleted(
      lessonDetails?.cclessonHistory?.[0]?.completionStatus === 'completed',
    );
    setIsPreviousCompleted(
      previousParamData?.cclessonHistory?.[0]?.completionStatus === 'completed',
    );
  }, [paramData, previousParamData, lessonDetails, currentLesson]);

  const renderLessonContent = () => {
    const profileType = lessonDetails?.profileType;

    if (profileType === 'video') {
      return (
        <Video
          source={{
            uri: lessonDetails?.attachementDetails[0]?.attachementLink,
          }}
          ref={videoRef}
          style={styles.videoContainer}
          resizeMode="cover"
          controls={true}
          onLoad={meta => {
            setVideoDuration(meta.duration);
          }}
          onProgress={data => {
            if (videoDuration > 0) {
              const pct = (data.currentTime / videoDuration) * 100;
              setVideoProgressPercent(Math.min(100, Math.floor(pct)));
            }
          }}
          onEnd={() => {
            if (
              lessonDetails?.cclessonHistory[0]?.completionStatus !==
              'completed'
            ) {
              handleMarkComplete();
            }
          }}
        />
      );
    }

    if (profileType === 'poster') {
      return (
        <FastImage
          source={{
            uri: lessonDetails?.attachementDetails[0]?.attachementLink,
            priority: FastImage.priority.high,
            cache: FastImage.cacheControl.immutable,
          }}
          style={{width: '100%', height: 220}}
          resizeMode="contain"
        />
      );
    }

    if (profileType === 'slide_presentation') {
      return <View style={styles.videoContainer}></View>;
    }

    if (profileType === 'text') {
      return (
        <Pdf
          trustAllCerts={false}
          source={{
            uri: lessonDetails?.attachementDetails[0]?.attachementLink,
          }}
          style={styles.imageContainer}
          renderActivityIndicator={() => (
            <ActivityIndicator color={COLORS.primary} size="small" />
          )}
          horizontal={true}
        />
      );
    }

    return null;
  };

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader
          title={lessonDetails?.title}
          navigation={navigation}
        />
      }
      bodyChildren={
        <View style={styles.container}>
          <ScrollView contentContainerStyle={styles.contentContainer_1}>
            <View style={styles.lessonContainer}>{renderLessonContent()}</View>

            <View style={styles.title_3Container}>
              <Text style={styles.title_3}>{lessonDetails?.title}</Text>

              <Text style={styles.description}>
                {(() => {
                  const descriptionLength = lessonDetails?.description?.length;
                  const sliceEnd = readMore ? undefined : 100;
                  return descriptionLength > 100
                    ? lessonDetails?.description?.slice(0, sliceEnd) + ' '
                    : lessonDetails?.description ?? '';
                })()}
                {lessonDetails?.description?.length > 100 && (
                  <Text
                    style={[
                      styles.readMore,
                      {
                        textDecorationLine: 'underline',
                      },
                    ]}
                    onPress={() => setReadMore(prev => !prev)}>
                    {readMore ? 'Read Less' : 'Read More'}
                  </Text>
                )}
              </Text>
            </View>

            {shouldShowButton && (
              <View style={styles.buttonContainer_1}>
                <Button
                  label="Mark As Complete"
                  onPress={handleMarkComplete}
                  disabled={
                    lessonDetails?.profileType == 'video'
                      ? videoProgressPercent <= 95
                      : shouldDisableButton
                  }
                />
              </View>
            )}

            {otherLessonList?.length > 0 && (
              <View>
                <Text style={styles.otherLesson}>Other Lessons</Text>
                <FlatList
                  contentContainerStyle={styles.contentContainer_2}
                  horizontal={true}
                  data={otherLessonList}
                  renderItem={renderItem}
                  keyExtractor={item => item.id.toString()}
                  ListEmptyComponent={<View></View>}
                />
              </View>
            )}
          </ScrollView>

          <CrazyModal isVisible={isUpdateSuccessModalVisible}>
            <View style={styles.closeIconContainer}>
              <TouchableOpacity hitSlop={15} onPress={() => handleClose()}>
                <Close />
              </TouchableOpacity>
            </View>
            <View style={styles.modalContentContainer}>
              <SuccessLarge />
              <Text style={styles.promptContainer}>Success!</Text>
              <Text style={[styles.promptContainer_1, {lineHeight: 35}]}>
                {isParamLastLesson
                  ? 'You have Complete The Diffusion Chapters'
                  : `You have Complete The Chapter-1 - ${lessonDetails?.title}`}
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

export default CC_ViewLesson;
