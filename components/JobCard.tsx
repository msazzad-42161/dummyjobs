import { Ionicons } from '@expo/vector-icons';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { removeSavedJob, saveJob } from '../utils/storage';

export default function JobCard({ job, isSaved, onPress, onRefresh }) {
  const handleToggleSave = async (e) => {
    e.stopPropagation();
    
    if (isSaved) {
      await removeSavedJob(job.id);
      Alert.alert('Success', 'Job removed from saved');
    } else {
      await saveJob(job);
      Alert.alert('Success', 'Job saved successfully');
    }
    
    if (onRefresh) onRefresh();
  };

  return (
    <TouchableOpacity 
      style={styles.card} 
      onPress={onPress}
      activeOpacity={0.7}
    >
      {/* Header with Company Badge */}
      <View style={styles.cardHeader}>
        <View style={styles.companyBadge}>
          <Text style={styles.companyInitial}>
            {job.company?.[0]?.toUpperCase() || 'C'}
          </Text>
        </View>
        
        <TouchableOpacity 
          onPress={handleToggleSave} 
          style={styles.heartButton}
          activeOpacity={0.6}
        >
          <Ionicons 
            name={isSaved ? "heart" : "heart-outline"} 
            size={26} 
            color={isSaved ? "#FF3B30" : "#888"} 
          />
        </TouchableOpacity>
      </View>
      
      {/* Job Title and Company */}
      <View style={styles.titleSection}>
        <Text style={styles.title} numberOfLines={2}>{job.title}</Text>
        <Text style={styles.company}>{job.company}</Text>
      </View>
      
      {/* Details Grid */}
      <View style={styles.detailsGrid}>
        <View style={styles.detailItem}>
          <View style={[styles.iconCircle, { backgroundColor: '#E3F2FD' }]}>
            <Ionicons name="location" size={16} color="#2196F3" />
          </View>
          <View style={styles.detailText}>
            <Text style={styles.detailLabel}>Location</Text>
            <Text style={styles.detailValue} numberOfLines={1}>{job.location}</Text>
          </View>
        </View>
        
        <View style={styles.detailItem}>
          <View style={[styles.iconCircle, { backgroundColor: '#E8F5E9' }]}>
            <Ionicons name="cash" size={16} color="#4CAF50" />
          </View>
          <View style={styles.detailText}>
            <Text style={styles.detailLabel}>Salary</Text>
            <Text style={styles.detailValue} numberOfLines={1}>{job.salary}</Text>
          </View>
        </View>
      </View>

      {/* Job Type Badge */}
      <View style={styles.badgeContainer}>
        <View style={styles.badge}>
          <Ionicons name="time-outline" size={12} color="#FF9800" />
          <Text style={styles.badgeText}>Full-time</Text>
        </View>
        <View style={[styles.badge, styles.badgeRemote]}>
          <Ionicons name="laptop-outline" size={12} color="#9C27B0" />
          <Text style={[styles.badgeText, { color: '#9C27B0' }]}>Remote</Text>
        </View>
      </View>
      
      {/* View Details Button */}
      <TouchableOpacity 
        style={styles.viewButton}
        onPress={onPress}
        activeOpacity={0.8}
      >
        <Text style={styles.viewButtonText}>View Details</Text>
        <Ionicons name="arrow-forward" size={16} color="white" />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    padding: 18,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  companyBadge: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  companyInitial: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  heartButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: '#f8f8f8',
  },
  titleSection: {
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 6,
    lineHeight: 26,
  },
  company: {
    fontSize: 15,
    color: '#666',
    fontWeight: '500',
  },
  detailsGrid: {
    flexDirection: 'row',
    marginBottom: 16,
    gap: 12,
  },
  detailItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fafafa',
    padding: 12,
    borderRadius: 12,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  detailText: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 11,
    color: '#999',
    marginBottom: 2,
    textTransform: 'uppercase',
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  detailValue: {
    fontSize: 14,
    color: '#333',
    fontWeight: '600',
  },
  badgeContainer: {
    flexDirection: 'row',
    marginBottom: 16,
    gap: 8,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF3E0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 4,
  },
  badgeRemote: {
    backgroundColor: '#F3E5F5',
  },
  badgeText: {
    fontSize: 12,
    color: '#FF9800',
    fontWeight: '600',
  },
  viewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
  },
  viewButtonText: {
    color: 'white',
    fontSize: 15,
    fontWeight: '600',
  },
});