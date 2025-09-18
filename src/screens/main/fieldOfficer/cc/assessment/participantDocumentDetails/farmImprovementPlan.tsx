// core
import React from 'react';
import {FlatList, ScrollView, Text, View} from 'react-native';
import FastImage from 'react-native-fast-image';
import {moderateScale, scale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

// routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  CC_FarmImprovementPlanRouteProp,
  NavigationProp,
} from '../../../../../../routes';

// utility
import {formatString, getInitials} from '../../../../../../utility/common';

// custom components
import BaseContainer from '../../../../../../components/baseContainer';
import {NavigationHeader} from '../../../../../../components/header';

const RenderProfile = ({participantDetails}: {participantDetails: any}) => {
  return (
    <View style={styles.nameContainer}>
      {participantDetails?.profileImageUrl ? (
        <FastImage
          source={{
            uri: participantDetails?.profileImageUrl,
            priority: FastImage.priority.high,
            cache: FastImage.cacheControl.immutable,
          }}
          style={styles.farmerImage}
        />
      ) : (
        <View style={[styles.farmerImage, styles.letterStyle]}>
          <Text style={styles.letterTxt}>
            {getInitials(participantDetails?.participantName)}
          </Text>
        </View>
      )}
      <View style={styles.farmerDetailsContainer}>
        <Text numberOfLines={1} style={styles.farmerName}>
          {formatString(participantDetails?.participantName)}
        </Text>
        {participantDetails?.id && (
          <Text
            style={
              styles.farmerId
            }>{`Participant ID#${participantDetails?.id}`}</Text>
        )}
      </View>
      <View style={styles.statusContainer}>
        <Text
          style={[
            FONTS.txtStyleFuturaMedium(12, COLORS.green_7),
            {marginLeft: moderateScale(5)},
          ]}>
          Eligible
        </Text>
      </View>
    </View>
  );
};

const RenderDetails = ({label, value}: {label?: string; value?: string}) => {
  return (
    <View style={styles.infoContainer_8}>
      <Text style={FONTS.txtStyleFuturaMedium(14, COLORS.gray_8)}>{label}</Text>
      <View style={styles.noContainer}>
        <Text style={FONTS.txtStyleFuturaMedium(14, COLORS.black)}>
          {value}
        </Text>
      </View>
    </View>
  );
};

