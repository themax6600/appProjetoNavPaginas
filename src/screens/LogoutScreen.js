import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
const LogoutScreen = ({ onLogout }) => {
 return (
 <View style={styles.screenContainer}>
 <Text>Logout</Text>
 <Button title="Sair" onPress={onLogout} />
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
export default LogoutScreen;