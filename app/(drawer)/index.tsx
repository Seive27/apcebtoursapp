import { MaterialIcons } from '@expo/vector-icons';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type Booking = {
  id: string;
  customer: string;
  date: string;
  status: string;
  tourType: string;
  amount: string;
};

type Tour = {
  id: number;
  title: string;
  price: string;
  duration: string;
  image: any;
  bookings: number;
  rating: number;
};

type ComboPackage = {
  id: number;
  name: string;
  duration: string;
  priceRange: string;
  image: any;
  popularity: string;
  savings: string;
};

export default function AdminDashboard() {
  const stats = [
    { 
      label: "Total Bookings", 
      value: "125", 
      icon: "book-online",
      color: "#4CAF50",
      trend: "+12%",
      subtitle: "This month"
    },
    { 
      label: "Total Revenue", 
      value: "₱320K", 
      icon: "attach-money",
      color: "#f57c00",
      trend: "+8%",
      subtitle: "This month"
    },
    { 
      label: "Upcoming Tours", 
      value: "8", 
      icon: "tour",
      color: "#2196F3",
      trend: "+3",
      subtitle: "Next week"
    },
    { 
      label: "Active Customers", 
      value: "89", 
      icon: "people",
      color: "#9C27B0",
      trend: "+15%",
      subtitle: "Growing"
    },
  ];

  const pendingBookings: Booking[] = [
    { 
      id: "B001", 
      customer: "John Doe", 
      date: "2025-08-20", 
      status: "Pending",
      tourType: "Cebu City Tour",
      amount: "₱4,500"
    },
    { 
      id: "B002", 
      customer: "Jane Smith", 
      date: "2025-08-21", 
      status: "Pending",
      tourType: "Moalboal Adventure",
      amount: "₱6,000"
    },
    { 
      id: "B003", 
      customer: "Mark Lee", 
      date: "2025-08-22", 
      status: "Pending",
      tourType: "Oslob Whale Shark",
      amount: "₱5,500"
    },
  ];

  const tours: Tour[] = [
    {
      id: 1,
      title: "Cebu City Tour",
      price: "₱3,500 - ₱6,000",
      duration: "1 Day",
      image: require('@/assets/images/city-tour.jpg'),
      bookings: 45,
      rating: 4.8
    },
    {
      id: 2,
      title: "Moalboal Tour",
      price: "₱4,500 - ₱7,000",
      duration: "1 Day",
      image: require('@/assets/images/moalboal-tour.jpg'),
      bookings: 32,
      rating: 4.9
    }
  ];

  const comboPackages: ComboPackage[] = [
    {
      id: 1,
      name: "Moalboal to Oslob",
      duration: "2 Days",
      priceRange: "₱8K - ₱13.5K",
      image: require('@/assets/images/moalboal-tour.jpg'),
      popularity: "Most Popular",
      savings: "Save ₱2,000"
    },
    {
      id: 2,
      name: "City, Moalboal, & Oslob Tour",
      duration: "3 Days",
      priceRange: "₱16K - ₱21.5K",
      image: require('@/assets/images/city-tour.jpg'),
      popularity: "Premium",
      savings: "Save ₱3,500"
    }
  ];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'pending': return '#FF9800';
      case 'approved': return '#4CAF50';
      case 'rejected': return '#f44336';
      default: return '#666';
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.headerTitle}>Admin Dashboard</Text>
            <Text style={styles.headerSubtitle}>Manage your tour business efficiently</Text>
          </View>
          <TouchableOpacity style={styles.notificationButton}>
            <MaterialIcons name="notifications-outline" size={24} color="#f57c00" />
            <View style={styles.notificationBadge}>
              <Text style={styles.badgeText}>3</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Stats Section */}
        <View style={styles.statsContainer}>
          {stats.map((stat, index) => (
            <View key={index} style={styles.statCard}>
              <View style={styles.statHeader}>
                <View style={[styles.iconContainer, { backgroundColor: `${stat.color}15` }]}>
                  <MaterialIcons name={stat.icon as any} size={24} color={stat.color} />
                </View>
                <View style={styles.trendContainer}>
                  <MaterialIcons 
                    name={stat.trend.startsWith('+') ? "trending-up" : "trending-down"} 
                    size={16} 
                    color={stat.trend.startsWith('+') ? "#4CAF50" : "#f44336"} 
                  />
                  <Text style={[styles.trendText, { color: stat.trend.startsWith('+') ? "#4CAF50" : "#f44336" }]}>
                    {stat.trend}
                  </Text>
                </View>
              </View>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
              <Text style={styles.statSubtitle}>{stat.subtitle}</Text>
            </View>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionGrid}>
            <TouchableOpacity style={styles.quickActionCard}>
              <MaterialIcons name="add-circle-outline" size={32} color="#f57c00" />
              <Text style={styles.quickActionText}>Add Tour</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickActionCard}>
              <MaterialIcons name="book-online" size={32} color="#4CAF50" />
              <Text style={styles.quickActionText}>New Booking</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickActionCard}>
              <MaterialIcons name="assessment" size={32} color="#2196F3" />
              <Text style={styles.quickActionText}>View Reports</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickActionCard}>
              <MaterialIcons name="settings" size={32} color="#9C27B0" />
              <Text style={styles.quickActionText}>Settings</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Pending Bookings */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Pending Bookings</Text>
            <TouchableOpacity>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          
          {pendingBookings.map((booking) => (
            <View key={booking.id} style={styles.bookingCard}>
              <View style={styles.bookingLeft}>
                <View style={styles.bookingHeader}>
                  <Text style={styles.bookingId}>#{booking.id}</Text>
                  <View style={[styles.statusBadge, { backgroundColor: `${getStatusColor(booking.status)}15` }]}>
                    <Text style={[styles.statusText, { color: getStatusColor(booking.status) }]}>
                      {booking.status}
                    </Text>
                  </View>
                </View>
                <Text style={styles.customerName}>{booking.customer}</Text>
                <Text style={styles.tourType}>{booking.tourType}</Text>
                <View style={styles.bookingInfo}>
                  <MaterialIcons name="calendar-today" size={14} color="#666" />
                  <Text style={styles.bookingDate}>{formatDate(booking.date)}</Text>
                  <MaterialIcons name="attach-money" size={14} color="#666" style={{ marginLeft: 10 }} />
                  <Text style={styles.bookingAmount}>{booking.amount}</Text>
                </View>
              </View>
              <View style={styles.bookingActions}>
                <TouchableOpacity style={[styles.actionButton, styles.approveButton]}>
                  <MaterialIcons name="check" size={16} color="#fff" />
                  <Text style={styles.actionText}>Approve</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.actionButton, styles.rejectButton]}>
                  <MaterialIcons name="close" size={16} color="#fff" />
                  <Text style={styles.actionText}>Reject</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {/* Manage Tours */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Manage Tours</Text>
            <TouchableOpacity>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          
          {tours.map((tour) => (
            <View key={tour.id} style={styles.manageCard}>
              <Image source={tour.image} style={styles.manageImage} />
              <View style={styles.manageContent}>
                <View style={styles.manageHeader}>
                  <Text style={styles.manageTitle}>{tour.title}</Text>
                  <View style={styles.ratingContainer}>
                    <MaterialIcons name="star" size={16} color="#FFD700" />
                    <Text style={styles.ratingText}>{tour.rating}</Text>
                  </View>
                </View>
                <Text style={styles.managePrice}>{tour.price}</Text>
                <View style={styles.manageInfo}>
                  <View style={styles.infoItem}>
                    <MaterialIcons name="access-time" size={14} color="#666" />
                    <Text style={styles.infoText}>{tour.duration}</Text>
                  </View>
                  <View style={styles.infoItem}>
                    <MaterialIcons name="people" size={14} color="#666" />
                    <Text style={styles.infoText}>{tour.bookings} bookings</Text>
                  </View>
                </View>
                <View style={styles.manageActions}>
                  <TouchableOpacity style={[styles.actionButton, styles.editButton]}>
                    <MaterialIcons name="edit" size={16} color="#fff" />
                    <Text style={styles.actionText}>Edit</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={[styles.actionButton, styles.deleteButton]}>
                    <MaterialIcons name="delete" size={16} color="#fff" />
                    <Text style={styles.actionText}>Delete</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Manage Combo Packages */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Combo Packages</Text>
            <TouchableOpacity>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          
          {comboPackages.map((combo) => (
            <View key={combo.id} style={styles.manageCard}>
              <View style={styles.imageContainer}>
                <Image source={combo.image} style={styles.manageImage} />
                <View style={styles.popularityBadge}>
                  <Text style={styles.popularityText}>{combo.popularity}</Text>
                </View>
              </View>
              <View style={styles.manageContent}>
                <View style={styles.manageHeader}>
                  <Text style={styles.manageTitle}>{combo.name}</Text>
                  <View style={styles.savingsContainer}>
                    <Text style={styles.savingsText}>{combo.savings}</Text>
                  </View>
                </View>
                <Text style={styles.managePrice}>{combo.priceRange}</Text>
                <View style={styles.manageInfo}>
                  <View style={styles.infoItem}>
                    <MaterialIcons name="access-time" size={14} color="#666" />
                    <Text style={styles.infoText}>{combo.duration}</Text>
                  </View>
                </View>
                <View style={styles.manageActions}>
                  <TouchableOpacity style={[styles.actionButton, styles.editButton]}>
                    <MaterialIcons name="edit" size={16} color="#fff" />
                    <Text style={styles.actionText}>Edit</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={[styles.actionButton, styles.deleteButton]}>
                    <MaterialIcons name="delete" size={16} color="#fff" />
                    <Text style={styles.actionText}>Delete</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#faf9f7", 
    padding: 16 
  },
  header: { 
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    paddingTop: 10
  },
  headerTitle: { 
    fontSize: 28, 
    fontWeight: "bold",
    color: '#333'
  },
  headerSubtitle: { 
    fontSize: 14, 
    color: "#666",
    marginTop: 4
  },
  notificationButton: {
    position: 'relative',
    padding: 8,
    backgroundColor: '#fff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  notificationBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: '#f44336',
    borderRadius: 8,
    width: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center'
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold'
  },
  statsContainer: { 
    flexDirection: "row", 
    flexWrap: 'wrap',
    justifyContent: "space-between", 
    marginBottom: 24
  },
  statCard: { 
    backgroundColor: "#fff", 
    padding: 16, 
    borderRadius: 16, 
    width: '48%',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center'
  },
  trendContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  trendText: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 2
  },
  statValue: { 
    fontSize: 24, 
    fontWeight: "bold",
    color: '#333',
    marginBottom: 4
  },
  statLabel: { 
    fontSize: 14, 
    color: "#666",
    fontWeight: '500'
  },
  statSubtitle: {
    fontSize: 12,
    color: '#999',
    marginTop: 2
  },
  quickActions: {
    marginBottom: 24
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between'
  },
  quickActionCard: {
    backgroundColor: '#fff',
    width: '48%',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  quickActionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginTop: 8
  },
  section: {
    marginBottom: 24
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16
  },
  sectionTitle: { 
    fontSize: 20, 
    fontWeight: "bold",
    color: '#333'
  },
  viewAllText: {
    fontSize: 14,
    color: '#f57c00',
    fontWeight: '600'
  },
  bookingCard: { 
    backgroundColor: "#fff", 
    padding: 16, 
    borderRadius: 12, 
    flexDirection: "row", 
    justifyContent: "space-between", 
    alignItems: "center", 
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  bookingLeft: {
    flex: 1
  },
  bookingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8
  },
  bookingId: { 
    fontWeight: "bold",
    fontSize: 16,
    color: '#333'
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginLeft: 8
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600'
  },
  customerName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4
  },
  tourType: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8
  },
  bookingInfo: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  bookingDate: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4
  },
  bookingAmount: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
    fontWeight: '600'
  },
  bookingActions: { 
    flexDirection: "column", 
    gap: 8
  },
  actionButton: { 
    paddingHorizontal: 12, 
    paddingVertical: 8, 
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 80,
    justifyContent: 'center'
  },
  approveButton: {
    backgroundColor: "#4caf50"
  },
  rejectButton: {
    backgroundColor: "#f44336"
  },
  editButton: {
    backgroundColor: "#2196f3"
  },
  deleteButton: {
    backgroundColor: "#f44336"
  },
  actionText: { 
    color: "#fff", 
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4
  },
  manageCard: { 
    backgroundColor: "#fff", 
    padding: 16, 
    borderRadius: 12, 
    flexDirection: "row", 
    alignItems: "flex-start", 
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  imageContainer: {
    position: 'relative'
  },
  manageImage: { 
    width: 80, 
    height: 80, 
    borderRadius: 12, 
    marginRight: 16
  },
  popularityBadge: {
    position: 'absolute',
    top: 4,
    right: 20,
    backgroundColor: '#f57c00',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4
  },
  popularityText: {
    fontSize: 10,
    color: '#fff',
    fontWeight: '600'
  },
  manageContent: {
    flex: 1
  },
  manageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4
  },
  manageTitle: { 
    fontWeight: "bold", 
    fontSize: 16,
    color: '#333',
    flex: 1
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginLeft: 2
  },
  savingsContainer: {
    backgroundColor: '#4CAF5015',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6
  },
  savingsText: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '600'
  },
  managePrice: {
    fontSize: 16,
    fontWeight: '600',
    color: '#f57c00',
    marginBottom: 8
  },
  manageInfo: {
    flexDirection: 'row',
    marginBottom: 12
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16
  },
  infoText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4
  },
  manageActions: { 
    flexDirection: "row", 
    gap: 8
  },
});