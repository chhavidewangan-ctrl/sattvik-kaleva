// app/(tabs)/menu.tsx
import React, { useMemo, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Image,
  TouchableOpacity,
  FlatList,
  TextInput,
  Animated,
  ListRenderItem,
} from "react-native";
import { Ionicons, MaterialIcons, FontAwesome5 } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import Colors from "../../constants/colors";

type Category = {
  id: string;
  name: string;
  icon: string;
  count: number;
};

type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  rating: number;
  prepTime: string;
  isVegetarian: true; // ✅ veg-only restaurant
  isSpicy: boolean;
  isChefsChoice?: boolean;
  isBestseller?: boolean;
  image: string;
  addOns: string[];
  calories: string;
};

type QuantityMap = Record<string, number>;

export default function MenuScreen() {
  const router = useRouter();

  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [quantity, setQuantity] = useState<QuantityMap>({});

  // ✅ Animated.Value should not recreate on every render
  const scrollY = useRef(new Animated.Value(0)).current;

  // ✅ Veg restaurant categories (no non-veg)
  const categories: Category[] = [
    { id: "1", name: "All", icon: "🥗", count: 45 },
    { id: "2", name: "Starters", icon: "🥘", count: 12 },
    { id: "3", name: "Main Course", icon: "🍛", count: 20 },
    { id: "4", name: "Breads", icon: "🍞", count: 8 },
    { id: "5", name: "Rice", icon: "🍚", count: 6 },
    { id: "6", name: "South Indian", icon: "🥞", count: 9 },
    { id: "7", name: "Desserts", icon: "🍨", count: 10 },
    { id: "8", name: "Drinks", icon: "🥤", count: 15 },
    { id: "9", name: "Salads", icon: "🥗", count: 7 },
  ];

  // ✅ Veg-only menu items (removed non-veg + added more veg)
  const menuItems: MenuItem[] = [
    {
      id: "1",
      name: "Paneer Tikka",
      description: "Grilled cottage cheese cubes marinated in spices",
      price: 280,
      category: "Starters",
      rating: 4.6,
      prepTime: "15 mins",
      isVegetarian: true,
      isSpicy: true,
      isBestseller: true,
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400",
      addOns: ["Green Chutney ₹20", "Salad ₹40"],
      calories: "320 kcal",
    },
    {
      id: "2",
      name: "Hara Bhara Kebab",
      description: "Spinach and green peas kebabs shallow fried to perfection",
      price: 220,
      category: "Starters",
      rating: 4.5,
      prepTime: "15 mins",
      isVegetarian: true,
      isSpicy: false,
      image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400",
      addOns: ["Mint Chutney ₹20", "Onion Salad ₹20"],
      calories: "260 kcal",
    },
    {
      id: "3",
      name: "Dal Makhani",
      description: "Slow-cooked black lentils in buttery tomato gravy",
      price: 240,
      category: "Main Course",
      rating: 4.8,
      prepTime: "25 mins",
      isVegetarian: true,
      isSpicy: false,
      isChefsChoice: true,
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400",
      addOns: ["Extra Butter ₹20", "Jeera Rice ₹80"],
      calories: "410 kcal",
    },
    {
      id: "4",
      name: "Palak Paneer",
      description: "Cottage cheese cooked in creamy spinach gravy",
      price: 260,
      category: "Main Course",
      rating: 4.7,
      prepTime: "20 mins",
      isVegetarian: true,
      isSpicy: false,
      image: "https://images.unsplash.com/photo-1604908176997-125f25cc500f?w=400",
      addOns: ["Extra Paneer ₹60", "Butter Naan ₹60"],
      calories: "390 kcal",
    },
    {
      id: "5",
      name: "Chole Masala",
      description: "Punjabi-style chickpeas curry with aromatic spices",
      price: 220,
      category: "Main Course",
      rating: 4.7,
      prepTime: "20 mins",
      isVegetarian: true,
      isSpicy: true,
      isBestseller: true,
      image: "https://images.unsplash.com/photo-1540914124281-342587941389?w=400",
      addOns: ["Bhature ₹60", "Jeera Rice ₹80"],
      calories: "360 kcal",
    },
    {
      id: "6",
      name: "Garlic Naan",
      description: "Soft leavened bread topped with garlic and butter",
      price: 60,
      category: "Breads",
      rating: 4.5,
      prepTime: "10 mins",
      isVegetarian: true,
      isSpicy: false,
      image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=400",
      addOns: ["Extra Butter ₹20"],
      calories: "280 kcal",
    },
    {
      id: "7",
      name: "Butter Naan",
      description: "Classic naan brushed with butter",
      price: 55,
      category: "Breads",
      rating: 4.6,
      prepTime: "10 mins",
      isVegetarian: true,
      isSpicy: false,
      image: "https://images.unsplash.com/photo-1628294896516-344152f04b12?w=400",
      addOns: ["Extra Butter ₹20"],
      calories: "260 kcal",
    },
    {
      id: "8",
      name: "Veg Biryani",
      description: "Fragrant rice cooked with mixed vegetables and spices",
      price: 240,
      category: "Rice",
      rating: 4.7,
      prepTime: "25 mins",
      isVegetarian: true,
      isSpicy: true,
      image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400",
      addOns: ["Raita ₹40", "Salad ₹40"],
      calories: "380 kcal",
    },
    {
      id: "9",
      name: "Rajma Chawal",
      description: "Kidney beans curry served with steamed rice",
      price: 210,
      category: "Rice",
      rating: 4.6,
      prepTime: "20 mins",
      isVegetarian: true,
      isSpicy: false,
      image: "https://images.unsplash.com/photo-1604908176997-125f25cc500f?w=400",
      addOns: ["Papad ₹20", "Salad ₹40"],
      calories: "420 kcal",
    },
    {
      id: "10",
      name: "Masala Dosa",
      description: "Crispy dosa filled with spiced potato masala",
      price: 180,
      category: "South Indian",
      rating: 4.8,
      prepTime: "15 mins",
      isVegetarian: true,
      isSpicy: true,
      isBestseller: true,
      image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=400",
      addOns: ["Extra Sambar ₹20", "Extra Chutney ₹20"],
      calories: "340 kcal",
    },
    {
      id: "11",
      name: "Idli Sambar",
      description: "Steamed rice cakes served with sambar and chutney",
      price: 120,
      category: "South Indian",
      rating: 4.6,
      prepTime: "10 mins",
      isVegetarian: true,
      isSpicy: false,
      image: "https://images.unsplash.com/photo-1622621746668-59fb299bc4d7?w=400",
      addOns: ["Extra Sambar ₹20"],
      calories: "220 kcal",
    },
    {
      id: "12",
      name: "Gulab Jamun",
      description: "Soft milk balls soaked in sugar syrup",
      price: 120,
      category: "Desserts",
      rating: 4.9,
      prepTime: "5 mins",
      isVegetarian: true,
      isSpicy: false,
      isChefsChoice: true,
      image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400",
      addOns: ["Ice Cream ₹60"],
      calories: "280 kcal",
    },
    {
      id: "13",
      name: "Mango Lassi",
      description: "Refreshing yogurt drink with mango pulp",
      price: 90,
      category: "Drinks",
      rating: 4.7,
      prepTime: "5 mins",
      isVegetarian: true,
      isSpicy: false,
      isBestseller: true,
      image: "https://images.unsplash.com/photo-1628992682633-bf2d40cb595f?w=400",
      addOns: ["Extra Thick ₹20"],
      calories: "220 kcal",
    },
    {
      id: "14",
      name: "Greek Salad",
      description: "Fresh vegetables with feta cheese and olives",
      price: 180,
      category: "Salads",
      rating: 4.4,
      prepTime: "10 mins",
      isVegetarian: true,
      isSpicy: false,
      image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400",
      addOns: ["Extra Dressing ₹30"],
      calories: "180 kcal",
    },
  ];

  // ✅ Filter items based on selected category
  const filteredItems = useMemo(() => {
    return selectedCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  // ✅ Search filter
  const searchedItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return filteredItems;
    return filteredItems.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
    );
  }, [searchQuery, filteredItems]);

  const cartCount = useMemo(
    () => Object.values(quantity).reduce((sum, qty) => sum + qty, 0),
    [quantity]
  );

  const cartTotal = useMemo(() => {
    return Object.entries(quantity).reduce((sum, [id, qty]) => {
      const item = menuItems.find((i) => i.id === id);
      return sum + (item?.price ?? 0) * qty;
    }, 0);
  }, [quantity]);

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [1, 0],
    extrapolate: "clamp",
  });

  const renderCategoryItem: ListRenderItem<Category> = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.categoryItem,
        selectedCategory === item.name && styles.selectedCategoryItem,
      ]}
      onPress={() => setSelectedCategory(item.name)}
    >
      <Text style={styles.categoryIcon}>{item.icon}</Text>
      <Text
        style={[
          styles.categoryName,
          selectedCategory === item.name && styles.selectedCategoryName,
        ]}
      >
        {item.name}
      </Text>
      <View
        style={[
          styles.categoryCount,
          selectedCategory === item.name && styles.selectedCategoryCount,
        ]}
      >
        <Text style={styles.categoryCountText}>{item.count}</Text>
      </View>
    </TouchableOpacity>
  );

  const renderMenuItem: ListRenderItem<MenuItem> = ({ item }) => (
    <View style={styles.menuItemCard}>
      {/* Badges */}
      <View style={styles.badgeContainer}>
        {item.isBestseller && (
          <View style={[styles.badge, styles.bestsellerBadge]}>
            <Ionicons name="flame" size={12} color="#FFFFFF" />
            <Text style={styles.badgeText}>Bestseller</Text>
          </View>
        )}
        {item.isChefsChoice && (
          <View style={[styles.badge, styles.chefBadge]}>
            <MaterialIcons name="restaurant-menu" size={12} color="#FFFFFF" />
            <Text style={styles.badgeText}>Chef's Choice</Text>
          </View>
        )}
      </View>

      <View style={styles.menuItemContent}>
        <Image source={{ uri: item.image }} style={styles.menuItemImage} />

        <View style={styles.menuItemInfo}>
          <View style={styles.menuItemHeader}>
            <View style={{ flex: 1 }}>
              <Text style={styles.menuItemName}>{item.name}</Text>
              <Text style={styles.menuItemCategory}>{item.category}</Text>
            </View>
            <View style={styles.ratingContainer}>
              <Ionicons name="star" size={14} color="#FFD700" />
              <Text style={styles.ratingText}>{item.rating}</Text>
            </View>
          </View>

          <Text style={styles.menuItemDescription} numberOfLines={2}>
            {item.description}
          </Text>

          {/* Tags */}
          <View style={styles.tagsContainer}>
            <View style={[styles.tag, styles.vegTag]}>
              <View style={styles.vegDot} />
              <Text style={styles.tagText}>Veg</Text>
            </View>

            {item.isSpicy && (
              <View style={[styles.tag, styles.spicyTag]}>
                <Ionicons name="flame" size={12} color="#DC2626" />
                <Text style={styles.tagText}>Spicy</Text>
              </View>
            )}

            <View style={[styles.tag, styles.timeTag]}>
              <Ionicons name="time-outline" size={12} color={Colors.text.secondary} />
              <Text style={styles.tagText}>{item.prepTime}</Text>
            </View>

            <View style={[styles.tag, styles.calorieTag]}>
              <FontAwesome5 name="fire" size={10} color={Colors.orange.primary} />
              <Text style={styles.tagText}>{item.calories}</Text>
            </View>
          </View>

          {/* Add-ons */}
          {item.addOns.length > 0 && (
            <View style={styles.addOnsContainer}>
              <Text style={styles.addOnsTitle}>Add-ons:</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {item.addOns.map((addOn: string, index: number) => (
                  <View key={`${item.id}-addon-${index}`} style={styles.addOnTag}>
                    <Text style={styles.addOnText}>{addOn}</Text>
                  </View>
                ))}
              </ScrollView>
            </View>
          )}

          {/* Price and Add Button */}
          <View style={styles.menuItemFooter}>
            <View>
              <Text style={styles.menuItemPrice}>₹{item.price}</Text>
              <Text style={styles.priceNote}>per serving</Text>
            </View>

            <View style={styles.quantityContainer}>
              {quantity[item.id] > 0 ? (
                <View style={styles.quantityControls}>
                  <TouchableOpacity
                    style={styles.quantityButton}
                    onPress={() =>
                      setQuantity((prev) => ({
                        ...prev,
                        [item.id]: Math.max(0, (prev[item.id] ?? 1) - 1),
                      }))
                    }
                  >
                    <Text style={styles.quantityButtonText}>-</Text>
                  </TouchableOpacity>

                  <Text style={styles.quantityText}>{quantity[item.id] ?? 0}</Text>

                  <TouchableOpacity
                    style={styles.quantityButton}
                    onPress={() =>
                      setQuantity((prev) => ({
                        ...prev,
                        [item.id]: (prev[item.id] ?? 0) + 1,
                      }))
                    }
                  >
                    <Text style={styles.quantityButtonText}>+</Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <TouchableOpacity
                  style={styles.addButton}
                  onPress={() => setQuantity((prev) => ({ ...prev, [item.id]: 1 }))}
                >
                  <Ionicons name="add" size={20} color="#FFFFFF" />
                  <Text style={styles.addButtonText}>ADD</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background.primary} />

      {/* Fixed Header */}
      <Animated.View style={[styles.header, { opacity: headerOpacity }]}>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Our Menu</Text>
          <Text style={styles.headerSubtitle}>Delicious veg dishes made with love</Text>
        </View>
      </Animated.View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], {
          useNativeDriver: true,
        })}
        scrollEventThrottle={16}
      >
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <View style={styles.heroContent}>
            <Text style={styles.heroTitle}>Taste the Tradition</Text>
            <Text style={styles.heroSubtitle}>
              Pure vegetarian flavors crafted by master chefs
            </Text>
            <View style={styles.heroStats}>
              <View style={styles.statItem}>
                <Ionicons name="star" size={20} color="#FFD700" />
                <Text style={styles.statText}>4.7 ★ (2.5k+ reviews)</Text>
              </View>
              <View style={styles.statItem}>
                <Ionicons name="time" size={20} color={Colors.orange.primary} />
                <Text style={styles.statText}>25-30 mins delivery</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color={Colors.text.light} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search dishes, ingredients..."
            placeholderTextColor={Colors.text.light}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery("")}>
              <Ionicons name="close-circle" size={20} color={Colors.text.light} />
            </TouchableOpacity>
          )}
          <TouchableOpacity style={styles.filterButton}>
            <Ionicons name="filter" size={20} color={Colors.orange.primary} />
          </TouchableOpacity>
        </View>

        {/* Categories Section */}
        <View style={styles.categoriesSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Categories</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>View All</Text>
            </TouchableOpacity>
          </View>

          <FlatList
            data={categories}
            renderItem={renderCategoryItem}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesList}
          />
        </View>

        {/* Menu Items */}
        <View style={styles.menuSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              {selectedCategory === "All" ? "All Items" : selectedCategory}
            </Text>
            <Text style={styles.itemCount}>{searchedItems.length} items</Text>
          </View>

          {searchedItems.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="search-outline" size={60} color={Colors.text.light} />
              <Text style={styles.emptyStateTitle}>No items found</Text>
              <Text style={styles.emptyStateText}>
                Try searching for something else or browse categories
              </Text>
            </View>
          ) : (
            <FlatList
              data={searchedItems}
              renderItem={renderMenuItem}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
              contentContainerStyle={styles.menuList}
            />
          )}
        </View>
      </ScrollView>

      {/* Floating Cart Button */}
      {cartCount > 0 && (
        <TouchableOpacity
          style={styles.floatingCartButton}
          onPress={() => router.push("/cart")}
        >
          <View style={styles.cartBadge}>
            <Text style={styles.cartBadgeText}>{cartCount}</Text>
          </View>
          <Ionicons name="cart" size={24} color="#FFFFFF" />
          <View style={styles.cartButtonContent}>
            <Text style={styles.cartButtonText}>View Cart</Text>
            <Text style={styles.cartButtonPrice}>₹{cartTotal}</Text>
          </View>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background.primary },

  header: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    backgroundColor: Colors.background.primary,
    paddingTop: StatusBar.currentHeight,
    paddingHorizontal: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border.light,
  },
  headerContent: { alignItems: "center" },
  headerTitle: { fontSize: 24, fontWeight: "700", color: Colors.text.primary },
  headerSubtitle: { fontSize: 14, color: Colors.text.secondary, marginTop: 2 },

  heroSection: {
    backgroundColor: Colors.card.primary,
    padding: 25,
    marginBottom: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  heroContent: { alignItems: "center" },
  heroTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: Colors.orange.dark,
    textAlign: "center",
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 16,
    color: Colors.text.secondary,
    textAlign: "center",
    marginBottom: 20,
    lineHeight: 22,
  },
  heroStats: { flexDirection: "row", justifyContent: "center", gap: 20 },
  statItem: { flexDirection: "row", alignItems: "center", gap: 8 },
  statText: { fontSize: 14, fontWeight: "600", color: Colors.text.primary },

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.input.background,
    marginHorizontal: 20,
    marginBottom: 20,
    paddingHorizontal: 15,
    borderRadius: 15,
    height: 52,
    ...Colors.shadow.light,
  },
  searchIcon: { marginRight: 10 },
  searchInput: { flex: 1, fontSize: 16, color: Colors.text.primary, paddingVertical: 12 },
  filterButton: { padding: 8, marginLeft: 10 },

  categoriesSection: { marginBottom: 25 },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  sectionTitle: { fontSize: 20, fontWeight: "700", color: Colors.text.primary },
  seeAllText: { fontSize: 14, color: Colors.orange.primary, fontWeight: "600" },

  categoriesList: { paddingHorizontal: 20 },
  categoryItem: {
    alignItems: "center",
    paddingHorizontal: 18,
    paddingVertical: 12,
    marginRight: 12,
    borderRadius: 15,
    backgroundColor: Colors.background.secondary,
    minWidth: 90,
  },
  selectedCategoryItem: {
    backgroundColor: Colors.peach.light,
    borderWidth: 2,
    borderColor: Colors.orange.primary,
  },
  categoryIcon: { fontSize: 24, marginBottom: 6 },
  categoryName: { fontSize: 13, fontWeight: "600", color: Colors.text.secondary, marginBottom: 4 },
  selectedCategoryName: { color: Colors.orange.dark, fontWeight: "700" },
  categoryCount: { backgroundColor: Colors.background.primary, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10 },
  selectedCategoryCount: { backgroundColor: Colors.orange.primary },
  categoryCountText: { fontSize: 10, fontWeight: "600", color: Colors.text.secondary },

  menuSection: { marginBottom: 100 },
  itemCount: { fontSize: 14, color: Colors.text.secondary, fontWeight: "500" },
  menuList: { paddingHorizontal: 20 },

  menuItemCard: {
    backgroundColor: Colors.background.primary,
    borderRadius: 20,
    marginBottom: 20,
    ...Colors.shadow.light,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: Colors.border.light,
  },
  badgeContainer: { position: "absolute", top: 12, left: 12, zIndex: 2, flexDirection: "row", gap: 8 },
  badge: { flexDirection: "row", alignItems: "center", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, gap: 4 },
  bestsellerBadge: { backgroundColor: Colors.orange.dark },
  chefBadge: { backgroundColor: Colors.status.success },
  badgeText: { fontSize: 11, fontWeight: "600", color: "#FFFFFF" },

  menuItemContent: { flexDirection: "row", padding: 15 },
  menuItemImage: { width: 100, height: 100, borderRadius: 15, marginRight: 15 },
  menuItemInfo: { flex: 1 },

  menuItemHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 },
  menuItemName: { fontSize: 18, fontWeight: "700", color: Colors.text.primary, marginBottom: 2 },
  menuItemCategory: { fontSize: 12, color: Colors.text.light, textTransform: "uppercase", letterSpacing: 0.5 },

  ratingContainer: { flexDirection: "row", alignItems: "center", backgroundColor: Colors.peach.light, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 10, gap: 4 },
  ratingText: { fontSize: 12, fontWeight: "600", color: Colors.orange.dark },

  menuItemDescription: { fontSize: 13, color: Colors.text.secondary, lineHeight: 18, marginBottom: 12 },

  tagsContainer: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 12 },
  tag: { flexDirection: "row", alignItems: "center", paddingHorizontal: 10, paddingVertical: 5, borderRadius: 12, gap: 5 },
  vegTag: { backgroundColor: "#E8F5E9" },
  vegDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.status.success },
  spicyTag: { backgroundColor: "#FFEBEE" },
  timeTag: { backgroundColor: Colors.background.secondary },
  calorieTag: { backgroundColor: "#FFF7ED" },
  tagText: { fontSize: 11, fontWeight: "600", color: Colors.text.secondary },

  addOnsContainer: { marginBottom: 15 },
  addOnsTitle: { fontSize: 12, fontWeight: "600", color: Colors.text.light, marginBottom: 6 },
  addOnTag: { backgroundColor: Colors.background.secondary, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10, marginRight: 8 },
  addOnText: { fontSize: 11, fontWeight: "500", color: Colors.text.primary },

  menuItemFooter: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  menuItemPrice: { fontSize: 22, fontWeight: "800", color: Colors.orange.dark },
  priceNote: { fontSize: 11, color: Colors.text.light, marginTop: 2 },

  quantityContainer: { alignItems: "center" },
  addButton: { flexDirection: "row", alignItems: "center", backgroundColor: Colors.orange.primary, paddingHorizontal: 20, paddingVertical: 10, borderRadius: 12, gap: 6 },
  addButtonText: { color: "#FFFFFF", fontSize: 14, fontWeight: "600" },

  quantityControls: { flexDirection: "row", alignItems: "center", backgroundColor: Colors.peach.light, borderRadius: 12, padding: 4, gap: 15 },
  quantityButton: { width: 30, height: 30, borderRadius: 8, backgroundColor: Colors.orange.primary, justifyContent: "center", alignItems: "center" },
  quantityButtonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "600" },
  quantityText: { fontSize: 16, fontWeight: "700", color: Colors.orange.dark, minWidth: 20, textAlign: "center" },

  emptyState: { alignItems: "center", paddingVertical: 60, paddingHorizontal: 40 },
  emptyStateTitle: { fontSize: 20, fontWeight: "600", color: Colors.text.primary, marginTop: 20, marginBottom: 8 },
  emptyStateText: { fontSize: 14, color: Colors.text.secondary, textAlign: "center", lineHeight: 20 },

  floatingCartButton: {
    position: "absolute",
    bottom: 30,
    left: 20,
    right: 20,
    backgroundColor: Colors.orange.dark,
    flexDirection: "row",
    alignItems: "center",
    padding: 18,
    borderRadius: 15,
    ...Colors.shadow.medium,
    gap: 15,
  },
  cartBadge: {
    position: "absolute",
    top: -5,
    left: -5,
    backgroundColor: Colors.status.error,
    width: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1,
  },
  cartBadgeText: { color: "#FFFFFF", fontSize: 11, fontWeight: "700" },
  cartButtonContent: { flex: 1 },
  cartButtonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "600", marginBottom: 2 },
  cartButtonPrice: { color: "#FFFFFF", fontSize: 14, opacity: 0.9 },
});