const CC_FarmImprovementPlan: React.FC = () => {
  const gapData = [
    {
      no: '1',
      gap: 'KEHILANGAN HASIL TANAMAN',
      status: 'Tiada tandan busuk/biji relai yang tidak dikutip.',
      matlamat:
        'Biji relai perlu dikutip dan tandan busuk perlu dibuang bagi mengelakkan kehilangan hasil serta memastikan pokok kekal sihat dan produktif.',
      audit1: '1',
      audit2: '1',
    },
    {
      no: '2',
      gap: 'SUSUNAN PELEPAH',
      status:
        'Pelepah disusun menegak/melintang di setiap barisan pokok dan tiada susunan pelepah baru seperti yang disarankan.',
      matlamat:
        'Susunan pelepah yang sesuai atau berbentuk U/C/L seperti yang disarankan, sebagai kawasan pembajaan untuk pokok matang. Bahagian petol pelepah yang berduri harus disusun ke arah timbunan pelepah dan menjauhi laluan pekerja.',
      audit1: '1',
      audit2: '2',
    },
    {
      no: '3',
      gap: 'MERUMPUT BULATAN',
      status: 'Bulatan pokok sawit dalam keadaan bersih.',
      matlamat:
        'Bulatan pokok sawit (~2 m radius) dalam keadaan bersih untuk mudahkan kutipan buah-buah relai dan tandan.',
      audit1: '1',
      audit2: '1',
    },
    {
      no: '4',
      gap: 'TEMPAT PENGUMPULAN TANDAN',
      status:
        'Kawasan pengumpulan tandan sudah beralas atau bersih dan buah relai dikutip bersih.',
      matlamat:
        'Tempat pengumpulan tandan bersih daripada rumpai dan biji relai selepas semua hasil sawit telah diangkut keluar dari kebun.',
      audit1: '1',
      audit2: '1',
    },
  ];

  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<CC_FarmImprovementPlanRouteProp>();
  const participantDetails = route?.params?.participantDetails;
  const groupDetails = route?.params?.groupDetails;
  console.log(groupDetails);

  const renderItem = ({item}: any) => (
    <View style={styles.row}>
      <Text style={[styles.cell, {width: scale(44), textAlign: 'center'}]}>
        {item.no}
      </Text>
      <Text style={[styles.cell, {width: scale(212)}]}>{item.gap}</Text>
      <Text style={[styles.cell, {width: scale(231)}]}>{item.status}</Text>
      <Text style={[styles.cell, {width: scale(410)}]}>{item.matlamat}</Text>
      <Text style={[styles.cell, {width: scale(80), textAlign: 'center'}]}>
        {item.audit1}
      </Text>
      <Text style={[styles.cell, {width: scale(94), textAlign: 'center'}]}>
        {item.audit2}
      </Text>
    </View>
  );

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader
          title="Farm Improvement Plan"
          navigation={navigation}
        />
      }
      bodyChildren={
        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.bodyContentContainer}>
          <View style={{flex: 1}}>
            <View style={{flex: 1}}>
              <RenderProfile participantDetails={participantDetails} />
              <View style={styles.infoContainer_5}>
                <View style={{gap: scale(12)}}>
                  <Text style={FONTS.txtStyleFuturaSemiBold(18, COLORS.black)}>
                    KAD SKOR PELAN PEMBANGUNAN KEBUN
                  </Text>
                  <RenderDetails
                    label={'ID PERTANIAGA'}
                    value={'0987-09-0987'}
                  />

                  <RenderDetails label={'NO. LOT KEBUN'} value={'11:AM'} />

                  <RenderDetails
                    label={'TARIKH LAWATAN'}
                    value={'16/06/2025'}
                  />
                </View>

                <View style={styles.infoContainer_6}>
                  <Text style={FONTS.txtStyleFuturaMedium(14, COLORS.black)}>
                    FASA 3 BULAN
                  </Text>

                  <ScrollView horizontal>
                    <View>
                      <View style={[styles.row, styles.header]}>
                        <Text style={[styles.headerCell, {width: scale(44)}]}>
                          No
                        </Text>
                        <Text style={[styles.headerCell, {width: scale(212)}]}>
                          GAP
                        </Text>
                        <Text style={[styles.headerCell, {width: scale(231)}]}>
                          Status
                        </Text>
                        <Text style={[styles.headerCell, {width: scale(410)}]}>
                          Matlamat
                        </Text>
                        <Text style={[styles.headerCell, {width: scale(80)}]}>
                          Audit 1
                        </Text>
                        <Text style={[styles.headerCell, {width: scale(94)}]}>
                          Audit 2
                        </Text>
                      </View>
                      <FlatList
                        data={gapData}
                        renderItem={renderItem}
                        keyExtractor={item => item.no}
                      />
                    </View>
                  </ScrollView>
                </View>

                <View style={styles.infoContainer_6}>
                  <Text style={FONTS.txtStyleFuturaMedium(14, COLORS.black)}>
                    FASA 6 BULAN
                  </Text>

                  <ScrollView horizontal>
                    <View>
                      <View style={[styles.row, styles.header]}>
                        <Text style={[styles.headerCell, {width: scale(44)}]}>
                          No
                        </Text>
                        <Text style={[styles.headerCell, {width: scale(212)}]}>
                          GAP
                        </Text>
                        <Text style={[styles.headerCell, {width: scale(231)}]}>
                          Status
                        </Text>
                        <Text style={[styles.headerCell, {width: scale(410)}]}>
                          Matlamat
                        </Text>
                        <Text style={[styles.headerCell, {width: scale(80)}]}>
                          Audit 1
                        </Text>
                        <Text style={[styles.headerCell, {width: scale(94)}]}>
                          Audit 2
                        </Text>
                      </View>
                      <FlatList
                        data={gapData}
                        renderItem={renderItem}
                        keyExtractor={item => item.no}
                      />
                    </View>
                  </ScrollView>
                </View>

                <View style={styles.infoContainer_6}>
                  <Text style={FONTS.txtStyleFuturaMedium(14, COLORS.black)}>
                    FASA 12 BULAN
                  </Text>

                  <ScrollView horizontal>
                    <View>
                      <View style={[styles.row, styles.header]}>
                        <Text style={[styles.headerCell, {width: scale(44)}]}>
                          No
                        </Text>
                        <Text style={[styles.headerCell, {width: scale(212)}]}>
                          GAP
                        </Text>
                        <Text style={[styles.headerCell, {width: scale(231)}]}>
                          Status
                        </Text>
                        <Text style={[styles.headerCell, {width: scale(410)}]}>
                          Matlamat
                        </Text>
                        <Text style={[styles.headerCell, {width: scale(80)}]}>
                          Audit 1
                        </Text>
                        <Text style={[styles.headerCell, {width: scale(94)}]}>
                          Audit 2
                        </Text>
                      </View>
                      <FlatList
                        data={gapData}
                        renderItem={renderItem}
                        keyExtractor={item => item.no}
                      />
                    </View>
                  </ScrollView>
                </View>
              </View>

              <View style={styles.space} />
            </View>
          </View>
        </ScrollView>
      }
    />
  );
};

export default CC_FarmImprovementPlan;
