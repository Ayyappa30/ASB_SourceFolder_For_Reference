// core
import React, {useState} from 'react';
import {
  Alert,
  Clipboard,
  Image,
  Platform,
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

// svg icons
import LeftArrow from '../../../../../../assets/svg/modal/arrowLeftCircle.svg';
import RIGHtARROW from '../../../../../../assets/svg/modal/arrowRightCircle.svg';
import Copy from '../../../../../../assets/svg/survey/copy.svg';

// custom components
import BaseContainer from '../../../../../../components/baseContainer';
import Button from '../../../../../../components/button';
import {NavigationHeader} from '../../../../../../components/header';
import {downloadFile} from '../../../../../../utility/downloadFile';

const Diffusion_Survey_QRCode: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();

  //state
  const [currentQRIndex, setCurrentQRIndex] = useState(0);
  const surveySteps = [
    {
      title: 'Demographics Information QR',
      imageUrl: 'https://picsum.photos/50?1',
    },
    {title: 'Pre Survey QR', imageUrl: 'https://picsum.photos/50?2'},
    {title: 'Post Survey QR', imageUrl: 'https://picsum.photos/50?3'},
    {title: 'Post 3 Months Survey QR', imageUrl: 'https://picsum.photos/50?4'},
    {title: 'Consent Of Survey QR', imageUrl: 'https://picsum.photos/50?4'},
  ];

  const handleNextQR = () => {
    setCurrentQRIndex(prevIndex => (prevIndex + 1) % surveySteps.length);
  };

  const handlePreviousQR = () => {
    setCurrentQRIndex(
      prevIndex => (prevIndex - 1 + surveySteps.length) % surveySteps.length,
    );
  };
  const handleCopyURL = () => {
    const url = 'https://apps.apple.com/in/app/googl...pple.com/in/app/googl';
    Clipboard.setString(url);

    if (Platform.OS === 'android') {
      ToastAndroid.show('URL copied to clipboard', ToastAndroid.SHORT);
    } else {
      Alert.alert('Copied', 'URL copied to clipboard');
    }
  };
  // download QR
  const handleDownloadQr = async () => {
    console.log('triggered');
    try {
      const fileName = `ASB_SurveyQrcode_${Date.now()}.jpg`;
      const imageUrl =
        'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://www.google.com';

      const success = await downloadFile(imageUrl, fileName);
      // console.log("result,><><><",success)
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
        <NavigationHeader title={'Share Survey'} navigation={navigation} />
      }
      bodyChildren={
        <View style={styles.container}>
          <View style={styles.QRContainer}>
            <TouchableOpacity activeOpacity={0.5} onPress={handlePreviousQR}>
              <LeftArrow />
            </TouchableOpacity>
            <Text style={styles.header} numberOfLines={1}>
              {surveySteps[currentQRIndex].title}
            </Text>
            <TouchableOpacity activeOpacity={0.5} onPress={handleNextQR}>
              <RIGHtARROW />
            </TouchableOpacity>
          </View>

          <View style={{alignItems: 'center'}}>
            {/* <FastImage
              source={{
                uri: surveySteps[currentQRIndex].imageUrl,
                priority: FastImage.priority.high,
                cache: FastImage.cacheControl.immutable,
              }}
              style={styles.qrImg}
            /> */}
            <Image source={IMAGES.QR} style={styles.qrImg} />
          </View>

          <View style={styles.buttonContainer}>
            <Button
              label="Download QR Code"
              type="outlined"
              onPress={() => {
                handleDownloadQr();
              }}
            />
          </View>

          <View style={styles.urlButton}>
            <Text numberOfLines={1} style={styles.url}>
              URL: https://apps.apple.com/in/app/googl...pple.com/in/app/googl
            </Text>
            <TouchableOpacity activeOpacity={0.5} onPress={handleCopyURL}>
              <Copy />
            </TouchableOpacity>
          </View>
        </View>
      }
    />
  );
};

export default Diffusion_Survey_QRCode;
