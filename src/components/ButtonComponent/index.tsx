import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { Linking, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '../../theme/colors';
import { styles } from './styles/ButtonStyles';

type Props = {
    label: string;
    url?: string;
    onPress?: () => void;
    iconName?: React.ComponentProps<typeof MaterialCommunityIcons>['name'];
    iconSize?: number;
    iconColor?: string;
};

export default function ButtonComponent({
    label,
    url,
    onPress,
    iconName,
    iconSize = 20,
    iconColor = colors.primary,
}: Props) {
    const handlePress = () => {
        if (url) {
            Linking.openURL(url);
        } else if (onPress) {
            onPress();
        }
    };

    return (
        <TouchableOpacity
            style={styles.button}
            onPress={handlePress}
            accessibilityLabel={`Botão: ${label}`}
            activeOpacity={0.7}
        >
            <View style={styles.content}>
                {iconName && <MaterialCommunityIcons name={iconName} size={iconSize} color={iconColor} />}
                <Text style={styles.text}>{label}</Text>
            </View>
        </TouchableOpacity>
    );
}
