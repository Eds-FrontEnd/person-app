import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React from "react";
import { ScrollView } from "react-native";
import { RootStackParamList } from "../../../App";
import ButtonComponent from "../../components/ButtonComponent";
import {
  GITHUB_ASSETS_BASE_URL,
  INSTAGRAM_ASSETS_BASE_URL,
  LINKEDIN_ASSETS_BASE_URL,
  WHATSAPP_ASSETS_BASE_URL,
} from "../../constants/LinksSocial";
import { styles } from "./styles/MainStyles";
import { Avatar } from "../../components/AvatarComponent";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

export default function MainScreen({ navigation }: Props) {
  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Avatar layout="centered"/>
      
      <ButtonComponent
        label="Ver Tecnologias"
        onPress={() => navigation.navigate("Description")}
        iconName="tools"
      />
      <ButtonComponent
        label="GitHub"
        url={GITHUB_ASSETS_BASE_URL}
        iconName="github"
      />
      <ButtonComponent
        label="LinkedIn"
        url={LINKEDIN_ASSETS_BASE_URL}
        iconName="linkedin"
      />
      <ButtonComponent
        label="Instagram"
        url={INSTAGRAM_ASSETS_BASE_URL}
        iconName="instagram"
      />
      <ButtonComponent
        label="Whatsapp"
        url={WHATSAPP_ASSETS_BASE_URL}
        iconName="whatsapp"
      />
    </ScrollView>
  );
}
