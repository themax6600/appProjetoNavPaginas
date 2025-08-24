import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
const NewsScreen = () => {
 return (
 <View style={styles.screenContainer}>
 <Text>Notícias</Text>
 </View>
 );
};
const styles = StyleSheet.create({
 screenContainer: {
 flex: 1,
 justifyContent: 'center',
 alignItems: 'center',
 },
});
export default NewsScreen;
