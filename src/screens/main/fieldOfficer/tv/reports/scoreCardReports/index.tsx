// core
import React, {ReactNode, useState} from 'react';
import {FlatList, Text, View} from 'react-native';
import {scale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

// routes
import {useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../../../../routes';

// svg icons
import TotalParticipants from '../../../../../../assets/svg/training/dashboard/totalParticipants.svg';
import TotalCompletion from '../../../../../../assets/svg/tv/reports/eligible.svg';

// custom components
import FarmerListHeader from '../../../../../../components/farmerListHeader';
import ParticipantReports from '../../../../../../components/participantReports';

const RenderDetails = ({
  label_1,
  value_1,
  label_2,
  value_2,
}: {
  label_1?: string;
  value_1?: string | ReactNode;
  label_2?: string;
  value_2?: string | ReactNode;
}) => {
  return (
    <View style={styles.infoContainer_2}>
      {/* left part */}
      <View style={styles.infoContainer_3}>
        <View style={[styles.infoContainer_4, styles.infoContainer_5]}>
          <Text style={styles.labelStyle}>{label_1}</Text>
          {typeof value_1 === 'string' ? (
            <Text style={[FONTS.txtStyleFuturaMedium(12, COLORS.green_7)]}>
              {value_1}
            </Text>
          ) : (
            value_1
          )}
        </View>
      </View>
      {/* right part */}
      <View style={[styles.infoContainer_3, {alignItems: 'flex-end'}]}>
        <View style={[styles.infoContainer_4, styles.infoContainer_5]}>
          <Text style={styles.labelStyle}>{label_2}</Text>
          {typeof value_2 === 'string' ? (
            <Text style={[FONTS.txtStyleFuturaMedium(12, COLORS.green_7)]}>
              {value_2}
            </Text>
          ) : (
            value_2
          )}
        </View>
      </View>
    </View>
  );
};

const TV_ScoreCardReports: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();

  //states
  const [statusList] = useState([
    {
      id: 1,
      icon: <TotalParticipants />,
      title: 'Total Score Card',
      count: 80,
    },
    {
      id: 2,
      icon: <TotalCompletion />,
      title: 'Eligible',
      count: 40,
    },
  ]);

  const [participantReportList] = useState([
    {id: '1', eventID: '43566', eventName: 'January_main', eventType: 'Online'},
    {id: '2', eventID: '78745', eventName: 'January_02', eventType: 'Offline'},
    {id: '3', eventID: '08987', eventName: 'Dec_main', eventType: 'Offline'},
    {id: '4', eventID: '23454', eventName: 'Dec_promo', eventType: 'Offline'},
    {id: '5', eventID: '23454', eventName: 'Dec_promo', eventType: 'Offline'},
    {id: '6', eventID: '23454', eventName: 'Dec_promo', eventType: 'Offline'},
  ]);

  const renderItem = ({
    item,
  }: {
    item: {id: number; icon: any; title: string; count: number};
  }) => {
    return (
      <View style={styles.statusContainer}>
        {item?.icon}
        <View style={styles.statusTextContainer}>
          <Text
            style={FONTS.txtStyleFuturaRegular(14, COLORS.gray_1)}
            numberOfLines={1}>
            {item?.title}
          </Text>
          <Text style={FONTS.txtStyleFuturaSemiBold(16, COLORS.primary)}>
            {item?.count}
          </Text>
        </View>
      </View>
    );
  };

  const renderHeader = () => {
    return <FarmerListHeader noOfFarmer={participantReportList?.length} />;
  };

  const renderPracticipantItem = ({item, index}: any) => {
    return (
      <ParticipantReports
        item={item}
        entireData={participantReportList}
        onPressDownload={() => {}}
        navigationTo={() =>
          navigation.navigate('tv_scoreCardReportDetails_fieldOfficer', {})
        }>
        <View>
          <View style={{gap: scale(5)}}>
            <RenderDetails label_1={'Score:'} value_1={'5'} />
          </View>
        </View>
      </ParticipantReports>
    );
  };

  return (
    <View style={styles.flex_1}>
      <View>
        <FlatList
          contentContainerStyle={styles.overViewContentContainer}
          showsVerticalScrollIndicator={false}
          data={statusList}
          renderItem={renderItem}
          keyExtractor={item => item.id.toString()}
        />
      </View>
      <View style={styles.container}>
        <View style={styles.participantListContainer}>
          <FlatList
            data={participantReportList}
            keyExtractor={item => item.id.toString()}
            stickyHeaderIndices={[0]}
            ListHeaderComponent={renderHeader}
            renderItem={renderPracticipantItem}
            ListEmptyComponent={<View></View>}
          />
        </View>
      </View>
    </View>
  );
};

export default TV_ScoreCardReports;
