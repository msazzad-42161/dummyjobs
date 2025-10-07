import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import JobCard from '../../components/JobCard';
import { getSavedJobs } from '../../utils/storage';

export default function Saved() {
  const [savedJobs, setSavedJobs] = useState([]);
  const router = useRouter();

  useFocusEffect(
    useCallback(() => {
      loadSavedJobs();
    }, [])
  );

  const loadSavedJobs = async () => {
    const saved = await getSavedJobs();
    setSavedJobs(saved);
  };

  const handleJobPress = (jobId) => {
    router.push(`/job/${jobId}`);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Saved Jobs</Text>
        <Text style={styles.subtitle}>{savedJobs.length} jobs saved</Text>
      </View>

      <ScrollView style={styles.content}>
        {savedJobs.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="heart-outline" size={80} color="#ccc" />
            <Text style={styles.emptyText}>No saved jobs yet</Text>
            <TouchableOpacity 
              style={styles.button}
              onPress={() => router.push('/(tabs)/home')}
            >
              <Text style={styles.buttonText}>Browse Jobs</Text>
            </TouchableOpacity>
          </View>
        ) : (
          savedJobs.map(job => (
            <JobCard
              key={job.id}
              job={job}
              isSaved={true}
              onPress={() => handleJobPress(job.id)}
              onRefresh={loadSavedJobs}
            />
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: 'white',
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  content: {
    flex: 1,
    padding: 15,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 100,
  },
  emptyText: {
    fontSize: 18,
    color: '#888',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});