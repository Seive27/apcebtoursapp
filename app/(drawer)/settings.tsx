import { MaterialIcons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    Alert,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Switch,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

// Type definitions
interface SettingsSectionProps {
  title: string;
  children: React.ReactNode;
}

interface SettingsItemProps {
  icon: keyof typeof MaterialIcons.glyphMap;
  title: string;
  onPress?: () => void;
  rightComponent?: React.ReactNode;
  showArrow?: boolean;
}

const AdminSettingsScreen: React.FC = () => {
  const [isDarkTheme, setIsDarkTheme] = useState<boolean>(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState<boolean>(true);

  const showAlert = (title: string, message: string = 'Feature coming soon!'): void => {
    Alert.alert(title, message);
  };

  const SettingsSection: React.FC<SettingsSectionProps> = ({ title, children }) => (
    <View style={styles.section}>
      <Text style={styles.sectionHeader}>{title}</Text>
      <View style={styles.sectionContent}>
        {children}
      </View>
    </View>
  );

  const SettingsItem: React.FC<SettingsItemProps> = ({ 
    icon, 
    title, 
    onPress, 
    rightComponent, 
    showArrow = true 
  }) => (
    <TouchableOpacity 
      style={styles.settingsItem} 
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.itemLeft}>
        <MaterialIcons name={icon} size={24} color="#666" style={styles.itemIcon} />
        <Text style={styles.itemTitle}>{title}</Text>
      </View>
      <View style={styles.itemRight}>
        {rightComponent}
        {showArrow && <MaterialIcons name="chevron-right" size={24} color="#ccc" />}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Profile & Account Section */}
        <SettingsSection title="Profile & Account">
          <SettingsItem
            icon="person"
            title="Edit Profile"
            onPress={() => showAlert('Edit Profile')}
          />
          <SettingsItem
            icon="lock"
            title="Change Password"
            onPress={() => showAlert('Change Password')}
          />
          <SettingsItem
            icon="email"
            title="Update Email"
            onPress={() => showAlert('Update Email')}
          />
        </SettingsSection>

        {/* System Preferences Section */}
        <SettingsSection title="System Preferences">
          <SettingsItem
            icon="palette"
            title="Dark Theme"
            rightComponent={
              <Switch
                value={isDarkTheme}
                onValueChange={(value: boolean) => {
                  setIsDarkTheme(value);
                  showAlert('Theme Changed', `Switched to ${value ? 'dark' : 'light'} theme`);
                }}
              />
            }
            showArrow={false}
          />
          <SettingsItem
            icon="notifications"
            title="Notifications"
            rightComponent={
              <Switch
                value={notificationsEnabled}
                onValueChange={(value: boolean) => {
                  setNotificationsEnabled(value);
                  showAlert('Notifications', `Notifications ${value ? 'enabled' : 'disabled'}`);
                }}
              />
            }
            showArrow={false}
          />
          <SettingsItem
            icon="language"
            title="Language"
            onPress={() => showAlert('Language Settings')}
          />
        </SettingsSection>

        {/* Tour & Booking Preferences Section */}
        <SettingsSection title="Tour & Booking Preferences">
          <SettingsItem
            icon="event"
            title="Default Booking Rules"
            onPress={() => showAlert('Default Booking Rules')}
          />
          <SettingsItem
            icon="payment"
            title="Payment Options"
            onPress={() => showAlert('Payment Options')}
          />
          <SettingsItem
            icon="cancel"
            title="Cancellation Settings"
            onPress={() => showAlert('Cancellation Settings')}
          />
        </SettingsSection>

        {/* Data & Reports Section */}
        <SettingsSection title="Data & Reports">
          <SettingsItem
            icon="file-download"
            title="Export Reports"
            onPress={() => showAlert('Export Reports')}
          />
          <SettingsItem
            icon="backup"
            title="Backup Data"
            onPress={() => showAlert('Backup Data')}
          />
          <SettingsItem
            icon="restore"
            title="Restore Data"
            onPress={() => showAlert('Restore Data')}
          />
        </SettingsSection>

        {/* Security & Privacy Section */}
        <SettingsSection title="Security & Privacy">
          <SettingsItem
            icon="lock-reset"
            title="Reset Password"
            onPress={() => showAlert('Reset Password')}
          />
          <SettingsItem
            icon="devices"
            title="Log Out Other Devices"
            onPress={() => showAlert('Log Out Other Devices', 'This will log you out of all other devices')}
          />
          <SettingsItem
            icon="info"
            title="App Version"
            rightComponent={<Text style={styles.versionText}>v1.0.0</Text>}
            showArrow={false}
          />
        </SettingsSection>

        {/* Logout Button */}
        <View style={styles.logoutSection}>
          <TouchableOpacity 
            style={styles.logoutButton}
            onPress={() => showAlert('Logout', 'Are you sure you want to logout?')}
          >
            <MaterialIcons name="logout" size={24} color="#fff" />
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e1e5e9',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  scrollView: {
    flex: 1,
  },
  section: {
    marginTop: 24,
  },
  sectionHeader: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    paddingHorizontal: 16,
    paddingBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  sectionContent: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  settingsItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f3f4',
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  itemIcon: {
    marginRight: 16,
  },
  itemTitle: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  itemRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  versionText: {
    fontSize: 14,
    color: '#666',
    marginRight: 8,
  },
  logoutSection: {
    paddingHorizontal: 16,
    paddingVertical: 32,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#dc3545',
    paddingVertical: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginLeft: 8,
  },
});

export default AdminSettingsScreen;