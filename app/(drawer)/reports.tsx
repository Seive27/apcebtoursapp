// reports.tsx
import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

// Dummy data for reports
const SUMMARY_DATA = {
  totalBookings: 1247,
  totalRevenue: 2845600,
  mostPopularTour: 'Island Hopping Adventure',
};

const MONTHLY_DATA = [
  { month: 'January', bookings: 89, revenue: 198500 },
  { month: 'February', bookings: 76, revenue: 165200 },
  { month: 'March', bookings: 112, revenue: 267800 },
  { month: 'April', bookings: 134, revenue: 315400 },
  { month: 'May', bookings: 156, revenue: 389200 },
  { month: 'June', bookings: 178, revenue: 445600 },
  { month: 'July', bookings: 145, revenue: 356700 },
  { month: 'August', bookings: 123, revenue: 298900 },
  { month: 'September', bookings: 98, revenue: 234100 },
  { month: 'October', bookings: 87, revenue: 198300 },
  { month: 'November', bookings: 102, revenue: 256800 },
  { month: 'December', bookings: 147, revenue: 319100 },
];

interface MonthlyData {
  month: string;
  bookings: number;
  revenue: number;
}

export default function ReportsScreen() {
  // Calculate max bookings for bar chart scaling
  const maxBookings = Math.max(...MONTHLY_DATA.map(data => data.bookings));

  const formatCurrency = (amount: number): string => {
    return `₱${amount.toLocaleString()}`;
  };

  const SummaryCard = ({ title, value, icon }: { title: string; value: string; icon: string }) => (
    <View style={styles.summaryCard}>
      <Text style={styles.summaryIcon}>{icon}</Text>
      <Text style={styles.summaryTitle}>{title}</Text>
      <Text style={styles.summaryValue}>{value}</Text>
    </View>
  );

  const BarChart = () => (
    <View style={styles.chartContainer}>
      <Text style={styles.chartTitle}>Monthly Bookings</Text>
      <View style={styles.chart}>
        {MONTHLY_DATA.map((data, index) => {
          const barHeight = (data.bookings / maxBookings) * 120; // Max height of 120
          return (
            <View key={index} style={styles.barContainer}>
              <View style={styles.barWrapper}>
                <View style={[styles.bar, { height: barHeight }]} />
                <Text style={styles.barValue}>{data.bookings}</Text>
              </View>
              <Text style={styles.barLabel}>{data.month.slice(0, 3)}</Text>
            </View>
          );
        })}
      </View>
    </View>
  );

  const MonthlyDataTable = () => (
    <View style={styles.tableContainer}>
      <Text style={styles.tableTitle}>Monthly Breakdown</Text>
      
      {/* Table Header */}
      <View style={styles.tableHeader}>
        <Text style={[styles.tableHeaderText, styles.monthColumn]}>Month</Text>
        <Text style={[styles.tableHeaderText, styles.bookingsColumn]}>Bookings</Text>
        <Text style={[styles.tableHeaderText, styles.revenueColumn]}>Revenue</Text>
      </View>

      {/* Table Rows */}
      {MONTHLY_DATA.map((data, index) => (
        <View key={index} style={[styles.tableRow, index % 2 === 0 && styles.tableRowEven]}>
          <Text style={[styles.tableCellText, styles.monthColumn]}>{data.month}</Text>
          <Text style={[styles.tableCellText, styles.bookingsColumn]}>{data.bookings}</Text>
          <Text style={[styles.tableCellText, styles.revenueColumn]}>
            {formatCurrency(data.revenue)}
          </Text>
        </View>
      ))}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Reports</Text>
          <Text style={styles.description}>
            Generate and view sales, bookings, and performance reports for analysis.
          </Text>
        </View>

        {/* Summary Cards */}
        <View style={styles.summaryContainer}>
          <SummaryCard
            title="Total Bookings"
            value={SUMMARY_DATA.totalBookings.toLocaleString()}
            icon="📊"
          />
          <SummaryCard
            title="Total Revenue"
            value={formatCurrency(SUMMARY_DATA.totalRevenue)}
            icon="💰"
          />
          <SummaryCard
            title="Popular Tour"
            value={SUMMARY_DATA.mostPopularTour}
            icon="🏆"
          />
        </View>

        {/* Bar Chart */}
        <BarChart />

        {/* Monthly Data Table */}
        <MonthlyDataTable />

        {/* Bottom padding */}
        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#faf9f7',
  },
  scrollView: {
    flex: 1,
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
    marginBottom: 20,
  },

  // Summary Cards
  summaryContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 24,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  summaryIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  summaryTitle: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    marginBottom: 4,
    fontWeight: '500',
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },

  // Bar Chart
  chartContainer: {
    backgroundColor: '#ffffff',
    margin: 20,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  chart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 180,
    paddingBottom: 30,
  },
  barContainer: {
    alignItems: 'center',
    flex: 1,
  },
  barWrapper: {
    alignItems: 'center',
    justifyContent: 'flex-end',
    height: 140,
  },
  bar: {
    backgroundColor: '#2E7D32',
    width: 20,
    borderRadius: 4,
    marginBottom: 4,
  },
  barValue: {
    fontSize: 10,
    color: '#333',
    fontWeight: '500',
  },
  barLabel: {
    fontSize: 10,
    color: '#666',
    marginTop: 8,
    transform: [{ rotate: '-45deg' }],
  },

  // Table
  tableContainer: {
    backgroundColor: '#ffffff',
    margin: 20,
    borderRadius: 12,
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
  tableTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    padding: 20,
    paddingBottom: 16,
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#f5f5f5',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  tableHeaderText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  tableRowEven: {
    backgroundColor: '#f9f9f9',
  },
  tableCellText: {
    fontSize: 14,
    color: '#333',
  },
  monthColumn: {
    flex: 2,
  },
  bookingsColumn: {
    flex: 1.5,
    textAlign: 'center',
  },
  revenueColumn: {
    flex: 2,
    textAlign: 'right',
  },
  bottomSpacer: {
    height: 20,
  },
});