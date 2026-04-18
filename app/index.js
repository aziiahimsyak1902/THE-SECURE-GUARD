// app/login.js
import { Link, useRouter } from "expo-router";
import { useRef, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [focusedField, setFocusedField] = useState(null);
  const passwordRef = useRef(null);

  const handleLogin = () => {
    if (!email || !password) {
      return Alert.alert("Eh! 🫣", "Email & password jangan dikosongkan dong.");
    }
    if (email === "admin@mail.com" && password === "123456") {
      router.replace("/home");
    } else {
      Alert.alert("Duh! 😬", "Email atau password lo salah, bestie!");
    }
  };

  const getInputStyle = (field) => [
    styles.input,
    focusedField === field && styles.inputFocused,
  ];

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
    >
      <StatusBar barStyle="light-content" backgroundColor="#050A14" />
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.iconBox}>
            <Text style={styles.iconEmoji}>🔐</Text>
          </View>
          <Text style={styles.title}>Welcome Back!</Text>
          <Text style={styles.subtitle}>Glad you're here, bestie ✨</Text>
        </View>

        {/* Card */}
        <View style={styles.card}>
          <Text style={styles.label}>📧 Email</Text>
          <TextInput
            style={getInputStyle("email")}
            placeholder="your@email.com"
            placeholderTextColor="#3d5a7a"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            onFocus={() => setFocusedField("email")}
            onBlur={() => setFocusedField(null)}
            returnKeyType="next"
            onSubmitEditing={() => passwordRef.current?.focus()}
            blurOnSubmit={false}
          />

          <Text style={styles.label}>🔒 Password</Text>
          <TextInput
            ref={passwordRef}
            style={getInputStyle("password")}
            placeholder="••••••••"
            placeholderTextColor="#3d5a7a"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            onFocus={() => setFocusedField("password")}
            onBlur={() => setFocusedField(null)}
            returnKeyType="done"
            onSubmitEditing={handleLogin}
          />

          <TouchableOpacity
            style={styles.btnLogin}
            onPress={handleLogin}
            activeOpacity={0.85}
          >
            <Text style={styles.btnText}>Let's Go! 🚀</Text>
          </TouchableOpacity>

          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>atau</Text>
            <View style={styles.dividerLine} />
          </View>

          <Link href="/register" asChild>
            <TouchableOpacity style={styles.btnRegister} activeOpacity={0.75}>
              <Text style={styles.btnRegisterText}>
                Belum punya akun?{" "}
                <Text style={styles.btnRegisterAccent}>Daftar Disini 👀</Text>
              </Text>
            </TouchableOpacity>
          </Link>
        </View>

        <Text style={styles.footer}>Made with 💙 for GenZ</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#050A14" },
  scroll: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 24,
    paddingBottom: 48,
  },

  header: { alignItems: "center", marginBottom: 36 },
  iconBox: {
    width: 80,
    height: 80,
    borderRadius: 24,
    backgroundColor: "#0D1F35",
    borderWidth: 1.5,
    borderColor: "#1A4A7A",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 18,
    shadowColor: "#2563eb",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 12,
  },
  iconEmoji: { fontSize: 38 },
  title: {
    fontSize: 32,
    fontWeight: "900",
    color: "#F0F6FF",
    letterSpacing: -0.8,
    marginBottom: 8,
  },
  subtitle: { fontSize: 15, color: "#5B8DB8", fontWeight: "500" },

  card: {
    backgroundColor: "#0A1628",
    borderRadius: 28,
    padding: 28,
    borderWidth: 1,
    borderColor: "#162B4A",
    shadowColor: "#2563eb",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.2,
    shadowRadius: 24,
    elevation: 12,
  },

  label: {
    color: "#7EB3E8",
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 8,
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  input: {
    backgroundColor: "#060E1C",
    borderWidth: 1.5,
    borderColor: "#162B4A",
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    color: "#F0F6FF",
    fontSize: 15,
    marginBottom: 20,
  },
  inputFocused: {
    borderColor: "#2563eb",
    backgroundColor: "#0A1628",
    shadowColor: "#2563eb",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },

  btnLogin: {
    backgroundColor: "#2563eb",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 4,
    shadowColor: "#2563eb",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.5,
    shadowRadius: 14,
    elevation: 8,
  },
  btnText: {
    color: "#ffffff",
    fontWeight: "800",
    fontSize: 16,
    letterSpacing: 0.3,
  },

  divider: { flexDirection: "row", alignItems: "center", marginVertical: 22 },
  dividerLine: { flex: 1, height: 1, backgroundColor: "#162B4A" },
  dividerText: { color: "#3d5a7a", marginHorizontal: 12, fontSize: 13 },

  btnRegister: { paddingVertical: 14, borderRadius: 14, alignItems: "center" },
  btnRegisterText: { color: "#5B8DB8", fontWeight: "500", fontSize: 14 },
  btnRegisterAccent: { color: "#2563eb", fontWeight: "700" },

  footer: {
    textAlign: "center",
    color: "#1A3A5C",
    marginTop: 32,
    fontSize: 13,
  },
});
