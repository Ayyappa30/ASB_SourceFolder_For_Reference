import {useNavigation, useRoute} from '@react-navigation/native';
import moment from 'moment';
import React, {useState} from 'react';
import {ScrollView, Text, TouchableOpacity, View} from 'react-native';
import FastImage from 'react-native-fast-image';
import BaseContainer from '../../../../../../components/baseContainer';
import {NavigationHeader} from '../../../../../../components/header';
import ProgressBar from '../../../../../../components/progressBar';
import {
  CC_ApprovalDetailRouteProp,
  NavigationProp,
} from '../../../../../../routes';
import {COLORS, FONTS} from '../../../../../../themes';
import {formatString, getInitials} from '../../../../../../utility/common';
import {styles} from './styles';

type Props = {};
const RenderProfile: React.FC<{participantDetails: any}> = ({
  participantDetails,
}) => {
  return (
    <View style={styles.profileContainerMain}>
      <View style={styles.nameContainer}>
        <View style={styles.profileInnerContainer}>
          {participantDetails?.profileImage ? (
            <FastImage
              source={{
                uri: participantDetails?.profileImage,
                priority: FastImage.priority.high,
                cache: FastImage.cacheControl.immutable,
              }}
              style={styles.farmerImage}
            />
          ) : (
            <View style={[styles.farmerImage, styles.letterStyle]}>
              <Text style={styles.letterTxt}>{getInitials('John Doe')}</Text>
            </View>
          )}
          <View style={styles.farmerDetailsContainer}>
            <Text numberOfLines={1} style={styles.farmerName}>
              {'John Doe'}
            </Text>
            <Text style={styles.farmerId}>{`Participant ID#00222`}</Text>
          </View>
        </View>
      </View>
      <View style={styles.hr} />
      <View style={styles.percentageContainer}>
        <View style={styles.phasePercentageContainer}>
          <View style={styles.percentageTitle}>
            <Text style={[FONTS.txtStyleFuturaSemiBold(12, COLORS.black_3)]}>
              Phase: Certificate & Compliance
            </Text>
            <Text style={[FONTS.txtStyleFuturaMedium(10, COLORS.gray_7)]}>
              100%
            </Text>
          </View>
          <ProgressBar barColor={COLORS.green_7} percentage="100%" />
        </View>
        <View style={styles.liPercentageContainer}>
          <View style={styles.percentageTitle}>
            <Text style={[FONTS.txtStyleFuturaSemiBold(12, COLORS.black_3)]}>
              LI
            </Text>
          </View>
          <ProgressBar barColor={COLORS.orange_5} percentage="0" />
        </View>
      </View>
    </View>
  );
};

const RenderDetails = ({
  label_1,
  value_1,
  label_2,
  value_2,
  customValueStyle,
  touchable = true,
  onPress_1,
  onPress_2,
  customValue2Style,
}: {
  label_1?: string;
  value_1?: string;
  label_2?: string;
  value_2?: string;
  customValueStyle?: object;
  touchable?: boolean;
  onPress_1?: () => void;
  onPress_2?: () => void;
  customValue2Style?: object;
}) => {
  return (
    <View style={styles.infoContainer_1}>
      {/* left part */}
      {label_1 && (
        <View style={styles.infoContainer_2}>
          <View style={styles.infoContainer_3}>
            <Text style={styles.labelStyle}>{label_1}</Text>
            <TouchableOpacity disabled={touchable} onPress={onPress_1}>
              <Text style={[styles.valueStyle, customValueStyle]}>
                {label_1 === 'Mail ID'
                  ? value_1 ?? '-'
                  : formatString(value_1) || '-'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
      {/* right part */}
      {label_2 && (
        <View style={styles.infoContainer_2}>
          <View style={styles.infoContainer_3}>
            <Text style={styles.labelStyle}>{label_2}</Text>
            <TouchableOpacity disabled={touchable} onPress={onPress_2}>
              <Text style={[styles.valueStyle, customValue2Style]}>
                {formatString(value_2) ?? '-'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
};

const CC_ApprovalDetail: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<CC_ApprovalDetailRouteProp>();

  const [participantDetails] = useState<any>(null);

  const _renderDataCollectionDetail = () => {
    return (
      <View style={styles.infoContainer}>
        <RenderDetails
          label_1={'Mail ID'}
          value_1={participantDetails?.emailId}
          label_2={'Field Officer Assigned'}
          value_2={participantDetails?.gender}
        />
        <RenderDetails
          label_1={'Contact Number'}
          value_1={participantDetails?.emailId}
          label_2={'Approval Date'}
          value_2={moment().format('DD-MM-YYYY')}
        />
        <RenderDetails
          label_1={'Participant IC Number'}
          value_1={participantDetails?.emailId}
          label_2={'Approved By'}
          value_2={'-'}
        />
        <RenderDetails
          label_1={'Location'}
          value_1={participantDetails?.emailId}
        />
      </View>
    );
  };
  const _renderAuditDetail = () => {
    return (
      <>
        <View style={styles.infoContainer}>
          <RenderDetails
            label_1={'Mail ID'}
            value_1={participantDetails?.emailId}
            label_2={'Gender'}
            value_2={participantDetails?.gender}
          />
          <RenderDetails
            label_1={'Contact Number'}
            value_1={participantDetails?.emailId}
            label_2={'Participant Type'}
            value_2={participantDetails?.emailId}
          />
          <RenderDetails
            label_1={'Participant Age'}
            value_1={participantDetails?.emailId}
            label_2={'Participant Status'}
            value_2={'-'}
          />
          <RenderDetails
            label_1={'Participant IC Number'}
            value_1={participantDetails?.emailId}
            label_2={'Field Officer Assigned'}
            value_2={participantDetails?.emailId}
          />
          <RenderDetails
            label_1={'Collection Center'}
            value_1={participantDetails?.emailId}
            label_2={'Organisation'}
            value_2={participantDetails?.emailId}
          />
        </View>
        <View style={styles.space} />
        <View style={styles.infoContainer}>
          <RenderDetails
            label_1={'Approval Date'}
            value_1={moment().format('DD-MM-YYYY')}
            label_2={'Approved By'}
            value_2={participantDetails?.emailId}
          />
        </View>
      </>
    );
  };
  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader title="Participant" navigation={navigation} />
      }
      bodyChildren={
        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.bodyContentContainer}>
          <View style={{flex: 1}}>
            <View style={{flex: 1}}>
              <View style={styles.profileContainer}>
                <RenderProfile participantDetails={participantDetails} />
              </View>
              <View style={styles.space} />
              {route?.params?.fromDataCollection
                ? _renderDataCollectionDetail()
                : _renderAuditDetail()}
            </View>
          </View>
        </ScrollView>
      }
    />
  );
};

export default CC_ApprovalDetail;
