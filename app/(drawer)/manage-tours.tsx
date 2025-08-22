// manage-tours.tsx
import React, { useState } from 'react';
import {
  Alert,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

interface Tour {
  id: string;
  title: string;
  price: number;
  duration: string;
  image: string;
  type: 'regular' | 'combo';
  location: string;
}

// Dummy tour data
const DUMMY_TOURS: Tour[] = [
  {
    id: '1',
    title: 'Island Hopping Adventure',
    price: 2500,
    duration: '8 hours',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=300&h=200&fit=crop',
    type: 'regular',
    location: 'Bohol',
  },
  {
    id: '2',
    title: 'City Heritage Walk',
    price: 800,
    duration: '3 hours',
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=300&h=200&fit=crop',
    type: 'regular',
    location: 'Cebu City',
  },
  {
    id: '3',
    title: 'Mountain Trekking Experience',
    price: 1800,
    duration: '6 hours',
    image: 'https://images.unsplash.com/photo-1464822759844-d150b9fd26a4?w=300&h=200&fit=crop',
    type: 'combo',
    location: 'Siquijor',
  },
  {
    id: '4',
    title: 'Beach & Snorkeling Tour',
    price: 2200,
    duration: '5 hours',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=300&h=200&fit=crop',
    type: 'regular',
    location: 'Bantayan',
  },
  {
    id: '5',
    title: 'Cultural Food Tour',
    price: 1200,
    duration: '4 hours',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=300&h=200&fit=crop',
    type: 'combo',
    location: 'Cebu City',
  },
];

type TabType = 'all' | 'regular' | 'combo';

export default function ManageToursScreen(): React.JSX.Element {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeTab, setActiveTab] = useState<TabType>('all');

  // Filter tours based on search and active tab
  const filteredTours = DUMMY_TOURS.filter((tour: Tour) => {
    const matchesSearch = 
      tour.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tour.id.includes(searchQuery) ||
      tour.location.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesTab = activeTab === 'all' || 
      (activeTab === 'regular' && tour.type === 'regular') ||
      (activeTab === 'combo' && tour.type === 'combo');
    
    return matchesSearch && matchesTab;
  });

  // Count tours by type for badges
  const tourCounts = {
    all: DUMMY_TOURS.length,
    regular: DUMMY_TOURS.filter((tour: Tour) => tour.type === 'regular').length,
    combo: DUMMY_TOURS.filter((tour: Tour) => tour.type === 'combo').length,
  };

  const handleEditTour = (tourId: string): void => {
    Alert.alert('Edit Tour', `Editing tour with ID: ${tourId}`);
  };

  const handleDeleteTour = (tourId: string, tourTitle: string): void => {
    Alert.alert(
      'Delete Tour',
      `Are you sure you want to delete "${tourTitle}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => console.log('Deleted:', tourId) },
      ]
    );
  };

  const handleAddTour = (): void => {
    Alert.alert('Add New Tour', 'Opening add tour form...');
  };

  const renderTourItem = (tour: Tour): React.JSX.Element => (
    <View key={tour.id} style={styles.tourCard}>
      <Image source={{ uri: tour.image }} style={styles.tourImage} />
      <View style={styles.tourInfo}>
        <Text style={styles.tourTitle}>{tour.title}</Text>
        <View style={styles.tourDetails}>
          <Text style={styles.tourPrice}>₱{tour.price.toLocaleString()}</Text>
          <Text style={styles.tourDuration}>{tour.duration}</Text>
        </View>
      </View>
      <View style={styles.actionButtons}>
        <TouchableOpacity
          style={[styles.actionButton, styles.editButton]}
          onPress={() => handleEditTour(tour.id)}
        >
          <Text style={styles.editButtonText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.actionButton, styles.deleteButton]}
          onPress={() => handleDeleteTour(tour.id, tour.title)}
        >
          <Text style={styles.deleteButtonText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Manage Tours</Text>
        <Text style={styles.description}>
          Add, edit, or remove available tours. Update tour prices, descriptions, and highlights here.
        </Text>
        
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search by tour name, ID, or location..."
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Filter Tabs */}
        <View style={styles.tabsContainer}>
          <TouchableOpacity
            style={[
              styles.tab,
              activeTab === 'all' && styles.activeTab
            ]}
            onPress={() => setActiveTab('all')}
          >
            <Text style={[
              styles.tabText,
              activeTab === 'all' && styles.activeTabText
            ]}>
              All
            </Text>
            <View style={[styles.badge, activeTab === 'all' && styles.activeBadge]}>
              <Text style={[styles.badgeText, activeTab === 'all' && styles.activeBadgeText]}>
                {tourCounts.all}
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.tab,
              activeTab === 'regular' && styles.activeTab
            ]}
            onPress={() => setActiveTab('regular')}
          >
            <Text style={[
              styles.tabText,
              activeTab === 'regular' && styles.activeTabText
            ]}>
              Regular Packages
            </Text>
            <View style={[styles.badge, activeTab === 'regular' && styles.activeBadge]}>
              <Text style={[styles.badgeText, activeTab === 'regular' && styles.activeBadgeText]}>
                {tourCounts.regular}
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.tab,
              activeTab === 'combo' && styles.activeTab
            ]}
            onPress={() => setActiveTab('combo')}
          >
            <Text style={[
              styles.tabText,
              activeTab === 'combo' && styles.activeTabText
            ]}>
              Combo Packages
            </Text>
            <View style={[styles.badge, activeTab === 'combo' && styles.activeBadge]}>
              <Text style={[styles.badgeText, activeTab === 'combo' && styles.activeBadgeText]}>
                {tourCounts.combo}
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.toursList}>
          {filteredTours.map(renderTourItem)}
        </View>
        {/* Add some bottom padding to ensure last item is visible above FAB */}
        <View style={styles.bottomSpacer} />
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity style={styles.fab} onPress={handleAddTour}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#faf9f7',
  },
  header: {
    padding: 20,
    paddingBottom: 10,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  description: {
    fontSize: 16,
    color: '#666',
    lineHeight: 22,
  },
  scrollView: {
    flex: 1,
  },
  toursList: {
    paddingHorizontal: 20,
  },
  tourCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },
  tourImage: {
    width: '100%',
    height: 200,
    backgroundColor: '#f0f0f0',
  },
  tourInfo: {
    padding: 16,
  },
  tourTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  tourDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  tourPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  tourDuration: {
    fontSize: 14,
    color: '#666',
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  actionButtons: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  actionButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editButton: {
    backgroundColor: '#E3F2FD',
    borderRightWidth: 0.5,
    borderRightColor: '#f0f0f0',
  },
  deleteButton: {
    backgroundColor: '#FFEBEE',
  },
  editButtonText: {
    color: '#1976D2',
    fontWeight: '600',
    fontSize: 16,
  },
  deleteButtonText: {
    color: '#D32F2F',
    fontWeight: '600',
    fontSize: 16,
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 30,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#2E7D32',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  fabText: {
    fontSize: 24,
    color: '#ffffff',
    fontWeight: 'bold',
  },
  bottomSpacer: {
    height: 100,
  },

  // Search Bar Styles
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 10,
    paddingHorizontal: 12,
    marginTop: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: '#333',
  },

  // Filter Tabs Styles
  tabsContainer: {
    flexDirection: 'row',
    marginBottom: 12,
    backgroundColor: '#f8f9fa',
    borderRadius: 25,
    padding: 4,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 20,
    gap: 6,
    minHeight: 44,
  },
  activeTab: {
    backgroundColor: '#2E7D32',
    shadowColor: '#2E7D32',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  tabText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666',
    textAlign: 'center',
    flexShrink: 1,
  },
  activeTabText: {
    color: '#ffffff',
    fontWeight: '700',
  },
  badge: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 12,
    minWidth: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  activeBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    borderColor: 'transparent',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#2E7D32',
  },
  activeBadgeText: {
    color: '#ffffff',
  },
});