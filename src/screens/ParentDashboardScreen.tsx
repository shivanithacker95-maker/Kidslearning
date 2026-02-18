import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ParentDashboardNavigationProp } from '../navigation/types';
import { BigButton } from '../components/common/BigButton';
import { colors, sizes, fontWeights } from '../constants/theme';
import { storageService } from '../services/storageService';
import { ParentSettings } from '../data/types';
import { config } from '../constants/config';

export const ParentDashboardScreen: React.FC = () => {
  const navigation = useNavigation<ParentDashboardNavigationProp>();
  const [settings, setSettings] = useState<ParentSettings>({
    screenTimeLimit: config.defaultScreenTimeLimit,
    audioEnabled: true,
    volume: config.defaultVolume,
    hapticEnabled: true,
  });

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    const saved = await storageService.getParentSettings();
    if (saved) {
      setSettings(saved);
    }
  };

  const saveSettings = async (newSettings: ParentSettings) => {
    setSettings(newSettings);
    await storageService.saveParentSettings(newSettings);
  };

  const handleScreenTimeChange = (limit: number) => {
    saveSettings({ ...settings, screenTimeLimit: limit });
  };

  const handleResetProgress = () => {
    Alert.alert(
      'Reset Progress',
      'Are you sure you want to reset all progress?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: async () => {
            await storageService.resetAllData();
            Alert.alert('Success', 'Progress has been reset');
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Parent Dashboard</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Screen Time Limit</Text>
          {config.screenTimeLimits.map((limit) => (
            <TouchableOpacity
              key={limit}
              style={[
                styles.option,
                settings.screenTimeLimit === limit && styles.optionSelected,
              ]}
              onPress={() => handleScreenTimeChange(limit)}
            >
              <Text style={styles.optionText}>{limit} minutes</Text>
              {settings.screenTimeLimit === limit && <Text style={styles.check}>✓</Text>}
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Audio Settings</Text>
          <TouchableOpacity
            style={[styles.option, settings.audioEnabled && styles.optionSelected]}
            onPress={() => saveSettings({ ...settings, audioEnabled: !settings.audioEnabled })}
          >
            <Text style={styles.optionText}>Sound Enabled</Text>
            {settings.audioEnabled && <Text style={styles.check}>✓</Text>}
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Data Management</Text>
          <BigButton
            title="Reset Progress"
            onPress={handleResetProgress}
            color={colors.error}
          />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: sizes.paddingL,
    paddingTop: sizes.paddingXL,
  },
  backButton: {
    padding: sizes.paddingM,
  },
  backText: {
    fontSize: sizes.fontL,
    color: colors.primary,
    fontWeight: fontWeights.semiBold,
  },
  title: {
    fontSize: sizes.fontXL,
    fontWeight: fontWeights.bold,
    color: colors.text,
  },
  placeholder: {
    width: 60,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: sizes.paddingL,
  },
  section: {
    marginBottom: sizes.paddingXL,
  },
  sectionTitle: {
    fontSize: sizes.fontL,
    fontWeight: fontWeights.bold,
    color: colors.text,
    marginBottom: sizes.paddingM,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.white,
    padding: sizes.paddingL,
    borderRadius: sizes.radiusM,
    marginBottom: sizes.paddingS,
  },
  optionSelected: {
    backgroundColor: colors.primary + '20',
  },
  optionText: {
    fontSize: sizes.fontM,
    color: colors.text,
  },
  check: {
    fontSize: sizes.fontL,
    color: colors.primary,
  },
});
