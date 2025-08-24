import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "../screens/HomeScreen";
import NewsScreen from "../screens/NewsScreen";
import LogoutScreen from "../screens/LogoutScreen";
const Tab = createBottomTabNavigator();
const TabNavigator = ({ onLogout }) => {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Notícias" component={NewsScreen} />
      <Tab.Screen name="Logout">
        {(props) => <LogoutScreen {...props} onLogout={onLogout} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
};
export default TabNavigator;
