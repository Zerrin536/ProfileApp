import { ScrollView } from 'react-native';

import ProfileCard from './components/ProfileCard';

import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
       <ScrollView>
      <View style={styles.innerContainer}>
        <Text style={styles.title}>My Profile App</Text>
        <ProfileCard
  name="Ada Lovelace"
  role="Mathematician"
  imageSource={require('./assets/ada.png')}
/>
<ProfileCard
  name="Grace Hopper"
  role="Computer Scientist"
  imageSource={require('./assets/grace.png')}
/>
<ProfileCard
  name="Hedy Lamarr"
  role="Inventor & Actress"
  imageSource={require('./assets/hedy.png')}
/>

      </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f2f5',
  },
  innerContainer: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 20,
  },
});
