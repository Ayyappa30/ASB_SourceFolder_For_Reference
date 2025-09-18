import React from 'react';
import {View} from 'react-native';
import FastImage from 'react-native-fast-image';
import BaseContainer from '../../../../../../components/baseContainer';
import {NavigationHeader} from '../../../../../../components/header';
import {screenHeight} from '../../../../../../utility/common';
import {styles} from './styles';

interface EventPosterProps {
  navigation: any;
  route: any;
}

const EventPoster: React.FC<EventPosterProps> = ({navigation, route}) => {
  const {url} = route.params ?? {};
  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader
          title={'Event Poster'}
          navigation={navigation}
          //   rightIcon={<Scanner />}
        />
      }
      bodyChildren={
        <View style={styles.container}>
          <FastImage
            source={{
              uri: url,
              priority: FastImage.priority.high,
              cache: FastImage.cacheControl.immutable,
            }}
            style={{height: screenHeight * 0.8, width: '100%'}}
            resizeMode={FastImage.resizeMode.stretch} // You can use 'contain', 'cover', 'stretch', 'center'
          />
        </View>
      }
    />
  );
};

export default EventPoster;
