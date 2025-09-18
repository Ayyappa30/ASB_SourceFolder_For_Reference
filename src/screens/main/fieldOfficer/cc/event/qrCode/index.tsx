// core
import React from 'react';
import {
  Alert,
  Clipboard,
  Image,
  Platform,
  ScrollView,
  Text,
  ToastAndroid,
  TouchableOpacity,
  View,
} from 'react-native';

// styles and themes
import {IMAGES} from '../../../../../../themes';
import {styles} from './styles';

// routes
import {useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../../../../routes';

// utility
import {downloadFile} from '../../../../../../utility/downloadFile';

// svg icons
import Copy from '../../../../../../assets/svg/survey/copy.svg';

// custom components
import BaseContainer from '../../../../../../components/baseContainer';
import Button from '../../../../../../components/button';
import {NavigationHeader} from '../../../../../../components/header';

const CC_QRCode: React.FC = ({route}: any) => {
  const navigation = useNavigation<NavigationProp>();
  const eventData = route?.params;

  const handleCopyURL = () => {
    const url =
      'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://www.google.com';
    Clipboard.setString(url);

    if (Platform.OS === 'android') {
      ToastAndroid.show('URL copied to clipboard', ToastAndroid.SHORT);
    } else {
      Alert.alert('Copied', 'URL copied to clipboard');
    }
  };

  const handleDownloadQr = async () => {
    try {
      const fileName = `ASB_EventQrcode_${Date.now()}.jpg`;
      const imageUrl =
        'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://www.google.com';

      const success = await downloadFile(imageUrl, fileName);
      if (success) {
        console.log('File downloaded successfully');
      } else {
        console.log('File download failed');
      }
    } catch (err) {
      console.log('Error downloading file:', err);
    }
  };

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader title={'Event QR Code'} navigation={navigation} />
      }
      bodyChildren={
        <View style={{flex: 1}}>
          <ScrollView
            style={styles.container}
            contentContainerStyle={styles.bodyContentContainer}>
            <View style={{flex: 1, justifyContent: 'space-between'}}>
              <View>
                <Text style={styles.eventTitle}>{eventData?.eventName}</Text>

                <View style={styles.qrContainer}>
                  {/* <FastImage
                    source={{
                      uri: 'https://picsum.photos/50',
                      priority: FastImage.priority.high,
                      cache: FastImage.cacheControl.immutable,
                    }}
                    style={styles.qrImg}
                  /> */}
                  <Image source={IMAGES.QR} style={styles.qrImg} />
                </View>
                <View style={styles.urlButton}>
                  <Text numberOfLines={1} style={styles.url}>
                    URL:
                    https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://www.google.com
                  </Text>
                  <TouchableOpacity activeOpacity={0.5} onPress={handleCopyURL}>
                    <Copy />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </ScrollView>
          <View style={styles.buttonContainer_2}>
            <Button
              label="Download QR Code"
              type="outlined"
              onPress={() => {
                handleDownloadQr();
              }}
            />
            <Button label="Back" onPress={() => navigation.goBack()} />
          </View>
        </View>
      }
    />
  );
};

export default CC_QRCode;
