import { Stack, router, useLocalSearchParams } from 'expo-router';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useTasks } from '../../src/context/TasksContext';

export default function TaskDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { tasks, deleteTask, toggleTask } = useTasks();

  const taskId = Number(id);
  const task = tasks.find((item) => item.id === taskId);

  if (!task) {
    return (
      <View style={styles.container}>
        <Text style={styles.notFound}>Task not found.</Text>
        <Pressable
          style={styles.button}
          onPress={() => router.replace('/')}
        >
          <Text style={styles.buttonText}>Back to tasks</Text>
        </Pressable>
      </View>
    );
  }

  const handleDelete = () => {
    deleteTask(task.id);
    router.replace('/');
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: task.title }} />

      <Text style={styles.label}>TASK DETAILS</Text>

      <Text style={styles.title}>{task.title}</Text>

      <Text style={styles.description}>
        {task.description || 'No description provided.'}
      </Text>

      <View style={styles.statusCard}>
        <Text style={styles.statusLabel}>Current status</Text>
        <Text style={styles.status}>
          {task.completed ? 'Completed ✓' : 'In progress'}
        </Text>
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.button,
          pressed && styles.pressed,
        ]}
        onPress={() => toggleTask(task.id)}
      >
        <Text style={styles.buttonText}>
          {task.completed
            ? 'Mark as incomplete'
            : 'Mark as completed'}
        </Text>
      </Pressable>

      <Pressable
        style={({ pressed }) => [
          styles.deleteButton,
          pressed && styles.pressed,
        ]}
        onPress={handleDelete}
      >
        <Text style={styles.deleteText}>Delete task</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F7F4',
    padding: 24,
  },
  label: {
    color: '#99918A',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 2,
    marginTop: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#252525',
    marginTop: 14,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#77716A',
    marginTop: 14,
  },
  statusCard: {
    backgroundColor: '#EAE6DE',
    borderRadius: 15,
    padding: 20,
    marginTop: 32,
    marginBottom: 24,
  },
  statusLabel: {
    color: '#77716A',
    fontSize: 13,
  },
  status: {
    color: '#252525',
    fontSize: 18,
    fontWeight: '700',
    marginTop: 8,
  },
  button: {
    backgroundColor: '#252525',
    minHeight: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 15,
  },
  deleteButton: {
    minHeight: 52,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#C0392B',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 14,
  },
  deleteText: {
    color: '#C0392B',
    fontWeight: '700',
    fontSize: 15,
  },
  pressed: {
    opacity: 0.65,
  },
  notFound: {
    fontSize: 22,
    fontWeight: '700',
    color: '#252525',
    marginTop: 30,
  },
});