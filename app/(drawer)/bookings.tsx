import { MaterialIcons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

type Booking = {
  id: string;
  customerName: string;
  tourName: string;
  date: string;
  status: 'Pending' | 'Confirmed' | 'Completed';
  amount: string;
  bookingDate: string;
  participants: number;
};

export default function BookingsScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  // Dummy booking data
  const bookings: Booking[] = [
    {
      id: 'B001',
      customerName: 'John Doe',
      tourName: 'Cebu City Heritage Tour',
      date: '2025-08-25',
      status: 'Pending',
      amount: '₱4,500',
      bookingDate: '2025-08-15',
      participants: 2
    },
    {
      id: 'B002',
      customerName: 'Maria Santos',
      tourName: 'Moalboal Island Hopping',
      date: '2025-08-28',
      status: 'Confirmed',
      amount: '₱6,000',
      bookingDate: '2025-08-12',
      participants: 4
    },
    {
      id: 'B003',
      customerName: 'James Wilson',
      tourName: 'Oslob Whale Shark Experience',
      date: '2025-08-20',
      status: 'Completed',
      amount: '₱5,500',
      bookingDate: '2025-08-10',
      participants: 2
    },
    {
      id: 'B004',
      customerName: 'Lisa Chen',
      tourName: 'Siquijor Mystical Island Tour',
      date: '2025-08-30',
      status: 'Pending',
      amount: '₱7,200',
      bookingDate: '2025-08-14',
      participants: 3
    },
    {
      id: 'B005',
      customerName: 'Robert Garcia',
      tourName: 'Bohol Countryside Adventure',
      date: '2025-08-22',
      status: 'Confirmed',
      amount: '₱8,500',
      bookingDate: '2025-08-11',
      participants: 5
    },
    {
      id: 'B006',
      customerName: 'Anna Rodriguez',
      tourName: 'Camotes Island Paradise',
      date: '2025-08-18',
      status: 'Completed',
      amount: '₱3,800',
      bookingDate: '2025-08-05',
      participants: 2
    },
    {
      id: 'B007',
      customerName: 'Michael Brown',
      tourName: 'Temple of Leah & La Vie Parisienne',
      date: '2025-09-02',
      status: 'Pending',
      amount: '₱2,500',
      bookingDate: '2025-08-16',
      participants: 1
    },
    {
      id: 'B008',
      customerName: 'Sarah Johnson',
      tourName: 'Kawasan Falls Canyoneering',
      date: '2025-08-26',
      status: 'Confirmed',
      amount: '₱4,200',
      bookingDate: '2025-08-13',
      participants: 3
    }
  ];

  const filterOptions = ['All', 'Pending', 'Confirmed', 'Completed'];

  // Filter bookings based on search query and status
  const filteredBookings = bookings.filter(booking => {
    const matchesSearch = booking.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         booking.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         booking.tourName.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = activeFilter === 'All' || booking.status === activeFilter;
    
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending': return '#FF9800';
      case 'Confirmed': return '#4CAF50';
      case 'Completed': return '#2196F3';
      default: return '#666';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Pending': return 'schedule';
      case 'Confirmed': return 'check-circle';
      case 'Completed': return 'done-all';
      default: return 'help';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const handleStatusChange = (bookingId: string, newStatus: 'Pending' | 'Confirmed' | 'Completed') => {
    // Here you would typically update the booking status in your backend/state
    console.log(`Changing booking ${bookingId} status to ${newStatus}`);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Bookings Management</Text>
        <Text style={styles.subtitle}>
          Manage all customer bookings and reservations
        </Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <MaterialIcons name="search" size={20} color="#666" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search by customer name, booking ID, or tour..."
          placeholderTextColor="#999"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')} style={styles.clearButton}>
            <MaterialIcons name="clear" size={20} color="#666" />
          </TouchableOpacity>
        )}
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterScrollView}>
          {filterOptions.map((filter) => (
            <TouchableOpacity
              key={filter}
              style={[
                styles.filterTab,
                activeFilter === filter && styles.activeFilterTab
              ]}
              onPress={() => setActiveFilter(filter)}
            >
              <Text style={[
                styles.filterText,
                activeFilter === filter && styles.activeFilterText
              ]}>
                {filter}
              </Text>
              {filter !== 'All' && (
                <View style={[
                  styles.filterBadge,
                  { backgroundColor: filter === activeFilter ? '#fff' : getStatusColor(filter) }
                ]}>
                  <Text style={[
                    styles.filterBadgeText,
                    { color: filter === activeFilter ? getStatusColor(filter) : '#fff' }
                  ]}>
                    {bookings.filter(b => b.status === filter).length}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Results Info */}
      <View style={styles.resultsInfo}>
        <Text style={styles.resultsText}>
          {filteredBookings.length} booking{filteredBookings.length !== 1 ? 's' : ''} found
        </Text>
      </View>

      {/* Bookings List */}
      <ScrollView style={styles.bookingsList} showsVerticalScrollIndicator={false}>
        {filteredBookings.length === 0 ? (
          <View style={styles.emptyState}>
            <MaterialIcons name="inbox" size={64} color="#ccc" />
            <Text style={styles.emptyTitle}>No bookings found</Text>
            <Text style={styles.emptySubtitle}>
              {searchQuery ? 'Try adjusting your search terms' : 'No bookings match the selected filter'}
            </Text>
          </View>
        ) : (
          filteredBookings.map((booking) => (
            <View key={booking.id} style={styles.bookingCard}>
              {/* Booking Header */}
              <View style={styles.bookingHeader}>
                <View style={styles.bookingIdContainer}>
                  <Text style={styles.bookingId}>#{booking.id}</Text>
                  <View style={[styles.statusBadge, { backgroundColor: `${getStatusColor(booking.status)}15` }]}>
                    <MaterialIcons 
                      name={getStatusIcon(booking.status) as any} 
                      size={14} 
                      color={getStatusColor(booking.status)} 
                    />
                    <Text style={[styles.statusText, { color: getStatusColor(booking.status) }]}>
                      {booking.status}
                    </Text>
                  </View>
                </View>
                <Text style={styles.bookingAmount}>{booking.amount}</Text>
              </View>

              {/* Customer Info */}
              <View style={styles.customerInfo}>
                <MaterialIcons name="person" size={18} color="#666" />
                <Text style={styles.customerName}>{booking.customerName}</Text>
                <MaterialIcons name="group" size={18} color="#666" style={styles.participantIcon} />
                <Text style={styles.participantCount}>{booking.participants} pax</Text>
              </View>

              {/* Tour Info */}
              <View style={styles.tourInfo}>
                <MaterialIcons name="map" size={18} color="#f57c00" />
                <Text style={styles.tourName}>{booking.tourName}</Text>
              </View>

              {/* Date Info */}
              <View style={styles.dateInfo}>
                <View style={styles.dateItem}>
                  <MaterialIcons name="event" size={16} color="#666" />
                  <Text style={styles.dateLabel}>Tour Date: </Text>
                  <Text style={styles.dateValue}>{formatDate(booking.date)}</Text>
                </View>
                <View style={styles.dateItem}>
                  <MaterialIcons name="schedule" size={16} color="#666" />
                  <Text style={styles.dateLabel}>Booked: </Text>
                  <Text style={styles.dateValue}>{formatDate(booking.bookingDate)}</Text>
                </View>
              </View>

              {/* Action Buttons */}
              <View style={styles.actionButtons}>
                {booking.status === 'Pending' && (
                  <>
                    <TouchableOpacity 
                      style={[styles.actionButton, styles.confirmButton]}
                      onPress={() => handleStatusChange(booking.id, 'Confirmed')}
                    >
                      <MaterialIcons name="check" size={16} color="#fff" />
                      <Text style={styles.actionButtonText}>Confirm</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                      style={[styles.actionButton, styles.editButton]}
                      onPress={() => console.log('Edit booking', booking.id)}
                    >
                      <MaterialIcons name="edit" size={16} color="#fff" />
                      <Text style={styles.actionButtonText}>Edit</Text>
                    </TouchableOpacity>
                  </>
                )}
                {booking.status === 'Confirmed' && (
                  <>
                    <TouchableOpacity 
                      style={[styles.actionButton, styles.completeButton]}
                      onPress={() => handleStatusChange(booking.id, 'Completed')}
                    >
                      <MaterialIcons name="done" size={16} color="#fff" />
                      <Text style={styles.actionButtonText}>Complete</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                      style={[styles.actionButton, styles.editButton]}
                      onPress={() => console.log('Edit booking', booking.id)}
                    >
                      <MaterialIcons name="edit" size={16} color="#fff" />
                      <Text style={styles.actionButtonText}>Edit</Text>
                    </TouchableOpacity>
                  </>
                )}
                {booking.status === 'Completed' && (
                  <TouchableOpacity 
                    style={[styles.actionButton, styles.viewButton]}
                    onPress={() => console.log('View booking details', booking.id)}
                  >
                    <MaterialIcons name="visibility" size={16} color="#fff" />
                    <Text style={styles.actionButtonText}>View Details</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#faf9f7',
    padding: 16,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    lineHeight: 22,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 4,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    paddingVertical: 12,
  },
  clearButton: {
    padding: 4,
  },
  filterContainer: {
    marginBottom: 16,
  },
  filterScrollView: {
    paddingRight: 16,
  },
  filterTab: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  activeFilterTab: {
    backgroundColor: '#f57c00',
    borderColor: '#f57c00',
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  activeFilterText: {
    color: '#fff',
  },
  filterBadge: {
    marginLeft: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
    minWidth: 20,
    alignItems: 'center',
  },
  filterBadgeText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  resultsInfo: {
    marginBottom: 16,
  },
  resultsText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  bookingsList: {
    flex: 1,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#666',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    lineHeight: 20,
  },
  bookingCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#f5f5f5',
  },
  bookingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  bookingIdContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bookingId: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginRight: 12,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  bookingAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#f57c00',
  },
  customerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  customerName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginLeft: 8,
    flex: 1,
  },
  participantIcon: {
    marginLeft: 12,
  },
  participantCount: {
    fontSize: 14,
    color: '#666',
    marginLeft: 4,
  },
  tourInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  tourName: {
    fontSize: 14,
    color: '#333',
    marginLeft: 8,
    fontWeight: '500',
    flex: 1,
  },
  dateInfo: {
    marginBottom: 16,
  },
  dateItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  dateLabel: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
  dateValue: {
    fontSize: 12,
    color: '#333',
    fontWeight: '600',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    flex: 1,
    justifyContent: 'center',
  },
  confirmButton: {
    backgroundColor: '#4CAF50',
  },
  editButton: {
    backgroundColor: '#2196F3',
  },
  completeButton: {
    backgroundColor: '#FF9800',
  },
  viewButton: {
    backgroundColor: '#666',
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
});