import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { TasksProvider } from '../src/context/TasksContext';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <TasksProvider>
        <Stack
          screenOptions={{
            headerStyle: {
              backgroundColor: '#F8F7F4',
            },
            headerTintColor: '#252525',
            headerTitleStyle: {
              fontWeight: '700',
            },
            animation: 'slide_from_right',
          }}
        >
          <Stack.Screen
            name="index"
            options={{ title: 'My Tasks' }}
          />
          <Stack.Screen
            name="add"
            options={{
              title: 'New Task',
              presentation: 'modal',
              animation: 'slide_from_bottom',
            }}
          />
          <Stack.Screen
            name="tasks/[id]"
            options={{ title: 'Task Details' }}
          />
        </Stack>
      </TasksProvider>
    </GestureHandlerRootView>
  );
}