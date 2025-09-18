import React, {useCallback, useState} from 'react';
import {
  FlatList,
  Linking,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

// styles and themes
import {COLORS} from '../../../themes';
import {styles} from './styles';

// routes
import {useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../routes';

// svg icons
import Search from '../../../assets/svg/common/search.svg';
import Call from '../../../assets/svg/support/call.svg';
import Event from '../../../assets/svg/support/event.svg';
import Minus from '../../../assets/svg/support/minus.svg';
import Plus from '../../../assets/svg/support/plus.svg';
import Survey from '../../../assets/svg/support/survey.svg';
import Training from '../../../assets/svg/support/training.svg';
import Close from '../../../assets/svg/common/close.svg';
import CallPopUp from '../../../assets/svg/support/callPopup.svg';

// custom components
import BaseContainer from '../../../components/baseContainer';
import {NavigationHeader} from '../../../components/header';
import InputField from '../../../components/inputField';
import CrazyModal from '../../../components/crazyModal';
import Button from '../../../components/button';

interface ItemType {
  id: string;
  question: string;
  answer: string;
}

const FieldOfficerSupport: React.FC = () => {
  const questionAbout = [
    {
      id: '1',
      title: 'Survey',
      icon: <Survey />,
      backgroundColor: COLORS.blue_5,
    },
    {
      id: '2',
      title: 'Training',
      icon: <Training />,
      backgroundColor: COLORS.green_10,
    },
    {id: '3', title: 'Event', icon: <Event />, backgroundColor: COLORS.red_6},
  ];

  const frequentlyAskedQuestions = [
    {
      id: '1',
      question: `How to use the app?`,
      answer: `Open the ASB app to get started and follow the steps.`,
    },
    {
      id: '2',
      question: `How to add an event in the farmers training?`,
      answer: `Open the ASB app to get started and follow the steps.`,
    },
    {
      id: '3',
      question: `How to do desktop and field verification in this app?`,
      answer: `Open the ASB app to get started and follow the steps.`,
    },
    {
      id: '4',
      question: `How to share training resourses to farmers?`,
      answer: `Open the ASB app to get started and follow the steps.`,
    },
    {
      id: '5',
      question: `How to share training resourses to farmers?`,
      answer: `Open the ASB app to get started and follow the steps.`,
    },
    {
      id: '6',
      question: `How to share training resourses to farmers?`,
      answer: `Open the ASB app to get started and follow the steps.`,
    },
    {
      id: '7',
      question: `How to share training resourses to farmers?`,
      answer: `Open the ASB app to get started and follow the steps.`,
    },
  ];

  const navigation = useNavigation<NavigationProp>();

  // states
  const [searchText, setSearchText] = useState('');
  const [selectedItem, setSelectedItem] = useState<string[]>([]);
  const [isCall, setIsCall] = useState(false);

  const toggleSection = (isSelected: boolean, item: ItemType) => {
    if (isSelected) {
      setSelectedItem(prev => prev.filter(itemId => itemId !== item?.id));
    } else {
      setSelectedItem(prev => [...prev, item?.id]);
    }
  };

  const onPressCall = useCallback(() => {
    setIsCall(true);
  }, []);

  const onPressClose = useCallback(() => setIsCall(false), []);
  const onSubmit = useCallback(() => {
    Linking.openURL('tel:+60 2486138137');
    setIsCall(false);
  }, []);

  const renderItem = ({
    item,
  }: {
    item: {icon: any; backgroundColor: string; title: string};
  }) => {
    return (
      <TouchableOpacity
        activeOpacity={0.5}
        style={[
          styles.questionAbtContainer,
          {backgroundColor: item?.backgroundColor},
        ]}>
        {item?.icon}
        <View style={styles.space}>
          <Text numberOfLines={1} style={styles.questionAbt}>
            Questions about
          </Text>
          <Text numberOfLines={1} style={styles.title_1}>
            {item?.title}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  const renderFAQ = ({item}: {item: ItemType}) => {
    const isSelected = selectedItem.includes(item?.id);
    return (
      <View style={styles.faqContainer}>
        <View style={styles.questionContainer}>
          <Text style={styles.question}>{item?.question}</Text>
          <TouchableOpacity
            activeOpacity={0.5}
            hitSlop={15}
            onPress={() => toggleSection(isSelected, item)}>
            {isSelected ? <Minus /> : <Plus />}
          </TouchableOpacity>
        </View>
        {isSelected && (
          <View style={styles.answerContainer}>
            <Text style={styles.answer}>{item?.answer}</Text>
          </View>
        )}
      </View>
    );
  };

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader
          title="Support"
          navigation={navigation}
          rightIcon={<Call />}
          onRightIconPress={onPressCall}
        />
      }
      bodyChildren={
        <>
          <ScrollView
            style={styles.flex_1}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              flexGrow: 1,
              // paddingBottom: moderateScale(20),
            }}>
            <View style={styles.container}>
              <Text style={styles.title}>How can we help you?</Text>
              <View style={styles.space_1}>
                <InputField
                  placeholder="Search Keyword"
                  placeholderTextColor={COLORS.gray_1}
                  value={searchText}
                  onChange={value => {
                    setSearchText(value);
                  }}
                  leftIcon={<Search />}
                />
              </View>
            </View>
            <View>
              <FlatList
                contentContainerStyle={styles.contentContainer}
                horizontal={true}
                data={questionAbout}
                renderItem={renderItem}
                keyExtractor={item => item.id.toString()}
                ListEmptyComponent={<View></View>}
              />
            </View>

            <View>
              <Text style={styles.faq}>Frequently Asked Questions</Text>
              <FlatList
                contentContainerStyle={styles.contentContainer_1}
                nestedScrollEnabled={true}
                data={frequentlyAskedQuestions}
                renderItem={renderFAQ}
                keyExtractor={item => item.id.toString()}
                ListEmptyComponent={<View></View>}
              />
            </View>
          </ScrollView>
          <CrazyModal
            isVisible={isCall}
            modalContainerStyle={styles.modalContainer}>
            <View style={styles.closeContainer}>
              <TouchableOpacity onPress={onPressClose}>
                <Close />
              </TouchableOpacity>
            </View>
            <View style={styles.modalContentContainer}>
              <CallPopUp />
              <Text style={styles.successContent}>Customer Support</Text>
              <Text style={styles.successHeader}>+60 2486138137</Text>
            </View>
            <Button
              buttonStyle={styles.SuccessButton}
              label="Call Now"
              onPress={onSubmit}
            />
          </CrazyModal>
        </>
      }
    />
  );
};

export default FieldOfficerSupport;
