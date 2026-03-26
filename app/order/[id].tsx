import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import Colors from "../../constants/colors";
import { ORDERS, Order } from "../data/orders";

/* ================= COLOR ALIAS ================= */
const C = {
  bg: Colors.background.primary,
  card: Colors.card.primary,
  border: Colors.border.light,

  textPrimary: Colors.text.primary,
  textSecondary: Colors.text.secondary,
  textLight: Colors.text.light,
  textWhite: Colors.text.white,

  primary: Colors.orange.primary,
  success: Colors.status.success,
  warning: Colors.status.warning,
  error: Colors.status.error,
};

export default function OrderDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  /* ================= FIND ORDER ================= */
  const order: Order | undefined = ORDERS.find(
    (o) => o.id === id
  );

  if (!order) {
    return (
      <View style={styles.center}>
        <Text style={styles.notFound}>Order not found</Text>
      </View>
    );
  }

  /* ================= STATUS STYLE ================= */
  const statusColor =
    order.status === "Delivered"
      ? C.success
      : order.status === "Cancelled"
      ? C.error
      : C.primary;

  /* ================= CALCULATE BILL ================= */
  const subtotal = order.totalAmount;
  const tax = subtotal * 0.05; // 5% tax
  const deliveryFee = subtotal > 500 ? 0 : 40; // Free delivery above ₹500
  const total = subtotal + tax + deliveryFee;
  const savings = subtotal > 500 ? 40 : 0; // Show savings if free delivery

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity 
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color={C.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Order Details</Text>
      </View>

      {/* ORDER STATUS CARD */}
      <View style={styles.statusCard}>
        <View style={styles.statusHeader}>
          <Text style={styles.orderId}>Order #{order.id}</Text>
          <View style={[styles.statusBadge, { backgroundColor: statusColor + '15' }]}>
            <Text style={[styles.statusText, { color: statusColor }]}>
              {order.status}
            </Text>
          </View>
        </View>
        <Text style={styles.orderDateTime}>{order.date} • {order.time}</Text>
      </View>

      {/* ORDER ITEMS SECTION */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Order Items</Text>
        
        {order.items.map((item, index) => (
          <View key={index} style={styles.itemContainer}>
            <View style={styles.itemInfo}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemQuantity}>Quantity: {item.quantity}</Text>
            </View>
            <View style={styles.itemPriceContainer}>
              <Text style={styles.itemUnitPrice}>₹{item.price} × {item.quantity}</Text>
              <Text style={styles.itemTotalPrice}>₹{item.price * item.quantity}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* BILL SUMMARY SECTION */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Bill Summary</Text>
        
        {/* Subtotal */}
        <View style={styles.billRow}>
          <Text style={styles.billLabel}>Subtotal</Text>
          <Text style={styles.billValue}>₹{subtotal.toFixed(2)}</Text>
        </View>
        
        {/* Tax */}
        <View style={styles.billRow}>
          <View style={styles.billLabelContainer}>
            <Text style={styles.billLabel}>Tax & Charges</Text>
            <Text style={styles.billSubLabel}>GST @5%</Text>
          </View>
          <Text style={styles.billValue}>₹{tax.toFixed(2)}</Text>
        </View>
        
        {/* Delivery Fee */}
        <View style={styles.billRow}>
          <Text style={styles.billLabel}>Delivery Fee</Text>
          <View style={styles.deliveryFeeContainer}>
            {deliveryFee === 0 ? (
              <>
                <Text style={[styles.billValue, { color: C.success }]}>FREE</Text>
                <Text style={styles.originalPrice}>₹40</Text>
              </>
            ) : (
              <Text style={styles.billValue}>₹{deliveryFee.toFixed(2)}</Text>
            )}
          </View>
        </View>
        
        {/* Divider */}
        <View style={styles.divider} />
        
        {/* Total Amount */}
        <View style={[styles.billRow, styles.totalRow]}>
          <Text style={styles.totalLabel}>Total Amount</Text>
          <Text style={styles.totalValue}>₹{total.toFixed(2)}</Text>
        </View>
        
        {/* Savings Message */}
        {savings > 0 && (
          <View style={styles.savingsContainer}>
            <Ionicons name="wallet" size={14} color={C.success} />
            <Text style={styles.savingsText}>
              You saved ₹{savings} on delivery!
            </Text>
          </View>
        )}
        
        {/* Payment Method */}
        <View style={styles.paymentMethod}>
          <View style={styles.paymentMethodHeader}>
            <Ionicons name="card" size={16} color={C.textSecondary} />
            <Text style={styles.paymentMethodLabel}>Payment Method</Text>
          </View>
          <View style={styles.paymentMethodDetails}>
            <Ionicons name="checkmark-circle" size={16} color={C.success} />
            <Text style={styles.paymentMethodValue}>Paid Online</Text>
          </View>
        </View>
      </View>

      {/* ORDER INFO SECTION */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Order Information</Text>
        
        <View style={styles.infoRow}>
          <Ionicons name="receipt" size={16} color={C.textSecondary} />
          <View style={styles.infoContent}>
            <Text style={styles.infoLabel}>Order Type</Text>
            <Text style={styles.infoValue}>Home Delivery</Text>
          </View>
        </View>
        
        <View style={styles.infoRow}>
          <Ionicons name="location" size={16} color={C.textSecondary} />
          <View style={styles.infoContent}>
            <Text style={styles.infoLabel}>Delivery Address</Text>
            <Text style={styles.infoValue}>123, Satvik Colony, Delhi - 110001</Text>
          </View>
        </View>
        
        <View style={styles.infoRow}>
          <Ionicons name="time" size={16} color={C.textSecondary} />
          <View style={styles.infoContent}>
            <Text style={styles.infoLabel}>Estimated Delivery</Text>
            <Text style={styles.infoValue}>30-40 minutes</Text>
          </View>
        </View>
      </View>

      {/* CANCELLATION REASON */}
      {order.reason && (
        <View style={[styles.card, styles.cancelCard]}>
          <View style={styles.cancelHeader}>
            <Ionicons name="information-circle" size={20} color={C.error} />
            <Text style={styles.cancelTitle}>Cancellation Details</Text>
          </View>
          <Text style={styles.reasonText}>
            {order.reason}
          </Text>
          <Text style={styles.cancelTime}>Cancelled on {order.date} at {order.time}</Text>
        </View>
      )}

      {/* ACTIONS BUTTONS */}
      <View style={styles.actionsContainer}>
        {order.status !== "Cancelled" && order.status !== "Delivered" && (
          <TouchableOpacity style={[styles.actionButton, styles.cancelButton]}>
            <Ionicons name="close-circle" size={18} color={C.error} />
            <Text style={[styles.actionButtonText, { color: C.error }]}>
              Cancel Order
            </Text>
          </TouchableOpacity>
        )}
        
        <TouchableOpacity 
          style={[styles.actionButton, styles.reorderButton]}
          onPress={() => router.push("/")}
        >
          <Ionicons name="refresh" size={18} color={C.primary} />
          <Text style={[styles.actionButtonText, { color: C.primary }]}>
            Reorder Items
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: C.bg,
    padding: 16,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  notFound: {
    fontSize: 16,
    color: C.textSecondary,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
    paddingTop: 16,
  },

  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: C.primary + '15',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  headerTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: C.textPrimary,
    flex: 1,
  },

  statusCard: {
    backgroundColor: C.card,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: C.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },

  statusHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },

  orderId: {
    fontSize: 18,
    fontWeight: "700",
    color: C.textPrimary,
  },

  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  statusText: {
    fontSize: 12,
    fontWeight: "600",
    letterSpacing: 0.5,
  },

  orderDateTime: {
    fontSize: 14,
    color: C.textSecondary,
    fontWeight: "500",
  },

  card: {
    backgroundColor: C.card,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: C.border,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: C.textPrimary,
    marginBottom: 20,
  },

  itemContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: C.border + '50',
  },

  itemInfo: {
    flex: 1,
    marginRight: 12,
  },

  itemName: {
    fontSize: 15,
    fontWeight: "600",
    color: C.textPrimary,
    marginBottom: 4,
  },

  itemQuantity: {
    fontSize: 13,
    color: C.textSecondary,
  },

  itemPriceContainer: {
    alignItems: "flex-end",
  },

  itemUnitPrice: {
    fontSize: 13,
    color: C.textSecondary,
    marginBottom: 4,
  },

  itemTotalPrice: {
    fontSize: 15,
    fontWeight: "700",
    color: C.textPrimary,
  },

  billRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },

  billLabelContainer: {
    flexDirection: "column",
  },

  billLabel: {
    fontSize: 14,
    color: C.textPrimary,
    fontWeight: "500",
  },

  billSubLabel: {
    fontSize: 12,
    color: C.textSecondary,
    marginTop: 2,
  },

  billValue: {
    fontSize: 14,
    color: C.textPrimary,
    fontWeight: "500",
  },

  deliveryFeeContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  originalPrice: {
    fontSize: 12,
    color: C.textSecondary,
    textDecorationLine: "line-through",
  },

  divider: {
    height: 1,
    backgroundColor: C.border,
    marginVertical: 16,
  },

  totalRow: {
    marginTop: 8,
  },

  totalLabel: {
    fontSize: 16,
    fontWeight: "700",
    color: C.textPrimary,
  },

  totalValue: {
    fontSize: 20,
    fontWeight: "700",
    color: C.primary,
  },

  savingsContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: C.success + '15',
    padding: 12,
    borderRadius: 8,
    marginTop: 12,
  },

  savingsText: {
    fontSize: 13,
    fontWeight: "600",
    color: C.success,
  },

  paymentMethod: {
    marginTop: 20,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: C.border,
  },

  paymentMethodHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },

  paymentMethodLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: C.textPrimary,
  },

  paymentMethodDetails: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: C.success + '10',
    padding: 12,
    borderRadius: 8,
  },

  paymentMethodValue: {
    fontSize: 14,
    fontWeight: "600",
    color: C.success,
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    marginBottom: 16,
  },

  infoContent: {
    flex: 1,
  },

  infoLabel: {
    fontSize: 13,
    color: C.textSecondary,
    marginBottom: 4,
  },

  infoValue: {
    fontSize: 14,
    fontWeight: "600",
    color: C.textPrimary,
  },

  cancelCard: {
    backgroundColor: C.error + '05',
    borderColor: C.error + '20',
  },

  cancelHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },

  cancelTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: C.error,
  },

  reasonText: {
    fontSize: 14,
    color: C.error,
    lineHeight: 20,
    marginBottom: 8,
  },

  cancelTime: {
    fontSize: 12,
    color: C.textSecondary,
    fontStyle: "italic",
  },

  actionsContainer: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 32,
  },

  actionButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
  },

  cancelButton: {
    backgroundColor: C.error + '05',
    borderColor: C.error + '30',
  },

  reorderButton: {
    backgroundColor: C.primary + '05',
    borderColor: C.primary + '30',
  },

  actionButtonText: {
    fontSize: 14,
    fontWeight: "600",
  },
});