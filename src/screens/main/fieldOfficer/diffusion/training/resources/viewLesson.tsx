// core
import React, {useCallback, useRef, useState} from 'react';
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
import {styles} from './styles';

// routes
import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import {
  Diffusion_ViewLessonRouteProp,
  NavigationProp,
} from '../../../../../../routes';

// redux
import {useAppDispatch} from '../../../../../../redux/hooks';
import {getLessonDetailsRequest} from '../../../../../../redux/slices/main/fieldOfficer/diffusion/trainingModuleSlice';

// svg icons
import Edit from '../../../../../../assets/svg/training/edit_1.svg';
import Jpg from '../../../../../../assets/svg/training/jpg.svg';
import Mp4 from '../../../../../../assets/svg/training/mp4.svg';
import PdfIcon from '../../../../../../assets/svg/training/pdf.svg';
import Reading from '../../../../../../assets/svg/training/reading.svg';

// custom components
import BaseContainer from '../../../../../../components/baseContainer';
import {NavigationHeader} from '../../../../../../components/header';
import {COLORS} from '../../../../../../themes';

const Diffusion_ViewLesson: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<Diffusion_ViewLessonRouteProp>();
  const {id, moduleDetails} = route?.params ?? {};

  // states
  const [lessonDetails, setLessonDetails] = useState<any>(null);
  const videoRef = useRef<VideoRef>(null);
  const [otherLessonList, setOtherLessonList] = useState([]);
  const [currentLesson, setCurrentLesson] = useState(id);
  const [readMore, setReadMore] = useState(false);

  const getLessonDetails = () => {
    dispatch(
      getLessonDetailsRequest({
        data: {
          id: currentLesson,
          trainingId: moduleDetails?.id,
        },
        async callBack(response: any) {
          setLessonDetails(response?.LessonData);
          setOtherLessonList(response?.OtherLessons);
        },
        async errCallBack(error: any) {
          console.error('Error fetching modules:', error);
        },
      }),
    );
  };

  const renderItem = ({item}: {item: any}) => {
    if (item?.id == currentLesson) return null;
    let LessonIcon = null;
    if (item?.profileType === 'books') {
      LessonIcon = <PdfIcon />;
    } else if (item?.profileType === 'poster') {
      LessonIcon = <Jpg />;
    } else if (item?.profileType === 'video') {
      LessonIcon = <Mp4 />;
    }

    return (
      <TouchableOpacity
        activeOpacity={0.5}
        style={styles.space_1}
        onPress={() => {
          setCurrentLesson(item?.id);
        }}>
        <View style={styles.otherLessonContainer}>{LessonIcon}</View>
        <View>
          <Text numberOfLines={1} style={styles.otherLessonTitle}>
            {item?.title}
          </Text>
          <Text style={styles.duration}>{item?.duration}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  useFocusEffect(
    useCallback(() => {
      setOtherLessonList([]);
      getLessonDetails();
      if (videoRef.current) {
        videoRef.current.seek(0);
      }
    }, [currentLesson]),
  );
  const renderLessonContent = () => {
    const attachmentLink =
      lessonDetails?.attachementDetails?.[0]?.attachementLink;

    switch (lessonDetails?.profileType) {
      case 'video':
        return (
          <Video
            source={{uri: attachmentLink}}
            ref={videoRef}
            style={styles.videoContainer}
            resizeMode="cover"
            controls
          />
        );
      case 'poster':
        return (
          <FastImage
            source={{
              uri: attachmentLink,
              priority: FastImage.priority.high,
              cache: FastImage.cacheControl.immutable,
            }}
            style={{flex: 1}}
            resizeMode="contain"
          />
        );
      case 'slide_presentation':
        return <View style={styles.videoContainer} />;
      case 'books':
        return (
          <Pdf
            trustAllCerts={false}
            source={{uri: attachmentLink}}
            horizontal
            style={styles.imageContainer}
            renderActivityIndicator={() => (
              <ActivityIndicator color={COLORS.primary} size="small" />
            )}
          />
        );
      default:
        return null;
    }
  };
  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader
          title="Resources"
          navigation={navigation}
          rightIcon={<Edit />}
          onRightIconPress={() =>
            navigation.navigate('diffusion_training_editLesson_fieldOfficer', {
              data: lessonDetails,
              moduleDetails: moduleDetails,
            })
          }
        />
      }
      bodyChildren={
        <View style={styles.container}>
          <ScrollView contentContainerStyle={styles.contentContainer_1}>
            <View style={styles.lessonContainer}>
              <Text style={styles.lessonStyle}>
                Lesson: {lessonDetails?.lessonNumber}
              </Text>
              <Reading />
            </View>
            {renderLessonContent()}

            <View style={styles.title_3Container}>
              <Text style={styles.title_3}>{lessonDetails?.title}</Text>
              <Text style={styles.description}>
                {lessonDetails?.description?.length > 100
                  ? lessonDetails?.description?.slice(
                      0,
                      readMore ? undefined : 100,
                    ) + ' '
                  : lessonDetails?.description ?? ''}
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

            {otherLessonList?.length > 0 && (
              <View>
                <Text style={styles.otherLesson}>Other Lessons</Text>

                <FlatList
                  contentContainerStyle={styles.contentContainer_2}
                  horizontal={true}
                  data={otherLessonList}
                  renderItem={renderItem}
                  keyExtractor={(item: any) => item?.id.toString()}
                  ListEmptyComponent={<View></View>}
                />
              </View>
            )}
          </ScrollView>
        </View>
      }
    />
  );
};

export default Diffusion_ViewLesson;
