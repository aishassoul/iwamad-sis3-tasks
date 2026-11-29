import { router } from 'expo-router';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useTasks } from '../src/context/TasksContext';
import type { Task } from '../src/data/tasks';

export default function HomeScreen() {
  const { tasks, deleteTask } = useTasks();

  const completedCount = tasks.filter(
    (task) => task.completed
  ).length;

  const renderTask = ({ item }: { item: Task }) => (
    <Pressable
      style={({ pressed }) => [
        styles.taskCard,
        pressed && styles.pressed,
      ]}
      onPress={() =>
        router.push({
          pathname: '/tasks/[id]',
          params: { id: String(item.id) },
        })
      }
      onLongPress={() => deleteTask(item.id)}
      delayLongPress={500}
      accessibilityRole="button"
      accessibilityHint="Long press to delete this task"
    >
      <View style={styles.taskInfo}>
        <Text
          style={[
            styles.taskTitle,
            item.completed && styles.completedTitle,
          ]}
        >
          {item.title}
        </Text>

        <Text style={styles.taskDescription}>
          {item.description}
        </Text>
      </View>

      <Text style={styles.taskStatus}>
        {item.completed ? '✓' : '›'}
      </Text>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Stay productive.</Text>

      <Text style={styles.subtitle}>
        Your tasks, all in one place.
      </Text>

      <View style={styles.summary}>
        <Text style={styles.summaryNumber}>
          {completedCount}/{tasks.length}
        </Text>
        <Text style={styles.summaryText}>
          tasks completed
        </Text>
      </View>

      <View style={styles.listHeader}>
        <Text style={styles.sectionTitle}>My tasks</Text>

        <Text style={styles.hint}>
          Long press to delete
        </Text>
      </View>

      <FlatList
        data={tasks}
        renderItem={renderTask}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No tasks yet. Add your first task!
          </Text>
        }
      />

      <Pressable
        style={({ pressed }) => [
          styles.addButton,
          pressed && styles.pressedButton,
        ]}
        onPress={() => router.push('/add')}
      >
        <Text style={styles.addButtonText}>
          + Add new task
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F7F4',
    padding: 22,
  },
  heading: {
    fontSize: 30,
    fontWeight: '800',
    color: '#252525',
    marginTop: 12,
  },
  subtitle: {
    fontSize: 15,
    color: '#858585',
    marginTop: 6,
  },
  summary: {
    backgroundColor: '#EAE6DE',
    borderRadius: 18,
    padding: 20,
    marginTop: 28,
    marginBottom: 28,
  },
  summaryNumber: {
    fontSize: 30,
    fontWeight: '800',
    color: '#252525',
  },
  summaryText: {
    fontSize: 14,
    color: '#77716A',
    marginTop: 4,
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#252525',
  },
  hint: {
    fontSize: 11,
    color: '#99918A',
  },
  list: {
    paddingBottom: 16,
    flexGrow: 1,
  },
  taskCard: {
    minHeight: 76,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  pressed: {
    opacity: 0.65,
    transform: [{ scale: 0.98 }],
  },
  taskInfo: {
    flex: 1,
    marginRight: 12,
  },
  taskTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#252525',
  },
  completedTitle: {
    textDecorationLine: 'line-through',
    color: '#999999',
  },
  taskDescription: {
    fontSize: 12,
    color: '#99918A',
    marginTop: 5,
  },
  taskStatus: {
    fontSize: 23,
    color: '#8B8175',
  },
  emptyText: {
    textAlign: 'center',
    color: '#99918A',
    marginTop: 35,
  },
  addButton: {
    backgroundColor: '#252525',
    minHeight: 52,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  pressedButton: {
    opacity: 0.75,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});