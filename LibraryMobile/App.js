import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BookFormScreen from '/src/BookFormScreen';
import ConfirmationScreen from '/src/ConfirmationScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="BookForm">
        <Stack.Screen name="BookForm" component={BookFormScreen} options={{ title: 'Add Book' }} />
        <Stack.Screen name="Confirmation" component={ConfirmationScreen} options={{ title: 'Submitted' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
