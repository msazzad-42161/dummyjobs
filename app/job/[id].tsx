import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { getSavedJobs, removeSavedJob, saveJob } from '../../utils/storage';

export default function JobDetail() {
  const { id } = useLocalSearchParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSaved, setIsSaved] = useState(false);
  const router = useRouter();

  useEffect(() => {
    fetchJobDetail();
    checkIfSaved();
  }, [id]);

  const fetchJobDetail = async () => {
    try {
      const response = await fetch(`https://dummyjson.com/products/${id}`);
      const data = await response.json();
      const jobData = {
        id: data.id,
        title: data.title,
        company: data.brand || 'Tech Corp',
        location: data.category || 'Remote',
        salary: `${data.price * 1000}/year`,
        description: data.description
      };
      setJob(jobData);
    } catch (error) {
      console.error('Error fetching job:', error);
    }
    setLoading(false);
  };

  const checkIfSaved = async () => {
    const saved = await getSavedJobs();
    setIsSaved(saved.some(j => j.id === parseInt(id)));
  };

  const handleToggleSave = async () => {
    if (isSaved) {
      await removeSavedJob(parseInt(id));
      Alert.alert('Success', 'Job removed from saved');
    } else {
      await saveJob(job);
      Alert.alert('Success', 'Job saved successfully');
    }
    setIsSaved(!isSaved);
  };

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButtonContainer}>
          <Ionicons name="arrow-back" size={24} color="#007AFF" />
          <Text style={styles.backButton}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Job Details</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.detailCard}>
          <Text style={styles.detailTitle}>{job?.title}</Text>
          <Text style={styles.detailCompany}>{job?.company}</Text>
          
          <View style={styles.infoRow}>
            <Ionicons name="location" size={18} color="#888" />
            <Text style={styles.detailInfo}>{job?.location}</Text>
          </View>
          
          <View style={styles.infoRow}>
            <Ionicons name="cash" size={18} color="#4CAF50" />
            <Text style={[styles.detailInfo, styles.salaryText]}>{job?.salary}</Text>
          </View>
          
          <View style={styles.divider} />
          
          <Text style={styles.sectionTitle}>Job Description</Text>
          <Text style={styles.description}>{job?.description}</Text>
          
          <TouchableOpacity 
            style={[styles.applyButton, isSaved && styles.savedButton]}
            onPress={handleToggleSave}
          >
            <Ionicons 
              name={isSaved ? "heart" : "heart-outline"} 
              size={20} 
              color="white" 
              style={styles.buttonIcon}
            />
            <Text style={styles.applyButtonText}>
              {isSaved ? 'Saved' : 'Save Job'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    backgroundColor: 'white',
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  backButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  backButton: {
    fontSize: 18,
    color: '#007AFF',
    marginLeft: 5,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  content: {
    flex: 1,
    padding: 15,
  },
  detailCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
  },
  detailTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  detailCompany: {
    fontSize: 18,
    color: '#666',
    marginBottom: 15,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  detailInfo: {
    fontSize: 16,
    color: '#888',
    marginLeft: 8,
  },
  salaryText: {
    color: '#4CAF50',
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
    marginBottom: 20,
  },
  applyButton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  savedButton: {
    backgroundColor: '#FF3B30',
  },
  buttonIcon: {
    marginRight: 8,
  },
  applyButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});