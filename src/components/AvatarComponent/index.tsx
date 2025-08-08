import React from 'react';
import { Image, Text, View, ViewStyle, StyleProp } from 'react-native';
import PersonImage from '../../../assets/avatar.png';
import { styles } from './styles/AvatarStyles';

type AvatarProps = {
  layout?: 'centered' | 'horizontal';
  style?: StyleProp<ViewStyle>;
};

export const Avatar = ({ layout = 'centered', style }: AvatarProps) => {
  if (layout === 'horizontal') {
    return (
      <View style={[styles.horizontalContainer, style]}>
        <Image
          source={PersonImage}
          style={styles.avatar}
          accessibilityLabel="Foto de perfil"
        />
        <View style={styles.textContainer}>
          <Text style={[styles.name, styles.textAlignLeft]}>Ed - Desenvolvedor Front-end</Text>
          <Text style={[styles.bio, styles.textAlignLeft]}>
            Apaixonado por criar experiências digitais modernas, acessíveis e de alta performance.
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.centeredContainer, style]}>
      <Image
        source={PersonImage}
        style={styles.avatar}
        accessibilityLabel="Foto de perfil"
      />
      <Text style={styles.name}>Ed - Desenvolvedor Front-end</Text>
      <Text style={styles.bio}>
        Apaixonado por criar experiências digitais modernas, acessíveis e de alta performance.
      </Text>
    </View>
  );
};
