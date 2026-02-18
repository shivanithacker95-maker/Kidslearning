import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { AgeSelectionNavigationProp } from '../navigation/types';
import { BigButton } from '../components/common/BigButton';
import { colors, sizes, fontWeights } from '../constants/theme';
import { storageService } from '../services/storageService';
import { ageGroups } from '../data/ageGroups';

export const AgeSelectionScreen: React.FC = () => {
  const navigation = useNavigation<AgeSelectionNavigationProp>();

  const handleAgeSelect = async (ageGroupId: string) => {
    await storageService.saveSelectedAgeGroup(ageGroupId as any);
    navigation.replace('KidsDashboard');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select Age Group</Text>
      <Text style={styles.subtitle}>Choose your child's age</Text>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {ageGroups.map((group) => (
          <BigButton
            key={group.id}
            title={group.range}
            onPress={() => handleAgeSelect(group.id)}
            disabled={!group.enabled}
            color={colors.primary}
            style={styles.button}
          />
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: sizes.paddingXL,
  },
  title: {
    fontSize: sizes.fontXXL,
    fontWeight: fontWeights.bold,
    color: colors.text,
    textAlign: 'center',
    marginTop: sizes.paddingXL,
  },
  subtitle: {
    fontSize: sizes.fontL,
    color: colors.textLight,
    textAlign: 'center',
    marginBottom: sizes.paddingXL,
  },
  scrollContent: {
    paddingVertical: sizes.paddingL,
  },
  button: {
    marginBottom: sizes.paddingL,
  },
});
