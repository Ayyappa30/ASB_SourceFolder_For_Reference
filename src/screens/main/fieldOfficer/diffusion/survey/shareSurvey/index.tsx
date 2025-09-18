import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

// Styles
import {COLORS} from '../../../../../../themes';
import {styles} from './styles';

// Routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  Diffusion_ShareSurveyRouteProp,
  NavigationProp,
} from '../../../../../../routes';

// Redux
import {useAppDispatch} from '../../../../../../redux/hooks';
import {
  getSurveyParticipantListRequest,
  sendSurveyRequest,
} from '../../../../../../redux/slices/main/fieldOfficer/diffusion/surveyModuleSlice';

// SVG Icons
import Search from '../../../../../../assets/svg/common/search.svg';
import NoFarmer from '../../../../../../assets/svg/event/noFarmer.svg';
import Close1 from '../../../../../../assets/svg/training/dashboard/closeIcon.svg';
import SuccessLarge from '../../../../../../assets/svg/training/dashboard/successLarge.svg';

// Custom components
import BaseContainer from '../../../../../../components/baseContainer';
import Button from '../../../../../../components/button';
import CrazyModal from '../../../../../../components/crazyModal';
import FarmerCard from '../../../../../../components/farmerCard';
import FarmerListHeader from '../../../../../../components/farmerListHeader';
import {NavigationHeader} from '../../../../../../components/header';
import {showToast} from '../../../../../../components/toastMessage';

const RenderEmptyList = () => {
  return (
    <View style={styles.emptyListContainer}>
      <NoFarmer />
      <Text style={styles.noFarmerText}>There are no Participants</Text>
    </View>
  );
};

const Diffusion_ShareSurvey: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<Diffusion_ShareSurveyRouteProp>();
  const id = route?.params?.id;
  const surveyId = route?.params?.surveyId;
  const share: boolean = route?.params?.share || false;

  // States
  const [participantList, setParticipantList] = useState<any[]>([]);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [isHeaderChecked, setIsHeaderChecked] = useState(false);
  const [bottomLoader, setBottomLoader] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isUpdateSuccessModalVisible, setIsUpdateSuccessModalVisible] =
    useState(false);

  const getParticipantList = async (targetPage = 1, isFresh = false) => {
    if (bottomLoader || (!hasMore && !isFresh)) return;

    setBottomLoader(true);

    dispatch(
      getSurveyParticipantListRequest({
        data: {
          page: targetPage,
          search: '',
          id: id,
        },
        async callBack(response: any) {
          const newData =
            Array.isArray(response?.data) && response?.data?.length > 0
              ? response?.data
              : [];
          const meta = response?.meta;

          setHasMore(meta?.hasNextPage ?? false);
          setParticipantList(prev =>
            targetPage === 1 ? newData : [...prev, ...newData],
          );
        },
        async errCallBack(error: any) {
          console.error('Error fetching modules:', error);
        },
      }),
    ).finally(() => {
      setBottomLoader(false);
    });
  };

  const loadMore = () => {
    if (!bottomLoader && hasMore) {
      setPage(prev => prev + 1);
    }
  };

  // Toggle selection for individual items
  const toggleSelection = (id: string) => {
    setSelectedItems(prev =>
      prev.includes(id) ? prev.filter(itemId => itemId !== id) : [...prev, id],
    );
  };

  // Helper functions to update selected items
  const addParticipantToSelection = (itemId: string) => {
    setSelectedItems(prev =>
      prev.includes(itemId) ? [...prev] : [...prev, itemId],
    );
  };

  const removeParticipantFromSelection = (itemId: string) => {
    setSelectedItems(prev => prev.filter(id => id !== itemId));
  };

  // Toggle header checkbox separately
  const toggleHeaderCheck = () => {
    setIsHeaderChecked(!isHeaderChecked);
    if (!isHeaderChecked) {
      participantList.forEach(item => {
        addParticipantToSelection(item?.id);
      });
    } else {
      participantList.forEach(item => {
        removeParticipantFromSelection(item?.id);
      });
    }
  };

  const renderHeader = () => {
    return (
      <FarmerListHeader
        title={'Registered Participants'}
        noOfFarmer={participantList?.length}
        checkBox
        isHeaderChecked={isHeaderChecked}
        toggleHeaderCheck={toggleHeaderCheck}
        rightIcon={<Search />}
        headerRightIconPress={() =>
          navigation.navigate(
            'diffusion_survey_searchParticipant_fieldOfficer',
            {
              id: id,
              surveyId: surveyId,
              selectedItems: selectedItems,
              setSelectedItems: setSelectedItems,
            },
          )
        }
      />
    );
  };

  const renderItem = ({item}: {item: any}) => {
    return (
      <FarmerCard
        item={item}
        checkBox
        share={share}
        selectedItems={selectedItems}
        toggleSelection={toggleSelection}
        navigationTo={() => {
          if (!share) {
            navigation.navigate(
              'diffusion_survey_participantDetails_fieldOfficer',
              {data: item, surveyId: surveyId, eventId: id},
            );
          }
        }}
      />
    );
  };

  const handleSendSurvey = () => {
    if (selectedItems?.length == 0) return;

    const selectedParticipants = participantList.filter(participant =>
      selectedItems.includes(participant?.id),
    );
    const payload = {
      eventId: id,
      surveyId: surveyId,
      participantData: selectedParticipants.map(item => ({
        Participantname: item?.participantName,
        ParticipantId: item?.id,
        Contact: item?.participantMobileNumber,
      })),
    };
    dispatch(
      sendSurveyRequest({
        data: payload,
        async callBack(response: any) {
          setIsUpdateSuccessModalVisible(true);
          if (response?.messag) {
            showToast('success', response?.message, '');
          } else {
            showToast('success', 'Link Send Successfully', '');
          }
        },
        async errCallBack(response: any) {
          console.log('errr');
          if (typeof response === 'string') {
            showToast('error', response, '');
          } else {
            showToast('error', 'Failed To Send Link', '');
          }
        },
      }),
    );
  };

  const handleClose = () => {
    setIsUpdateSuccessModalVisible(false);
    navigation.goBack();
  };

  useEffect(() => {
    getParticipantList(1, true);
  }, []);

  useEffect(() => {
    if (page !== 1) getParticipantList(page);
  }, [page]);

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader title="Share Survey" navigation={navigation} />
      }
      bodyChildren={
        <View style={styles.flex_1}>
          <View style={styles.container_2}>
            <View style={styles.farmerListContainer}>
              <FlatList
                data={participantList}
                keyExtractor={item => item.id.toString()}
                stickyHeaderIndices={[0]}
                ListHeaderComponent={renderHeader}
                renderItem={renderItem}
                nestedScrollEnabled={true}
                onEndReachedThreshold={0.5}
                onEndReached={loadMore}
                ListEmptyComponent={<RenderEmptyList />}
                ListFooterComponent={
                  bottomLoader ? (
                    <View style={{marginVertical: 10}}>
                      <ActivityIndicator size="small" color={COLORS.primary} />
                    </View>
                  ) : null
                }
              />
            </View>
          </View>
          <View style={styles.buttonContainer}>
            <Button
              label="Send Survey Link"
              onPress={() => handleSendSurvey()}
            />
          </View>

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
                Survey Has Been Successfully Sent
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

export default Diffusion_ShareSurvey;
