// core
import React, {useRef} from 'react';
import {ScrollView, Text, View} from 'react-native';
import QRCode from 'react-native-qrcode-svg';

// styles and themes
import {styles} from './styles';

// routes
import {useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../../../../routes';

// custom components
import BaseContainer from '../../../../../../components/baseContainer';
import Button from '../../../../../../components/button';
import {NavigationHeader} from '../../../../../../components/header';

// download Files
import {downloadFile} from '../../../../../../utility/downloadFile';

const Diffusion_QRCode: React.FC = ({route}: any) => {
  const navigation = useNavigation<NavigationProp>();
  const eventData = route?.params;
  const svgRef = useRef<any>(null);

  // download QR
  const handleDownloadQr = async () => {
    console.log('triggered');
    try {
      const fileName = `ASB_EventQrcode_${Date.now()}.jpg`;
      const imageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://sawit360.app/event/${eventData?.id}`;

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
                  {/* <Image source={IMAGES.QR} style={styles.qrImg} /> */}
                  <QRCode
                    value={`https://sawit360.app/event/${eventData?.id}`}
                    size={350}
                    getRef={c => (svgRef.current = c)}
                  />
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

export default Diffusion_QRCode;
