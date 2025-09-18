import {useNavigation} from '@react-navigation/native';
import React from 'react';
import {View} from 'react-native';
import WebView from 'react-native-webview';
import BaseContainer from '../../../../../../components/baseContainer';
import {NavigationHeader} from '../../../../../../components/header';
import {NavigationProp} from '../../../../../../routes';

type Props = {};

const CC_Iplan: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader title="Farm Assessment" navigation={navigation} />
      }
      bodyChildren={
        <View style={{flex: 1}}>
          <WebView
            source={{uri: 'https://iplan.planmalaysia.gov.my/public/geoportal'}}
            startInLoadingState
            javaScriptEnabled
            domStorageEnabled
            originWhitelist={['*']}
          />
        </View>
      }
    />
  );
};

export default CC_Iplan;
