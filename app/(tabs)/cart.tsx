import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Alert,
  ScrollView,
} from "react-native";
import { Ionicons, MaterialCommunityIcons, Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useTheme } from "../data/ThemeContext"; // Import theme context

type CartItem = {
  id: string;
  name: string;
  price: number;
  qty: number;
  category: string;
  description?: string;
  specialInstructions?: string;
};

const CART_ITEMS: CartItem[] = [
  { 
    id: "1", 
    name: "Satvik Thali", 
    price: 420, 
    qty: 1,
    category: "Thali",
    description: "Complete meal with 6 dishes"
  },
  { 
    id: "2", 
    name: "Dal Fry", 
    price: 180, 
    qty: 2,
    category: "Main Course",
    description: "Yellow lentil curry"
  },
  { 
    id: "3", 
    name: "Chapati", 
    price: 20, 
    qty: 4,
    category: "Breads"
  },
  { 
    id: "4", 
    name: "Masala Chaas", 
    price: 60, 
    qty: 2,
    category: "Beverages",
    description: "Spiced buttermilk"
  },
  { 
    id: "5", 
    name: "Gulab Jamun", 
    price: 80, 
    qty: 1,
    category: "Dessert"
  },
];

export default function CartScreen() {
  const router = useRouter();
  const { colors, mode } = useTheme(); // Get theme colors
  const [cartItems, setCartItems] = useState<CartItem[]>(CART_ITEMS);
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponCode, setCouponCode] = useState("");

  // Calculate totals
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const deliveryFee = subtotal > 300 ? 0 : 40;
  const discount = appliedCoupon ? subtotal * 0.1 : 0; // 10% discount for coupon
  const tax = subtotal * 0.05; // 5% tax
  const totalAmount = subtotal + deliveryFee + tax - discount;

  const updateQuantity = (id: string, change: number) => {
    setCartItems(prevItems => 
      prevItems.map(item => {
        if (item.id === id) {
          const newQty = Math.max(1, item.qty + change);
          return { ...item, qty: newQty };
        }
        return item;
      }).filter(item => item.qty > 0)
    );
  };

  const removeItem = (id: string) => {
    Alert.alert(
      "Remove Item",
      "Are you sure you want to remove this item from cart?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Remove", 
          style: "destructive",
          onPress: () => {
            setCartItems(prev => prev.filter(item => item.id !== id));
            Alert.alert("Removed", "Item removed from cart");
          }
        }
      ]
    );
  };

  const applyCoupon = () => {
    if (couponCode.toUpperCase() === "SATTVIK10") {
      setAppliedCoupon("SATTVIK10");
      Alert.alert("Success!", "10% discount applied! 🎉");
      setCouponCode("");
    } else {
      Alert.alert("Invalid Coupon", "Please enter a valid coupon code");
    }
  };

  const proceedToCheckout = () => {
    if (cartItems.length === 0) {
      Alert.alert("Empty Cart", "Please add items to cart first");
      return;
    }
    
    Alert.alert(
      "Proceed to Checkout",
      `Total: ₹${totalAmount}\n\nContinue to payment?`,
      [
        { text: "Continue Shopping", style: "cancel" },
        { 
          text: "Checkout", 
          onPress: () => {
            Alert.alert("Success", "Redirecting to checkout...");
          }
        }
      ]
    );
  };

  const renderCartItem = ({ item }: { item: CartItem }) => (
    <View style={[
      styles.itemCard,
      { backgroundColor: colors.card, borderColor: colors.border }
    ]}>
      <View style={styles.itemLeft}>
        <View style={styles.itemInfo}>
          <Text style={[styles.itemName, { color: colors.text }]}>{item.name}</Text>
          {item.description && (
            <Text style={[styles.itemDescription, { color: colors.subText }]}>{item.description}</Text>
          )}
          <View style={styles.itemMeta}>
            <View style={[
              styles.itemCategoryContainer,
              { backgroundColor: mode === 'dark' ? '#2D1B2E' : '#FFE8E8' }
            ]}>
              <Text style={[
                styles.itemCategory,
                { color: colors.primary }
              ]}>
                {item.category}
              </Text>
            </View>
            <Text style={[styles.itemPrice, { color: colors.primary }]}>₹{item.price}</Text>
          </View>
        </View>
      </View>

      <View style={styles.itemRight}>
        <View style={[
          styles.quantityControl,
          { backgroundColor: mode === 'dark' ? '#2D2D2D' : '#FFF8F8' }
        ]}>
          <TouchableOpacity 
            style={[
              styles.qtyButton,
              { backgroundColor: colors.card }
            ]}
            onPress={() => updateQuantity(item.id, -1)}
          >
            <Ionicons name="remove" size={18} color={colors.text} />
          </TouchableOpacity>
          
          <View style={styles.qtyDisplay}>
            <Text style={[styles.qtyText, { color: colors.text }]}>{item.qty}</Text>
          </View>
          
          <TouchableOpacity 
            style={[
              styles.qtyButton,
              { backgroundColor: colors.card }
            ]}
            onPress={() => updateQuantity(item.id, 1)}
          >
            <Ionicons name="add" size={18} color={colors.text} />
          </TouchableOpacity>
        </View>

        <View style={styles.itemTotal}>
          <Text style={[styles.totalText, { color: colors.text }]}>₹{item.price * item.qty}</Text>
        </View>

        <TouchableOpacity 
          style={[
            styles.removeButton,
            { backgroundColor: mode === 'dark' ? '#4A235A' : '#FFEBEE' }
          ]}
          onPress={() => removeItem(item.id)}
        >
          <Ionicons name="trash-outline" size={18} color={colors.danger} />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[
        styles.header,
        { 
          backgroundColor: colors.card,
          borderBottomColor: colors.border 
        }
      ]}>
        <View style={styles.headerContent}>
          <TouchableOpacity 
            style={[
              styles.backButton,
              { backgroundColor: mode === 'dark' ? '#2D2D2D' : '#FFF8F8' }
            ]}
            onPress={() => router.replace("/order")}

          >
            <Ionicons name="arrow-back" size={24} color={colors.text} />
          </TouchableOpacity>
          
          <View style={styles.headerTitleContainer}>
            <Text style={[styles.headerTitle, { color: colors.text }]}>My Cart</Text>
            <Text style={[styles.headerSubtitle, { color: colors.subText }]}>
              {cartItems.length} item{cartItems.length !== 1 ? 's' : ''}
            </Text>
          </View>

          <TouchableOpacity 
            style={[
              styles.favoriteButton,
              { backgroundColor: mode === 'dark' ? '#2D2D2D' : '#FFF8F8' }
            ]}
            onPress={() => Alert.alert("Favorites", "View your favorite items")}
          >
            <Ionicons name="heart-outline" size={24} color={colors.primary} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Empty State */}
      {cartItems.length === 0 ? (
        <View style={styles.emptyState}>
          <MaterialCommunityIcons 
            name="cart-off" 
            size={100} 
            color={colors.subText} 
          />
          <Text style={[styles.emptyStateTitle, { color: colors.text }]}>Your cart is empty</Text>
          <Text style={[styles.emptyStateText, { color: colors.subText }]}>
            Add delicious items to get started!
          </Text>
          <TouchableOpacity 
            style={[styles.browseButton, { backgroundColor: colors.primary }]}
            onPress={() => router.push('/')}
          >
            <Text style={styles.browseButtonText}>Browse Menu</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <ScrollView 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Cart Items */}
          <View style={styles.itemsSection}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Order Items</Text>
            {cartItems.map((item) => (
             <View key={item.id}>
             {renderCartItem({ item })}
          </View>
           ))}

          </View>

          {/* Special Instructions */}
          <View style={styles.instructionsSection}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Special Instructions</Text>
            <View style={[
              styles.instructionsInputContainer,
              { 
                backgroundColor: colors.inputBackground,
                borderColor: colors.border
              }
            ]}>
              <Ionicons 
                name="document-text-outline" 
                size={20} 
                color={colors.subText} 
                style={styles.inputIcon}
              />
              <TextInput
                style={[styles.instructionsInput, { color: colors.text }]}
                placeholder="Any special requests or dietary restrictions..."
                placeholderTextColor={colors.subText}
                value={specialInstructions}
                onChangeText={setSpecialInstructions}
                multiline
                numberOfLines={3}
              />
            </View>
          </View>

          {/* Coupon Section */}
          <View style={styles.couponSection}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Apply Coupon</Text>
            <View style={styles.couponContainer}>
              <View style={[
                styles.couponInputContainer,
                { 
                  backgroundColor: colors.inputBackground,
                  borderColor: colors.border
                }
              ]}>
                <Ionicons 
                  name="ticket-outline" 
                  size={20} 
                  color={colors.subText} 
                  style={styles.inputIcon}
                />
                <TextInput
                  style={[styles.couponInput, { color: colors.text }]}
                  placeholder="Enter coupon code"
                  placeholderTextColor={colors.subText}
                  value={couponCode}
                  onChangeText={setCouponCode}
                />
              </View>
              <TouchableOpacity 
                style={[
                  styles.applyButton,
                  { backgroundColor: colors.primary },
                  appliedCoupon && [
                    styles.appliedButton,
                    { backgroundColor: colors.success }
                  ]
                ]}
                onPress={applyCoupon}
                disabled={appliedCoupon !== null}
              >
                <Text style={[
                  styles.applyButtonText,
                  appliedCoupon && styles.appliedButtonText
                ]}>
                  {appliedCoupon ? "Applied" : "Apply"}
                </Text>
              </TouchableOpacity>
            </View>
            
            {appliedCoupon && (
              <View style={[
                styles.couponApplied,
                { backgroundColor: mode === 'dark' ? '#1B5E20' : '#E8F5E9' }
              ]}>
                <Ionicons name="checkmark-circle" size={16} color={colors.success} />
                <Text style={[
                  styles.couponAppliedText,
                  { color: colors.success }
                ]}>
                  Coupon "{appliedCoupon}" applied! 10% discount
                </Text>
              </View>
            )}
          </View>

          {/* Bill Summary */}
          <View style={styles.billSection}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Bill Summary</Text>
            <View style={styles.billRow}>
              <Text style={[styles.billLabel, { color: colors.subText }]}>Subtotal</Text>
              <Text style={[styles.billValue, { color: colors.text }]}>₹{subtotal}</Text>
            </View>
            
            <View style={styles.billRow}>
              <Text style={[styles.billLabel, { color: colors.subText }]}>Delivery Fee</Text>
              <Text style={[styles.billValue, { color: colors.text }]}>
                {deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}
              </Text>
            </View>
            
            <View style={styles.billRow}>
              <Text style={[styles.billLabel, { color: colors.subText }]}>Tax (5%)</Text>
              <Text style={[styles.billValue, { color: colors.text }]}>₹{tax.toFixed(2)}</Text>
            </View>
            
            {appliedCoupon && (
              <View style={styles.billRow}>
                <Text style={[styles.billLabel, styles.discountLabel, { color: colors.success }]}>
                  Discount (10%)
                </Text>
                <Text style={[styles.billValue, styles.discountValue, { color: colors.success }]}>
                  -₹{discount.toFixed(2)}
                </Text>
              </View>
            )}
            
            <View style={[styles.divider, { backgroundColor: colors.border }]} />
            
            <View style={[styles.billRow, styles.totalRow]}>
              <Text style={[styles.totalLabel, { color: colors.text }]}>Total Amount</Text>
              <Text style={[styles.totalAmount, { color: colors.primary }]}>₹{totalAmount.toFixed(2)}</Text>
            </View>
            
            {subtotal < 300 && (
              <View style={[
                styles.freeDeliveryNote,
                { backgroundColor: mode === 'dark' ? '#5D4037' : '#FFF3E0' }
              ]}>
                <Ionicons name="information-circle" size={16} color={colors.warning} />
                <Text style={[
                  styles.freeDeliveryText,
                  { color: colors.warning }
                ]}>
                  Add ₹{300 - subtotal} more for FREE delivery!
                </Text>
              </View>
            )}
          </View>
        </ScrollView>
      )}

      {/* Checkout Button (Only when cart has items) */}
      {cartItems.length > 0 && (
        <View style={[
          styles.footer,
          { 
            backgroundColor: colors.card,
            borderTopColor: colors.border 
          }
        ]}>
          <TouchableOpacity 
            style={[styles.checkoutButton, { backgroundColor: colors.primary }]}
            onPress={proceedToCheckout}
            activeOpacity={0.9}
          >
            <Text style={styles.checkoutText}>
              Proceed to Checkout • ₹{totalAmount.toFixed(2)}
            </Text>
            <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.continueButton}
            onPress={() => router.push('/')}
          >
            <Text style={[styles.continueText, { color: colors.primary }]}>Continue Shopping</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  
  // HEADER
  header: {
    paddingTop: 60,
    paddingBottom: 20,
    borderBottomWidth: 1,
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
  },
  backButton: {
    padding: 8,
    borderRadius: 12,
  },
  headerTitleContainer: {
    flex: 1,
    alignItems: "center",
    marginHorizontal: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "700",
  },
  headerSubtitle: {
    fontSize: 14,
    marginTop: 4,
  },
  favoriteButton: {
    padding: 8,
    borderRadius: 12,
  },
  
  // SCROLL CONTENT
  scrollContent: {
    paddingBottom: 120,
  },
  
  // EMPTY STATE
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
  },
  emptyStateTitle: {
    fontSize: 22,
    fontWeight: "700",
    marginTop: 20,
    marginBottom: 8,
  },
  emptyStateText: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 30,
  },
  browseButton: {
    paddingHorizontal: 30,
    paddingVertical: 14,
    borderRadius: 12,
  },
  browseButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  
  // SECTIONS
  itemsSection: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  instructionsSection: {
    paddingHorizontal: 20,
    paddingTop: 25,
  },
  couponSection: {
    paddingHorizontal: 20,
    paddingTop: 25,
  },
  billSection: {
    paddingHorizontal: 20,
    paddingTop: 25,
    paddingBottom: 40,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 15,
  },
  
  // CART ITEM CARD
  itemCard: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  itemLeft: {
    flex: 1,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  itemDescription: {
    fontSize: 13,
    marginBottom: 8,
  },
  itemMeta: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  itemCategoryContainer: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
  },
  itemCategory: {
    fontSize: 12,
    fontWeight: "600",
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: "600",
  },
  itemRight: {
    alignItems: "center",
    marginLeft: 15,
  },
  quantityControl: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 20,
    padding: 4,
    marginBottom: 10,
  },
  qtyButton: {
    width: 30,
    height: 30,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  qtyDisplay: {
    width: 30,
    alignItems: "center",
  },
  qtyText: {
    fontSize: 14,
    fontWeight: "600",
  },
  itemTotal: {
    marginBottom: 10,
  },
  totalText: {
    fontSize: 16,
    fontWeight: "700",
  },
  removeButton: {
    padding: 8,
    borderRadius: 8,
  },
  
  // INSTRUCTIONS
  instructionsInputContainer: {
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "flex-start",
    borderWidth: 1,
  },
  inputIcon: {
    marginTop: 2,
    marginRight: 12,
  },
  instructionsInput: {
    flex: 1,
    fontSize: 14,
    padding: 0,
    minHeight: 60,
  },
  
  // COUPON
  couponContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  couponInputContainer: {
    flex: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
  },
  couponInput: {
    flex: 1,
    fontSize: 14,
    padding: 0,
    marginLeft: 8,
  },
  applyButton: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 12,
  },
  appliedButton: {},
  applyButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },
  appliedButtonText: {
    color: "#FFFFFF",
  },
  couponApplied: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 8,
    marginTop: 12,
  },
  couponAppliedText: {
    fontSize: 13,
    fontWeight: "500",
    marginLeft: 8,
  },
  
  // BILL SUMMARY
  billRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  billLabel: {
    fontSize: 14,
  },
  billValue: {
    fontSize: 14,
    fontWeight: "500",
  },
  discountLabel: {},
  discountValue: {
    fontWeight: "600",
  },
  divider: {
    height: 1,
    marginVertical: 15,
  },
  totalRow: {
    marginTop: 5,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: "600",
  },
  totalAmount: {
    fontSize: 24,
    fontWeight: "700",
  },
  freeDeliveryNote: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 8,
    marginTop: 15,
  },
  freeDeliveryText: {
    fontSize: 13,
    fontWeight: "500",
    marginLeft: 8,
  },
  
  // FOOTER
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 30,
    borderTopWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  checkoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  checkoutText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
    marginRight: 8,
  },
  continueButton: {
    paddingVertical: 14,
    alignItems: "center",
  },
  continueText: {
    fontSize: 14,
    fontWeight: "600",
  },
});