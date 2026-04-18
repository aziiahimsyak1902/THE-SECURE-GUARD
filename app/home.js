// app/home.js
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Home() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const name = params.userName || "User";

  const menuItems = [
    { emoji: "📊", label: "Dashboard", color: "#2563eb", bg: "#0D1F35" },
    { emoji: "👾", label: "Activity", color: "#06b6d4", bg: "#061E26" },
    { emoji: "🔥", label: "Trending", color: "#f97316", bg: "#1F1005" },
    { emoji: "💬", label: "Messages", color: "#ec4899", bg: "#1F0A14" },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#050A14" />
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Bar */}
        <View style={styles.topBar}>
          <View>
            <Text style={styles.greeting}>Hey there 👋</Text>
            <Text style={styles.username}>{name} ✨</Text>
          </View>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {name.charAt(0).toUpperCase()}
            </Text>
          </View>
        </View>

        {/* Hero Banner */}
        <View style={styles.banner}>
          <View style={styles.bannerBadge}>
            <Text style={styles.bannerBadgeText}>⚡ Active</Text>
          </View>
          <Text style={styles.bannerTitle}>
            Lo udah masuk{"\n"}ke Dashboard! 🚀
          </Text>
          <Text style={styles.bannerSub}>Keep slayin', bestie!</Text>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          {[
            { value: "99", label: "Posts" },
            { value: "1.2K", label: "Followers" },
            { value: "420", label: "Following" },
          ].map((stat, i) => (
            <View
              key={stat.label}
              style={[styles.statCard, i === 1 && styles.statCardHighlight]}
            >
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Menu Grid */}
        <Text style={styles.sectionTitle}>Quick Access</Text>
        <View style={styles.grid}>
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.label}
              style={[
                styles.menuCard,
                { backgroundColor: item.bg, borderColor: item.color + "44" },
              ]}
              activeOpacity={0.75}
            >
              <Text style={styles.menuEmoji}>{item.emoji}</Text>
              <Text style={[styles.menuLabel, { color: item.color }]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout */}
        <TouchableOpacity
          style={styles.btnLogout}
          onPress={() => router.replace("/")}
          activeOpacity={0.8}
        >
          <Text style={styles.btnLogoutText}>Logout 👋</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#050A14" },
  scroll: { padding: 24, paddingBottom: 40 },

  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 28,
    marginTop: 8,
  },
  greeting: { fontSize: 13, color: "#3d5a7a", marginBottom: 2 },
  username: { fontSize: 22, fontWeight: "900", color: "#F0F6FF" },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 99,
    backgroundColor: "#2563eb",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#2563eb",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 8,
  },
  avatarText: { color: "#fff", fontWeight: "900", fontSize: 18 },

  banner: {
    backgroundColor: "#0A1628",
    borderRadius: 24,
    padding: 28,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#162B4A",
    shadowColor: "#2563eb",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
  },
  bannerBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#0D1F35",
    borderRadius: 99,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: "#1A4A7A",
    marginBottom: 14,
  },
  bannerBadgeText: { fontSize: 12, color: "#5B8DB8", fontWeight: "700" },
  bannerTitle: {
    fontSize: 26,
    fontWeight: "900",
    color: "#F0F6FF",
    lineHeight: 34,
    marginBottom: 8,
  },
  bannerSub: { fontSize: 14, color: "#5B8DB8" },

  statsRow: { flexDirection: "row", gap: 12, marginBottom: 28 },
  statCard: {
    flex: 1,
    backgroundColor: "#0A1628",
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#162B4A",
  },
  statCardHighlight: {
    backgroundColor: "#0D1F35",
    borderColor: "#1A4A7A",
    shadowColor: "#2563eb",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 4,
  },
  statValue: {
    fontSize: 22,
    fontWeight: "900",
    color: "#F0F6FF",
    marginBottom: 4,
  },
  statLabel: { fontSize: 12, color: "#3d5a7a", fontWeight: "600" },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#F0F6FF",
    marginBottom: 14,
  },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 12, marginBottom: 32 },
  menuCard: {
    width: "47%",
    borderRadius: 18,
    padding: 20,
    alignItems: "center",
    borderWidth: 1.5,
  },
  menuEmoji: { fontSize: 32, marginBottom: 8 },
  menuLabel: { fontSize: 14, fontWeight: "700" },

  btnLogout: {
    borderWidth: 1.5,
    borderColor: "#162B4A",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
  },
  btnLogoutText: { color: "#3d5a7a", fontWeight: "700", fontSize: 15 },
});
