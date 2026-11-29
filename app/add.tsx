import { useState } from 'react';
import { router } from 'expo-router';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useTasks } from '../src/context/TasksContext';

export default function AddTaskScreen() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const { addTask } = useTasks();

  const handleSave = () => {
    if (!title.trim()) {
      setError('Please enter a task title.');
      return;
    }

    addTask(title.trim());
    router.back();
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.heading}>Create a task</Text>
        <Text style={styles.subtitle}>
          What would you like to accomplish?
        </Text>

        <Text style={styles.label}>Task title *</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Finish my assignment"
          placeholderTextColor="#A49D95"
          value={title}
          onChangeText={(value) => {
            setTitle(value);
            setError('');
          }}
          returnKeyType="done"
          onSubmitEditing={handleSave}
          maxLength={80}
        />

        <Text style={styles.label}>Description</Text>
        <TextInput
          style={[styles.input, styles.descriptionInput]}
          placeholder="Add some details (optional)"
          placeholderTextColor="#A49D95"
          value={description}
          onChangeText={setDescription}
          multiline
          textAlignVertical="top"
          maxLength={250}
        />

        {error ? (
          <Text style={styles.error}>{error}</Text>
        ) : null}

        <Pressable
          style={({ pressed }) => [
            styles.saveButton,
            pressed && styles.pressed,
          ]}
          onPress={handleSave}
        >
          <Text style={styles.saveButtonText}>Save task</Text>
        </Pressable>

        <Pressable
          style={styles.cancelButton}
          onPress={() => router.back()}
        >
          <Text style={styles.cancelText}>Cancel</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F7F4',
  },
  content: {
    padding: 24,
    flexGrow: 1,
  },
  heading: {
    fontSize: 28,
    fontWeight: '800',
    color: '#252525',
    marginTop: 12,
  },
  subtitle: {
    fontSize: 14,
    color: '#858585',
    marginTop: 8,
    marginBottom: 32,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#353535',
    marginBottom: 9,
    marginTop: 18,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    padding: 16,
    fontSize: 15,
    color: '#252525',
    minHeight: 52,
  },
  descriptionInput: {
    minHeight: 120,
  },
  error: {
    color: '#C0392B',
    fontSize: 13,
    marginTop: 12,
  },
  saveButton: {
    backgroundColor: '#252525',
    minHeight: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 30,
  },
  pressed: {
    opacity: 0.7,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  cancelButton: {
    minHeight: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  cancelText: {
    color: '#77716A',
    fontSize: 15,
  },
});