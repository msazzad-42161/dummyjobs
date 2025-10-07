import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { getSavedJobs, getUser, logout } from '../../utils/storage';

export default function Profile() {
  const [user, setUser] = useState(null);
  const [savedCount, setSavedCount] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const router = useRouter();

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    const userData = await getUser();
    setUser(userData);
    const saved = await getSavedJobs();
    setSavedCount(saved.length);
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await logout();
            router.replace('/login');
          },
        },
      ]
    );
  };

  const theme = isDarkMode ? darkTheme : lightTheme;

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.cardBackground }]}>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Profile</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <View style={[styles.profileCard, { backgroundColor: theme.cardBackground }]}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {user?.name?.[0]?.toUpperCase() || 'J'}
              </Text>
            </View>
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>Pro</Text>
            </View>
          </View>

          <Text style={[styles.profileName, { color: theme.text }]}>
            {user?.name || 'John Doe'}
          </Text>
          <Text style={[styles.profileEmail, { color: theme.textSecondary }]}>
            {user?.email || 'john.doe@example.com'}
          </Text>

          {/* Stats Row */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: theme.primary }]}>{savedCount}</Text>
              <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Saved</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: theme.primary }]}>24</Text>
              <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Applied</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: theme.primary }]}>8</Text>
              <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Interviews</Text>
            </View>
          </View>
        </View>

        {/* Account Info */}
        <View style={[styles.section, { backgroundColor: theme.cardBackground }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Account Information</Text>
          
          <View style={styles.infoRow}>
            <Text style={[styles.infoLabel, { color: theme.textSecondary }]}>Member Since</Text>
            <Text style={[styles.infoValue, { color: theme.text }]}>January 2024</Text>
          </View>
          
          <View style={[styles.infoRow, styles.infoRowBorder, { borderTopColor: theme.border }]}>
            <Text style={[styles.infoLabel, { color: theme.textSecondary }]}>Location</Text>
            <Text style={[styles.infoValue, { color: theme.text }]}>Dhaka, Bangladesh</Text>
          </View>
          
          <View style={[styles.infoRow, styles.infoRowBorder, { borderTopColor: theme.border }]}>
            <Text style={[styles.infoLabel, { color: theme.textSecondary }]}>Phone</Text>
            <Text style={[styles.infoValue, { color: theme.text }]}>+880 1234-567890</Text>
          </View>
        </View>

        {/* Preferences */}
        <View style={[styles.section, { backgroundColor: theme.cardBackground }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Preferences</Text>
          
          <View style={styles.preferenceRow}>
            <View style={styles.preferenceInfo}>
              <Text style={[styles.preferenceLabel, { color: theme.text }]}>Dark Mode</Text>
              <Text style={[styles.preferenceDesc, { color: theme.textSecondary }]}>
                Switch between light and dark theme
              </Text>
            </View>
            <Switch
              value={isDarkMode}
              onValueChange={setIsDarkMode}
              trackColor={{ false: '#767577', true: '#81b0ff' }}
              thumbColor={isDarkMode ? '#007AFF' : '#f4f3f4'}
            />
          </View>

          <View style={[styles.preferenceRow, styles.preferenceRowBorder, { borderTopColor: theme.border }]}>
            <View style={styles.preferenceInfo}>
              <Text style={[styles.preferenceLabel, { color: theme.text }]}>Notifications</Text>
              <Text style={[styles.preferenceDesc, { color: theme.textSecondary }]}>
                Receive job alerts and updates
              </Text>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: '#767577', true: '#81b0ff' }}
              thumbColor={notificationsEnabled ? '#007AFF' : '#f4f3f4'}
            />
          </View>
        </View>

        {/* Quick Actions */}
        <View style={[styles.section, { backgroundColor: theme.cardBackground }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Quick Actions</Text>
          
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionIcon}>📝</Text>
            <View style={styles.actionInfo}>
              <Text style={[styles.actionLabel, { color: theme.text }]}>Edit Profile</Text>
              <Text style={[styles.actionDesc, { color: theme.textSecondary }]}>
                Update your personal information
              </Text>
            </View>
            <Text style={[styles.actionChevron, { color: theme.textSecondary }]}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.actionButton, styles.actionButtonBorder, { borderTopColor: theme.border }]}>
            <Text style={styles.actionIcon}>🔒</Text>
            <View style={styles.actionInfo}>
              <Text style={[styles.actionLabel, { color: theme.text }]}>Privacy & Security</Text>
              <Text style={[styles.actionDesc, { color: theme.textSecondary }]}>
                Manage your account security
              </Text>
            </View>
            <Text style={[styles.actionChevron, { color: theme.textSecondary }]}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.actionButton, styles.actionButtonBorder, { borderTopColor: theme.border }]}>
            <Text style={styles.actionIcon}>💼</Text>
            <View style={styles.actionInfo}>
              <Text style={[styles.actionLabel, { color: theme.text }]}>Resume Builder</Text>
              <Text style={[styles.actionDesc, { color: theme.textSecondary }]}>
                Create and manage your resume
              </Text>
            </View>
            <Text style={[styles.actionChevron, { color: theme.textSecondary }]}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.actionButton, styles.actionButtonBorder, { borderTopColor: theme.border }]}>
            <Text style={styles.actionIcon}>❓</Text>
            <View style={styles.actionInfo}>
              <Text style={[styles.actionLabel, { color: theme.text }]}>Help & Support</Text>
              <Text style={[styles.actionDesc, { color: theme.textSecondary }]}>
                Get help or contact support
              </Text>
            </View>
            <Text style={[styles.actionChevron, { color: theme.textSecondary }]}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutButtonText}>Logout</Text>
        </TouchableOpacity>

        <View style={{ height: 30 }} />
      </ScrollView>
    </View>
  );
}

const lightTheme = {
  background: '#f5f5f5',
  cardBackground: 'white',
  text: '#333',
  textSecondary: '#666',
  primary: '#007AFF',
  border: '#eee',
};

const darkTheme = {
  background: '#1a1a1a',
  cardBackground: '#2a2a2a',
  text: '#ffffff',
  textSecondary: '#aaa',
  primary: '#0A84FF',
  border: '#3a3a3a',
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    padding: 15,
  },
  profileCard: {
    padding: 25,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 15,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: 'white',
    fontSize: 40,
    fontWeight: 'bold',
  },
  statusBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#FFD700',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
    borderWidth: 3,
    borderColor: 'white',
  },
  statusText: {
    color: '#333',
    fontSize: 12,
    fontWeight: 'bold',
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  profileEmail: {
    fontSize: 15,
    marginBottom: 20,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    width: '100%',
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#eee',
  },
  statNumber: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 13,
    marginTop: 5,
  },
  section: {
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  infoRowBorder: {
    borderTopWidth: 1,
  },
  infoLabel: {
    fontSize: 15,
  },
  infoValue: {
    fontSize: 15,
    fontWeight: '600',
  },
  preferenceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  preferenceRowBorder: {
    borderTopWidth: 1,
  },
  preferenceInfo: {
    flex: 1,
    marginRight: 15,
  },
  preferenceLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  preferenceDesc: {
    fontSize: 13,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  actionButtonBorder: {
    borderTopWidth: 1,
  },
  actionIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  actionInfo: {
    flex: 1,
  },
  actionLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 3,
  },
  actionDesc: {
    fontSize: 13,
  },
  actionChevron: {
    fontSize: 28,
    fontWeight: '300',
  },
  logoutButton: {
    backgroundColor: '#FF3B30',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#FF3B30',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  logoutButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});