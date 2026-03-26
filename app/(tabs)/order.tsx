import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  FlatList,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useTheme } from "../data/ThemeContext"; // Import theme context

/* ================= TYPES ================= */
type Order = {
  id: string;
  date: string;
  time: string;
  items: { name: string; quantity: number; price: number }[];
  totalAmount: number;
  status: "Order Placed" | "Preparing" | "On the way" | "Delivered" | "Cancelled";
  canReorder?: boolean;
  canCancel?: boolean;
  reason?: string;
};

type FilterType = "All" | "Active" | "Delivered" | "Cancelled";

export default function OrderScreen() {
  const router = useRouter();
  const { colors, mode } = useTheme(); // Get theme colors

  /* ================= DATA ================= */
  const [orders, setOrders] = useState<Order[]>([
    {
      id: "SAT1235",
      date: "21 Jan 2026",
      time: "12:45 PM",
      items: [{ name: "Rajma Chawal (Satvik)", quantity: 2, price: 280 }],
      totalAmount: 560,
      status: "Order Placed",
      canCancel: true,
    },
    {
      id: "SAT1234",
      date: "20 Jan 2026",
      time: "7:30 PM",
      items: [{ name: "Satvik Thali", quantity: 1, price: 420 }],
      totalAmount: 420,
      status: "Delivered",
      canReorder: true,
    },
    {
      id: "SAT1237",
      date: "22 Jan 2026",
      time: "1:30 PM",
      items: [{ name: "Chole Bhature (Veg)", quantity: 2, price: 180 }],
      totalAmount: 360,
      status: "On the way",
      canCancel: false,
    },
    {
      id: "SAT1238",
      date: "23 Jan 2026",
      time: "11:00 AM",
      items: [{ name: "Jain Thali", quantity: 1, price: 380 }],
      totalAmount: 380,
      status: "Preparing",
      canCancel: true,
    },
    {
      id: "SAT1245",
      date: "24 Jan 2026",
      time: "8:00 PM",
      items: [{ name: "Butter Paneer", quantity: 1, price: 320 }],
      totalAmount: 320,
      status: "Delivered",
      canReorder: true,
    },
    {
      id: "SAT1246",
      date: "25 Jan 2026",
      time: "7:15 PM",
      items: [{ name: "Vegetable Biryani", quantity: 2, price: 240 }],
      totalAmount: 480,
      status: "Cancelled",
      reason: "Order cancelled by customer",
      canReorder: true,
    },
    {
      id: "SAT1247",
      date: "26 Jan 2026",
      time: "6:30 PM",
      items: [{ name: "Tandoori Roti", quantity: 4, price: 20 }],
      totalAmount: 80,
      status: "Cancelled",
      reason: "Restaurant was closed",
      canReorder: true,
    },
  ]);

  const [refreshing, setRefreshing] = useState(false);
  const [activeFilter, setActiveFilter] = useState<FilterType>("All");
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1200);
  };

  /* ================= STATUS STYLE ================= */
  const getStatus = (status: Order["status"]) => {
    const map = {
      "Order Placed": { 
        bg: mode === 'dark' ? '#1B5E20' : '#E8F5E9', 
        text: colors.primary,
        icon: "receipt" as const 
      },
      Preparing: { 
        bg: mode === 'dark' ? '#5D4037' : '#FFF3E0', 
        text: colors.warning,
        icon: "restaurant" as const 
      },
      "On the way": { 
        bg: mode === 'dark' ? '#1B5E20' : '#E8F5E9', 
        text: colors.success,
        icon: "bicycle" as const 
      },
      Delivered: { 
        bg: mode === 'dark' ? '#1B5E20' : '#E8F5E9', 
        text: colors.success,
        icon: "checkmark-circle" as const 
      },
      Cancelled: { 
        bg: mode === 'dark' ? '#4A235A' : '#FFEBEE', 
        text: colors.danger,
        icon: "close-circle" as const 
      },
    };
    return map[status];
  };

  /* ================= FILTER ================= */
  const filteredOrders = orders.filter((order) => {
    // Status filter
    let statusMatch = true;
    if (activeFilter === "Active") {
      statusMatch = ["Order Placed", "Preparing", "On the way"].includes(order.status);
    } else if (activeFilter !== "All") {
      statusMatch = order.status === activeFilter;
    }

    // Search filter
    let searchMatch = true;
    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase();
      searchMatch = 
        order.id.toLowerCase().includes(query) ||
        order.items.some(item => item.name.toLowerCase().includes(query)) ||
        order.status.toLowerCase().includes(query);
    }

    return statusMatch && searchMatch;
  });

  /* ================= HANDLERS ================= */
  const handleCancelOrder = (orderId: string) => {
    Alert.alert(
      "Cancel Order",
      "Are you sure you want to cancel this order?",
      [
        { text: "No", style: "cancel" },
        { 
          text: "Yes, Cancel", 
          style: "destructive",
          onPress: () => {
            setOrders(prev => prev.map(order => 
              order.id === orderId 
                ? { ...order, status: "Cancelled", reason: "Cancelled by customer" } 
                : order
            ));
            Alert.alert("Cancelled", "Your order has been cancelled.");
          }
        }
      ]
    );
  };

  const handleReorder = (orderId: string) => {
    Alert.alert(
      "Reorder",
      "Add all items to cart?",
      [
        { text: "Later", style: "cancel" },
        { 
          text: "Add to Cart", 
          onPress: () => {
            Alert.alert("Added", "Items added to cart!");
            router.push("/cart");
          }
        }
      ]
    );
  };

  /* ================= ORDER CARD ================= */
  const renderOrder = ({ item }: { item: Order }) => {
    const status = getStatus(item.status);
    const isCancelled = item.status === "Cancelled";

    return (
      <View style={[
        styles.orderCard,
        { backgroundColor: colors.card, borderColor: colors.border },
        isCancelled && {
          backgroundColor: mode === 'dark' ? '#2D1B2E' : '#FFEBEE',
          borderColor: mode === 'dark' ? '#4A235A' : '#FFCDD2',
        }
      ]}>
        <View style={styles.orderHeader}>
          <View style={styles.topRow}>
            <Text style={[
              styles.orderId,
              { color: colors.text },
              isCancelled && styles.cancelledText
            ]}>
              #{item.id}
            </Text>

            <View style={[styles.statusBadge, { backgroundColor: status.bg }]}>
              <Ionicons name={status.icon} size={12} color={status.text} />
              <Text style={[styles.statusText, { color: status.text }]}>
                {item.status}
              </Text>
            </View>
          </View>

          <View style={styles.dishRow}>
            <Ionicons
              name="fast-food-outline"
              size={18}
              color={isCancelled ? colors.subText : colors.primary}
            />
            <Text style={[
              styles.dishName, 
              { color: isCancelled ? colors.subText : colors.text },
            ]} numberOfLines={1}>
              {item.items[0].name}
            </Text>
          </View>

          {item.reason && (
            <View style={[
              styles.reasonContainer,
              { 
                backgroundColor: mode === 'dark' ? '#4A235A' : '#FFEBEE',
              }
            ]}>
              <Ionicons name="information-circle" size={14} color={colors.danger} />
              <Text style={[styles.reasonText, { color: colors.danger }]}>{item.reason}</Text>
            </View>
          )}

          <View style={styles.detailRow}>
            <Text style={[
              styles.detailText,
              { color: isCancelled ? colors.subText : colors.subText }
            ]}>
              {item.date} • {item.time}
            </Text>
            <Text style={[
              styles.detailText,
              { color: isCancelled ? colors.subText : colors.text }
            ]}>
              ₹{item.totalAmount}
            </Text>
          </View>
        </View>

        {/* ACTION BUTTONS */}
        <View style={[
          styles.actionButtons,
          { 
            borderColor: colors.border,
            backgroundColor: mode === 'dark' ? '#252525' : '#F8F8F8'
          }
        ]}>
          {item.canCancel && item.status !== "Cancelled" && (
            <TouchableOpacity
              style={[
                styles.actionButton, 
                styles.cancelButton,
                { 
                  backgroundColor: mode === 'dark' ? '#4A235A' : '#FFEBEE',
                  borderColor: mode === 'dark' ? '#6A3480' : '#FFCDD2'
                }
              ]}
              onPress={() => handleCancelOrder(item.id)}
            >
              <Ionicons name="close-circle" size={14} color={colors.danger} />
              <Text style={[styles.cancelButtonText, { color: colors.danger }]}>Cancel</Text>
            </TouchableOpacity>
          )}

          {item.canReorder && (
            <TouchableOpacity
              style={[
                styles.actionButton, 
                styles.reorderButton,
                { 
                  backgroundColor: mode === 'dark' ? '#1B5E20' : '#E8F5E9',
                  borderColor: mode === 'dark' ? '#2E7D32' : '#C8E6C9'
                }
              ]}
              onPress={() => handleReorder(item.id)}
            >
              <Ionicons name="refresh" size={14} color={colors.primary} />
              <Text style={[styles.reorderButtonText, { color: colors.primary }]}>Reorder</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            style={[
              styles.actionButton, 
              styles.detailsButton,
              { 
                backgroundColor: mode === 'dark' ? '#2D2D2D' : '#F5F5F5',
                borderColor: mode === 'dark' ? '#3D3D3D' : '#E0E0E0'
              }
            ]}
            onPress={() => router.push(`/order/${item.id}`)}
          >
            <Text style={[styles.detailsButtonText, { color: colors.primary }]}>View Details</Text>
            <Ionicons name="chevron-forward" size={16} color={colors.primary} />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  /* ================= UI ================= */
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* HEADER */}
      <View style={[
        styles.header,
        { borderColor: colors.border }
      ]}>
        <View>
          <Text style={[styles.title, { color: colors.text }]}>My Orders</Text>
          <Text style={[styles.subtitle, { color: colors.subText }]}>Track and manage your orders</Text>
        </View>

        <View style={styles.headerActions}>
          <TouchableOpacity 
            style={styles.iconButton}
            onPress={() => setShowSearch(!showSearch)}
          >
            <Ionicons name="search" size={22} color={colors.primary} />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.iconButton}
            onPress={() => router.push("/cart")}
          >
            <Ionicons name="cart-outline" size={24} color={colors.primary} />
            <View style={[styles.cartBadge, { backgroundColor: colors.danger }]}>
              <Text style={styles.cartBadgeText}>2</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      {/* SEARCH */}
      {showSearch && (
        <View style={[
          styles.searchBox,
          { borderColor: colors.border }
        ]}>
          <View style={[
            styles.searchInputContainer,
            { 
              backgroundColor: mode === 'dark' ? '#2D2D2D' : '#F5F5F5',
            }
          ]}>
            <Ionicons name="search" size={18} color={colors.subText} />
            <TextInput
              placeholder="Search orders..."
              placeholderTextColor={colors.subText}
              value={searchQuery}
              onChangeText={setSearchQuery}
              style={[styles.searchInput, { color: colors.text }]}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery("")}>
                <Ionicons name="close-circle" size={18} color={colors.subText} />
              </TouchableOpacity>
            )}
          </View>
        </View>
      )}

      {/* FILTER TABS */}
      <View style={[
        styles.filterContainer,
        { borderColor: colors.border }
      ]}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterScrollContent}
        >
          {(["All", "Active", "Delivered", "Cancelled"] as FilterType[]).map(
            (filter) => (
              <TouchableOpacity
                key={filter}
                style={[
                  styles.filterTab,
                  activeFilter === filter && [
                    styles.activeFilterTab,
                    { backgroundColor: mode === 'dark' ? '#1B5E20' : '#E8F5E9' }
                  ]
                ]}
                onPress={() => setActiveFilter(filter)}
              >
                <Text style={[
                  styles.filterText,
                  { color: colors.subText },
                  activeFilter === filter && [
                    styles.activeFilterText,
                    { color: colors.primary }
                  ]
                ]}>
                  {filter}
                </Text>
              </TouchableOpacity>
            )
          )}
        </ScrollView>
      </View>

      {/* ORDERS LIST */}
      <FlatList
        data={filteredOrders}
        keyExtractor={(item) => item.id}
        renderItem={renderOrder}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[colors.primary]}
            tintColor={colors.primary}
          />
        }
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={() => (
          <View style={styles.emptyState}>
            <Ionicons 
              name={searchQuery ? "search" : "receipt-outline"} 
              size={60} 
              color={colors.subText} 
            />
            <Text style={[styles.emptyStateTitle, { color: colors.text }]}>
              {searchQuery ? "No orders found" : "No orders yet"}
            </Text>
            <Text style={[styles.emptyStateText, { color: colors.subText }]}>
              {searchQuery 
                ? `Try a different search`
                : "Start ordering delicious food!"}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  header: {
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
  },

  title: { 
    fontSize: 22, 
    fontWeight: "700", 
  },
  subtitle: { 
    fontSize: 13, 
    marginTop: 2,
  },

  headerActions: { 
    flexDirection: "row", 
    gap: 12,
  },

  iconButton: {
    position: "relative",
    padding: 8,
  },

  cartBadge: {
    position: "absolute",
    top: 2,
    right: 2,
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },

  cartBadgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "700",
  },

  searchBox: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },

  searchInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },

  searchInput: {
    flex: 1,
    fontSize: 14,
    padding: 0,
  },

  filterContainer: {
    borderBottomWidth: 1,
  },

  filterScrollContent: {
    paddingHorizontal: 12,
    paddingVertical: 8,
  },

  filterTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    borderRadius: 20,
  },

  activeFilterTab: {
  },

  filterText: {
    fontSize: 14,
    fontWeight: "500",
  },

  activeFilterText: {
    fontWeight: "600",
  },

  listContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 16,
  },

  orderCard: {
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    overflow: "hidden",
  },

  cancelledText: {
    textDecorationLine: "line-through",
  },

  orderHeader: { 
    padding: 16 
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },

  orderId: { 
    fontSize: 15, 
    fontWeight: "600", 
  },

  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },

  statusText: { 
    fontSize: 12, 
    fontWeight: "500",
  },

  dishRow: { 
    flexDirection: "row", 
    alignItems: "center",
    gap: 8, 
    marginBottom: 8,
  },

  dishName: { 
    fontSize: 15, 
    flex: 1 
  },

  reasonContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 8,
    padding: 8,
    borderRadius: 6,
  },

  reasonText: {
    fontSize: 11,
    flex: 1,
    fontStyle: "italic",
  },

  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  detailText: { 
    fontSize: 12, 
  },

  actionButtons: {
    flexDirection: "row",
    padding: 12,
    gap: 8,
    borderTopWidth: 1,
  },

  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    gap: 4,
    flex: 1,
    borderWidth: 1,
  },

  cancelButton: {
  },

  cancelButtonText: {
    fontSize: 12,
    fontWeight: "600",
  },

  reorderButton: {
  },

  reorderButtonText: {
    fontSize: 12,
    fontWeight: "600",
  },

  detailsButton: {
  },

  detailsButtonText: {
    fontSize: 12,
    fontWeight: "600",
  },

  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
  },

  emptyStateTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 16,
    marginBottom: 8,
  },

  emptyStateText: {
    fontSize: 14,
    textAlign: "center",
  },
});