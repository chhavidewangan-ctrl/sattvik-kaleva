import {
  View,
  Text,
  FlatList,
  Image,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Colors } from "@/constants/theme";
import { useAuth } from "../data/AuthContext";  // ✅ correct




/* ---------- 29 VEG ITEMS ---------- */
const FOOD_DATA = [
  {
    id: "1",
    name: "South Indian",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950",
  },
  {
    id: "2",
    name: "Breakfast/Nasta corner",
    image: "https://images.unsplash.com/photo-1600628422019-9b46b62d1c8f",
  },
  {
    id: "3",
    name: "Morning Bevarages",
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0",
  },
  {
    id: "4",
    name: "Soup",
    image: "https://images.unsplash.com/photo-1628294896516-344152572ee8",
  },
  {
    id: "5",
    name: "Chinese Starter",
    image: "https://images.unsplash.com/photo-1548365328-8b849e6c7f63",
  },
  {
    id: "6",
    name: "Tandoor Starter",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349",
  },
  {
    id: "7",
    name: "Mashroom Special",
    image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84",
  },
  {
    id: "8",
    name: "Main Course",
    image: "https://images.unsplash.com/photo-1619096252214-ef06c45683e3",
  },
   {
    id: "9",
    name: "Rice",
    image: "https://images.unsplash.com/photo-1619096252214-ef06c45683e3",
  },
   {
    id: "10",
    name: "Roti",
    image: "https://images.unsplash.com/photo-1619096252214-ef06c45683e3",
  },
   {
    id: "11",
    name: "Desert",
    image: "https://images.unsplash.com/photo-1619096252214-ef06c45683e3",
  },
   {
    id: "12",
    name: "Continetal Special Shake",
    image: "https://images.unsplash.com/photo-1619096252214-ef06c45683e3",
  },
   {
    id: "13",
    name: "Continetal Special Shake",
    image: "https://images.unsplash.com/photo-1619096252214-ef06c45683e3",
  },
   {
    id: "14",
    name: "Burger",
    image: "https://images.unsplash.com/photo-1619096252214-ef06c45683e3",
  },
   {
    id: "15",
    name: "Pasta",
    image: "https://images.unsplash.com/photo-1619096252214-ef06c45683e3",
  },
   {
    id: "16",
    name: "Maggie",
    image: "https://images.unsplash.com/photo-1619096252214-ef06c45683e3",
  },
   {
    id: "17",
    name: "Pizza",
    image: "https://images.unsplash.com/photo-1619096252214-ef06c45683e3",
  },
   {
    id: "18",
    name: "Mocktails/Shake",
    image: "https://images.unsplash.com/photo-1619096252214-ef06c45683e3",
  },
   {
    id: "19",
    name: "Sandwich",
    image: "https://images.unsplash.com/photo-1619096252214-ef06c45683e3",
  },
   {
    id: "20",
    name: "Fries",
    image: "https://images.unsplash.com/photo-1619096252214-ef06c45683e3",
  },

 {
    id: "21",
    name: "Thali",
    image: "https://images.unsplash.com/photo-1619096252214-ef06c45683e3",
  },
   {
    id: "22",
    name: "Combo",
    image: "https://images.unsplash.com/photo-1619096252214-ef06c45683e3",
  },
   {
    id: "23",
    name: "Combo Special",
    image: "https://images.unsplash.com/photo-1619096252214-ef06c45683e3",
  },
   {
    id: "24",
    name: "Vrata Special",
    image: "https://images.unsplash.com/photo-1619096252214-ef06c45683e3",
  },
   {
    id: "25",
    name: "BARS",
    image: "https://images.unsplash.com/photo-1619096252214-ef06c45683e3",
  },
   {
    id: "26",
    name: "i-CONE",
    image: "https://images.unsplash.com/photo-1619096252214-ef06c45683e3",
  },
   {
    id: "27",
    name: "CUPS",
    image: "https://images.unsplash.com/photo-1619096252214-ef06c45683e3",
  },
   {
    id: "28",
    name: "TUBS",
    image: "https://images.unsplash.com/photo-1619096252214-ef06c45683e3",
  },
   {
    id: "29",
    name: "SLICE IT",
    image: "https://images.unsplash.com/photo-1619096252214-ef06c45683e3",
  },
 {
    id: "30",
    name: "SPECIALITIES",
    image: "https://images.unsplash.com/photo-1619096252214-ef06c45683e3",
  },

];


export default function HomeScreen() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const { isLoggedIn, user } = useAuth();


  const filteredData = FOOD_DATA.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      {/* ===== TOP TEXT ===== */}
      <Text style={styles.heyText}>Hey!</Text> 
      <Text style={styles.subText}>Let’s get your order </Text>

      {/* ===== LOGIN / REGISTER BUTTONS (ONLY WHEN NOT LOGGED IN) ===== */}
{!isLoggedIn ? (
  <View style={styles.authRow}>
    <TouchableOpacity
      style={[styles.authBtn, styles.loginBtn]}
      onPress={() => router.push("/auth/login")}
    >
      <Text style={styles.authBtnText}>Login</Text>
    </TouchableOpacity>

    <TouchableOpacity
      style={[styles.authBtn, styles.registerBtn]}
      onPress={() => router.push("/auth/registration")}
    >
      <Text style={[styles.authBtnText, { color: "#FF8A00" }]}>Register</Text>
    </TouchableOpacity>
  </View>
) : (
  <Text style={styles.welcomeText}>Welcome, {user?.name} 👋</Text>
)}


      {/* ===== SEARCH BAR ===== */}
      <View style={styles.searchBox}>
        <Ionicons name="search" size={18} color="#999" />
        <TextInput
          placeholder="Search veg food"
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
        />
      </View>

      {/* ===== CARDS BELOW SEARCH ===== */}
      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              router.push({
                pathname: "/menu",
                params: {
                  name: item.name,
                  image: item.image,
                },
              })
            }
          >
            <Image source={{ uri: item.image }} style={styles.image} />
            <Text style={styles.name}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

/* ---------- STYLES ---------- */
const styles = StyleSheet.create({
  authRow: {
  flexDirection: "row",
  justifyContent: "flex-end", // right side
  gap: 8,
  marginBottom: 16,
},

authBtn: {
  paddingVertical: 6,   // chhota height
  paddingHorizontal: 14,
  borderRadius: 20,    // pill shape
  alignItems: "center",
  justifyContent: "center",
},


loginBtn: {
  backgroundColor: "#FF8A00",
},

registerBtn: {
  backgroundColor: "#fff",
  borderWidth: 1,
  borderColor: "#FF8A00",
},

authBtnText: {
  fontWeight: "700",
  fontSize: 12,   // smaller text
  color: "#fff",
},


welcomeText: {
  fontSize: 16,
  fontWeight: "700",
  marginBottom: 16,
},


  container: {
    //flex: 1,
    
    paddingHorizontal: 16,
    paddingTop: 20,
  },

  heyText: { fontSize: 40, // ⬅️ pehle 26 tha 
  fontWeight: "100",
   
   },

   subText: { fontSize: 20, // ⬅️ pehle 14 tha 
   
    marginBottom: 16,
   },

  /* Search bar */
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 16,
  },

  searchInput: {
    marginLeft: 8,
    flex: 1,
    fontSize: 15,
  },

  /* Card */
  card: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 10,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#eee",
  },

  image: {
    width: "100%",
    height: 120,
    borderRadius: 10,
    marginBottom: 8,
  },

  name: {
    fontSize: 16,
    fontWeight: "700",
   
    textAlign: "center",
  },
});

