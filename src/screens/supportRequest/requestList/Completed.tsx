// core
import React, {useEffect} from 'react';
import {FlatList, View} from 'react-native';
import {moderateScale} from 'react-native-size-matters';

// custom components
import SupportRequestCard from '../../../components/supportRequest';

interface CompletedProps {
  searchText: string;
  setNoOfItems: any;
}

const Completed: React.FC<CompletedProps> = ({searchText, setNoOfItems}) => {
  //dummy data
  const data = [
    {
      id: '1',
      name: 'John Doe',
      farmerId: '#00222',
      date: '13-10-24',
      status: 3,
    },
    {
      id: '2',
      name: 'Jack Suase',
      farmerId: '#00222',
      date: '13-10-24',
      status: 3,
    },
    {
      id: '3',
      name: 'Donny Mae',
      farmerId: '#00222',
      date: '13-10-24',
      status: 3,
    },
    {
      id: '4',
      name: 'Ron Whitaker',
      farmerId: '#00222',
      date: '13-10-24',
      status: 3,
    },
  ];

  const renderItem = ({item}: any) => {
    return <SupportRequestCard item={item} />;
  };

  useEffect(() => {
    setNoOfItems((prev: any) => ({...prev, completed: data.length}));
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

export default Completed;
