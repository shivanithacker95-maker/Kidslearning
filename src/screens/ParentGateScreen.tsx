import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ParentGateNavigationProp, ParentGateRouteProp } from '../navigation/types';
import { BigButton } from '../components/common/BigButton';
import { colors, sizes, fontWeights } from '../constants/theme';

export const ParentGateScreen: React.FC = () => {
  const navigation = useNavigation<ParentGateNavigationProp>();
  const route = useRoute<ParentGateRouteProp>();
  const [answer, setAnswer] = useState('');

  // Generate simple math question
  const num1 = Math.floor(Math.random() * 5) + 1;
  const num2 = Math.floor(Math.random() * 5) + 1;
  const correctAnswer = num1 + num2;

  const handleSubmit = () => {
    if (parseInt(answer) === correctAnswer) {
      const { nextScreen, params } = route.params;
      navigation.replace(nextScreen as any, params);
    } else {
      Alert.alert('Incorrect', 'Please try again');
      setAnswer('');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Parent Gate</Text>
      <Text style={styles.question}>What is {num1} + {num2}?</Text>

      <TextInput
        style={styles.input}
        value={answer}
        onChangeText={setAnswer}
        keyboardType="number-pad"
        placeholder="Enter answer"
        maxLength={2}
      />

      <BigButton title="Submit" onPress={handleSubmit} style={styles.button} />

      <BigButton
        title="Cancel"
        onPress={() => navigation.goBack()}
        color={colors.gray}
        style={styles.button}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: sizes.paddingXL,
    justifyContent: 'center',
  },
  title: {
    fontSize: sizes.fontXL,
    fontWeight: fontWeights.bold,
    color: colors.text,
    textAlign: 'center',
    marginBottom: sizes.paddingXL,
  },
  question: {
    fontSize: sizes.fontL,
    color: colors.text,
    textAlign: 'center',
    marginBottom: sizes.paddingL,
  },
  input: {
    backgroundColor: colors.white,
    borderRadius: sizes.radiusM,
    padding: sizes.paddingL,
    fontSize: sizes.fontL,
    textAlign: 'center',
    marginBottom: sizes.paddingXL,
  },
  button: {
    marginBottom: sizes.paddingM,
  },
});
