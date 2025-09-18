// core
import React, {useEffect} from 'react';
import {FlatList, View} from 'react-native';
import {moderateScale} from 'react-native-size-matters';

// custom components
import SupportRequestCard from '../../../components/supportRequest';

interface PendingProps {
  searchText: string;
  setNoOfItems: any;
}

const Pending: React.FC<PendingProps> = ({searchText, setNoOfItems}) => {
  //dummy data
  const data = [
    {
      id: '1',
      name: 'John Doe',
      farmerId: '#00222',
      date: '13-10-24',
      status: 2,
    },
    {
      id: '2',
      name: 'Jack Suase',
      farmerId: '#00222',
      date: '13-10-24',
      status: 2,
    },
    {
      id: '3',
      name: 'Donny Mae',
      farmerId: '#00222',
      date: '13-10-24',
      status: 2,
    },
    {
      id: '4',
      name: 'Ron Whitaker',
      farmerId: '#00222',
      date: '13-10-24',
      status: 2,
    },
    {
      id: '5',
      name: 'Grabe Pam ',
      farmerId: '#00222',
      date: '13-10-24',
      status: 2,
    },
    {
      id: '6',
      name: 'John Doe',
      farmerId: '#00222',
      date: '13-10-24',
      status: 2,
    },
    {
      id: '7',
      name: 'Jack Suase',
      farmerId: '#00222',
      date: '13-10-24',
      status: 2,
    },
  ];

  const renderItem = ({item}: any) => {
    return <SupportRequestCard item={item} />;
  };

  useEffect(() => {
    setNoOfItems((prev: any) => ({...prev, pending: data.length}));
  }, [searchText]);

  return (
    <View style={{flex: 1}}>
      <FlatList
        contentContainerStyle={{paddingHorizontal: moderateScale(20)}}
        data={data}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        ListEmptyComponent={<View></View>}
      />
    </View>
  );
};

export default Pending;
