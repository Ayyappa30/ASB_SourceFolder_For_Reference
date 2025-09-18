// core
import React from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import {verticalScale} from 'react-native-size-matters';

// styles and themes
import {styles} from './styles';
import {COLORS} from '../../themes';

// svg icons
import CheckBox from '../../assets/svg/approvals/checkbox.svg';
import UnCheckBox from '../../assets/svg/approvals/uncheckbox.svg';
import Back from '../../assets/svg/common/leftArrow_1.svg';
import Search from '../../assets/svg/common/search.svg';

// custom components
import InputField from '../inputField';

interface FarmerListHeaderProps {
  noOfFarmer?: string | number;
  toggleHeaderCheck?: () => void;
  isHeaderChecked?: boolean;
  checkBox?: boolean;
  headerRightIconPress?: () => void;
  rightIcon?: any;
  customHeaderStyle?: object;
  customRightIcon?: object;
  title?: string;
  disabled?: boolean;
  rightIcon_1?: any;
  customRight_1Icon?: object;
  headerRightIcon_1Press?: () => void;
  showSearch?: boolean;
  searchText?: string;
  setSearchText?: (text: string) => void;
  onBackFromSearch?: () => void;
  disableRightIcon_1?: boolean;
  disableRightIcon?: boolean;
}

const FarmerListHeader: React.FC<FarmerListHeaderProps> = ({
  noOfFarmer,
  toggleHeaderCheck,
  isHeaderChecked,
  checkBox = false,
  headerRightIconPress,
  rightIcon,
  customHeaderStyle,
  customRightIcon,
  title = 'Participants',
  disabled = false,
  rightIcon_1,
  customRight_1Icon,
  headerRightIcon_1Press,
  showSearch = false,
  searchText = '',
  setSearchText,
  onBackFromSearch,
  disableRightIcon_1 = false,
  disableRightIcon= false,
}) => {
  return (
    <View style={[styles.container, customHeaderStyle]}>
      {showSearch ? (
        <View style={styles.searchOptionContainer}>
          <TouchableOpacity
            activeOpacity={0.5}
            hitSlop={15}
            onPress={() => onBackFromSearch && onBackFromSearch()}>
            <Back />
          </TouchableOpacity>
          <View style={{flex: 1}}>
            <InputField
              containerStyle={{marginVertical: 0}}
              inputBoxStyle={{height: verticalScale(30)}}
              placeholder="Search Participants"
              placeholderTextColor={COLORS.gray_1}
              value={searchText}
              onChange={setSearchText}
              leftIcon={<Search />}
            />
          </View>
        </View>
      ) : (
        <>
          <View style={styles.container_1}>
            {checkBox && (
              <TouchableOpacity
                hitSlop={15}
                activeOpacity={0.5}
                disabled={disabled}
                style={styles.checkboxStyle}
                onPress={() => toggleHeaderCheck && toggleHeaderCheck()}>
                {isHeaderChecked ? <CheckBox /> : <UnCheckBox />}
              </TouchableOpacity>
            )}
            <Text style={styles.farmerText}>
              {title ?? 'Participants'}
              <Text style={styles.countStyle}>{`(${noOfFarmer})`}</Text>
            </Text>
          </View>
          {(rightIcon || rightIcon_1) && (
            <View style={styles.rightIconContainer}>
              <TouchableOpacity
                style={[customRight_1Icon, {opacity: disableRightIcon_1 ? 0.5 : 1}]}
                activeOpacity={0.5}
                hitSlop={15}
                disabled={disableRightIcon_1}
                onPress={() =>
                  headerRightIcon_1Press && headerRightIcon_1Press()
                }>
                {rightIcon_1}
              </TouchableOpacity>

              <TouchableOpacity
                style={[customRightIcon, {opacity: disableRightIcon ? 0.5 : 1}]}
                activeOpacity={0.5}
                hitSlop={15}
                disabled={disableRightIcon}
                onPress={() => headerRightIconPress && headerRightIconPress()}>
                {rightIcon}
              </TouchableOpacity>
            </View>
          )}
        </>
      )}
    </View>
  );
};

export default FarmerListHeader;
