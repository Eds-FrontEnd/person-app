import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "./src/screens/Main";
import DescriptionScreen from "./src/screens/Skill";

export type RootStackParamList = {
  Home: undefined;
  Description: undefined;
};

const { Navigator, Screen } = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Navigator
        screenOptions={{
          headerStyle: { backgroundColor: "#0d1117" },
          headerTintColor: "#fff",
          headerTitleStyle: { fontWeight: "bold" },
        }}
      >
        <Screen
          name="Home"
          component={HomeScreen}
          options={{ title: "Meu Portfólio", headerTitleAlign: "center" }}
        />
        <Screen
          name="Description"
          component={DescriptionScreen}
          options={{ title: "Tecnologias", headerTitleAlign: "center" }}
        />
      </Navigator>
    </NavigationContainer>
  );
}
