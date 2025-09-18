// core
import {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import FastImage from 'react-native-fast-image';

// styles and themes
import {COLORS} from '../../../../../../themes';
import {styles} from './styles';

// routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  Diffusion_Survey_SearchParticipantRouteProp,
  NavigationProp,
} from '../../../../../../routes';

// redux
import {useAppDispatch} from '../../../../../../redux/hooks';
import {getSurveyParticipantListRequest} from '../../../../../../redux/slices/main/fieldOfficer/diffusion/surveyModuleSlice';

// utility
import {formatString, getInitials} from '../../../../../../utility/common';

// svg icons
import CheckBox from '../../../../../../assets/svg/approvals/checkbox.svg';
import UnCheckBox from '../../../../../../assets/svg/approvals/uncheckbox.svg';
import Search from '../../../../../../assets/svg/common/search.svg';

// custom components
import BaseContainer from '../../../../../../components/baseContainer';
import Button from '../../../../../../components/button';
import {NavigationHeader} from '../../../../../../components/header';
import InputField from '../../../../../../components/inputField';
import {NoParticipant} from '../../../../../../components/noDataFound';

const Diffusion_Survey_SearchParticipant: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<Diffusion_Survey_SearchParticipantRouteProp>();
  const id = route?.params?.id;
  const surveyId = route?.params?.surveyId;
  const {selectedItems, setSelectedItems} = route?.params ?? {};

  const [searchParticipant, setsearchParticipant] = useState('');
  const [loading, setLoading] = useState(false);
  const [participantList, setParticipantList] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [selectedParticipent, setSelectedParticipent] = useState(
    selectedItems ? selectedItems : [],
  );

  const loadMore = () => {
    if (!loading && hasMore) {
      setPage(prev => prev + 1);
    }
  };

  const getParticipantList = async (targetPage = 1, isFresh = false) => {
    if (loading || (!hasMore && !isFresh)) return;

    setLoading(true);

    dispatch(
      getSurveyParticipantListRequest({
        data: {
          page: targetPage,
          search: searchParticipant,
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
      setLoading(false);
    });
  };

  const toggleSelection = (val: string) => {
    if (selectedParticipent?.includes(val)) {
      setSelectedParticipent(pre => pre.filter(item => item !== val));
    } else {
      const newData = selectedParticipent;
      setSelectedParticipent([...newData, val]);
    }
  };

  const renderItem = ({item}: {item: any}) => {
    const isChecked = selectedParticipent.includes(item.id);

    return (
      <TouchableOpacity
        style={styles.searchItemContainer}
        onPress={() =>
          navigation.navigate(
            'diffusion_survey_participantDetails_fieldOfficer',
            {data: item, surveyId: surveyId},
          )
        }>
        <View style={styles.container_1}>
          <TouchableOpacity
            hitSlop={15}
            activeOpacity={0.5}
            style={[styles.checkboxStyle]}
            onPress={() => {
              toggleSelection(item?.id);
            }}>
            {isChecked ? <CheckBox /> : <UnCheckBox />}
          </TouchableOpacity>
          {item?.profileImageUrl ? (
            <FastImage
              source={{
                uri: item?.profileImageUrl,
                priority: FastImage.priority.high,
                cache: FastImage.cacheControl.immutable,
              }}
              style={styles.searchParticipantImg}
            />
          ) : (
            <View style={[styles.searchParticipantImg, styles.letterStyle]}>
              <Text style={styles.letterTxt}>
                {getInitials(item?.participantName)}
              </Text>
            </View>
          )}
          <Text style={styles.participantName}>
            {formatString(item?.participantName)}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      setPage(1);
      setHasMore(true);
      setParticipantList([]);
      getParticipantList(1, true); // fetch new search result
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [searchParticipant]);

  useEffect(() => {
    if (page !== 1) getParticipantList(page);
  }, [page]);

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader title="Search Participant" navigation={navigation} />
      }
      bodyChildren={
        <View style={styles.flex_1}>
          <View style={styles.container}>
            <InputField
              placeholder="Search Participant"
              placeholderTextColor={COLORS.gray_1}
              value={searchParticipant}
              onChange={value => {
                setsearchParticipant(value);
              }}
              leftIcon={<Search />}
            />
          </View>

          <FlatList
            contentContainerStyle={styles.contentContainer}
            data={participantList}
            renderItem={renderItem}
            keyExtractor={item => item.id.toString()}
            ListEmptyComponent={!loading ? <NoParticipant /> : null}
            onEndReached={loadMore}
            onEndReachedThreshold={0.5}
            ListFooterComponent={
              loading ? (
                <ActivityIndicator size="small" color={COLORS.primary} />
              ) : null
            }
          />
          <Button
            label="Submit"
            // type="outlined"
            buttonStyle={styles.searchButton}
            onPress={() => {
              if (setSelectedItems) {
                setSelectedItems(selectedParticipent);
              }
              navigation.goBack();
            }}
          />
        </View>
      }
    />
  );
};

export default Diffusion_Survey_SearchParticipant;
