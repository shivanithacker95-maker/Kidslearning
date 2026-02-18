import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { RootStackParamList } from './types';

// Screens
import { SplashScreen } from '../screens/SplashScreen';
import { ParentGateScreen } from '../screens/ParentGateScreen';
import { AgeSelectionScreen } from '../screens/AgeSelectionScreen';
import { KidsDashboardScreen } from '../screens/KidsDashboardScreen';
import { ChapterLessonsScreen } from '../screens/ChapterLessonsScreen';
import { LessonPlayerScreen } from '../screens/LessonPlayerScreen';
import { GamesMenuScreen } from '../screens/GamesMenuScreen';
import { GamePlayerScreen } from '../screens/GamePlayerScreen';
import { ParentDashboardScreen } from '../screens/ParentDashboardScreen';

const Stack = createStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerShown: false,
          animationEnabled: true,
          cardStyle: { backgroundColor: '#FFF5E1' },
        }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="ParentGate" component={ParentGateScreen} />
        <Stack.Screen name="AgeSelection" component={AgeSelectionScreen} />
        <Stack.Screen name="KidsDashboard" component={KidsDashboardScreen} />
        <Stack.Screen name="ChapterLessons" component={ChapterLessonsScreen} />
        <Stack.Screen name="LessonPlayer" component={LessonPlayerScreen} />
        <Stack.Screen name="GamesMenu" component={GamesMenuScreen} />
        <Stack.Screen name="GamePlayer" component={GamePlayerScreen} />
        <Stack.Screen name="ParentDashboard" component={ParentDashboardScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
