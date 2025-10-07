import AsyncStorage from '@react-native-async-storage/async-storage';

// Register: Save user with isLoggedIn = true
export const saveUser = async (user) => {
  try {
    await AsyncStorage.setItem('user', JSON.stringify({ ...user, isLoggedIn: true }));
  } catch (error) {
    console.error('Error saving user:', error);
  }
};

export const getUser = async () => {
  try {
    const user = await AsyncStorage.getItem('user');
    if (user) {
      const parsedUser = JSON.parse(user);
      // Return user only if logged in
      return parsedUser.isLoggedIn ? parsedUser : null;
    }
    return null;
  } catch (error) {
    console.error('Error getting user:', error);
    return null;
  }
};

export const savePassword = async (email, password) => {
  try {
    await AsyncStorage.setItem(`password_${email}`, password);
  } catch (error) {
    console.error('Error saving password:', error);
  }
};

export const getStoredPassword = async (email) => {
  try {
    return await AsyncStorage.getItem(`password_${email}`);
  } catch (error) {
    console.error('Error getting password:', error);
    return null;
  }
};

export const getSavedJobs = async () => {
  try {
    const jobs = await AsyncStorage.getItem('savedJobs');
    return jobs ? JSON.parse(jobs) : [];
  } catch (error) {
    console.error('Error getting saved jobs:', error);
    return [];
  }
};

export const saveJob = async (job) => {
  try {
    const savedJobs = await getSavedJobs();
    const exists = savedJobs.some(j => j.id === job.id);
    if (!exists) {
      savedJobs.push(job);
      await AsyncStorage.setItem('savedJobs', JSON.stringify(savedJobs));
    }
  } catch (error) {
    console.error('Error saving job:', error);
  }
};

export const removeSavedJob = async (jobId) => {
  try {
    const savedJobs = await getSavedJobs();
    const filtered = savedJobs.filter(j => j.id !== jobId);
    await AsyncStorage.setItem('savedJobs', JSON.stringify(filtered));
  } catch (error) {
    console.error('Error removing job:', error);
  }
};

// Login: Set user isLoggedIn = true
export const login = async (user) => {
  try {
    // const userStr = await AsyncStorage.getItem('user');
    // if (userStr) {
    //   const user = JSON.parse(userStr);
      await AsyncStorage.setItem('user', JSON.stringify({ ...user, isLoggedIn: true }));
    // }
  } catch (error) {
    console.error('Error logging in:', error);
  }
};

// Logout: Set user isLoggedIn = false (keeps all data)
export const logout = async () => {
  try {
    const user = await getUser();
    if (user) {
      await AsyncStorage.setItem('user', JSON.stringify({ ...user, isLoggedIn: false }));
    }
  } catch (error) {
    console.error('Error logging out:', error);
  }
};

// Optional: Complete clear including all data (for account deletion, etc.)
export const clearAllStorage = async () => {
  try {
    await AsyncStorage.clear();
  } catch (error) {
    console.error('Error clearing all storage:', error);
  }
};