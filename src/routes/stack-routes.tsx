import { createStackNavigator } from "@react-navigation/stack";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import DescriptionScreen from "../screens/Skill";
import HomeScreen from "../screens/Main";
import { colors } from "../theme/colors";

export type RootStackParamList = {
  Home: undefined;
  gallery: undefined;
};

const { Navigator, Screen } = createStackNavigator<RootStackParamList>();

export const StackRoutes = () => {
  return (
    <Navigator
      screenOptions={{
        headerTintColor: colors.background,
        headerTitleAlign: "center",
      }}
    >
      <Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: "Home",
          headerLeft: () => (
            <MaterialCommunityIcons
              name="home"
              size={24}
              color={colors.background}
              style={{ marginLeft: 16 }}
              accessibilityLabel="Ícone Home"
            />
          ),
        }}
      />
      <Screen
        name="gallery"
        component={DescriptionScreen}
        options={{
          title: "Galeria",
          headerLeft: () => (
            <MaterialCommunityIcons
              name="view-gallery"
              size={24}
              color={colors.background}
              style={{ marginLeft: 16 }}
              accessibilityLabel="Ícone Galeria"
            />
          ),
        }}
      />
    </Navigator>
  );
};
