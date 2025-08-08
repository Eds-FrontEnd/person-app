import React, { useEffect, useState } from 'react';
import { FlatList, Text, View, ActivityIndicator, Alert } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { styles } from './styles/SkillStyles';
import { GetInfoExperience } from '../../services/GetInfoExperience';
import { ITechsExperience } from '../../models/modelTechInfo';
import { Avatar } from '../../components/AvatarComponent';

function Stars({ count }: { count: number }) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <MaterialCommunityIcons
        key={i}
        name={i <= count ? 'star' : 'star-outline'}
        size={20}
        color={colors.primary}
        accessibilityLabel={i <= count ? 'Estrela preenchida' : 'Estrela vazia'}
      />
    );
  }
  return <View style={styles.starsContainer}>{stars}</View>;
}

export default function DescriptionScreen() {
  const [data, setData] = useState<ITechsExperience[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const result = await GetInfoExperience();
        setData(result);
      } catch (error) {
        Alert.alert('Erro', 'Não foi possível carregar os dados.');
        console.error('Erro ao buscar experiência:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Avatar layout="horizontal"/>
      <FlatList
        data={data}
        keyExtractor={(item) => item.name}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.header}>
              <MaterialCommunityIcons
                name={item.icon}
                size={28}
                color={colors.secondary}
                style={styles.icon}
                accessibilityLabel={`${item.name} ícone`}
              />
              <Text style={styles.title}>{item.name}</Text>
            </View>

            <Stars count={item.rating} />

            <Text style={styles.desc}>{item.description}</Text>
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}
