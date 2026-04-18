// app/register.js
import { useRouter } from "expo-router";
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

export default function Register() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [focusedField, setFocusedField] = useState(null);

  const emailRef = useRef(null);
  const phoneRef = useRef(null);
  const passwordRef = useRef(null);
  const confirmRef = useRef(null);

  const passwordMatch =
    confirmPassword.length > 0 && password === confirmPassword;
  const passwordMismatch =
    confirmPassword.length > 0 && password !== confirmPassword;

  const handlePhoneChange = (text) => {
    setPhone(text.replace(/[^0-9]/g, ""));
  };

  const handleRegister = () => {
    if (!name || !email || !phone || !password || !confirmPassword) {
      return Alert.alert("Eh, bestie! 🫣", "Isi semua datanya dulu dong.");
    }
    const emailPattern = /\S+@\S+\.\S+/;
    if (!emailPattern.test(email)) {
      return Alert.alert("Hmm... 🤔", "Format email-nya kayaknya typo deh.");
    }
    if (phone.length < 10) {
      return Alert.alert("No cap! 📱", "Nomor HP minimal 10 digit ya bestie.");
    }
    if (password.length < 6) {
      return Alert.alert(
        "No cap! 🔒",
        "Password minimal 6 karakter ya bestie.",
      );
    }
    if (password !== confirmPassword) {
      return Alert.alert(
        "Aduh! 😬",
        "Password & Confirm Password beda bestie!",
      );
    }
    Alert.alert("Yeay! 🎉", "Akun lo berhasil dibuat, slay!");
    router.replace({ pathname: "/home", params: { userName: name } });
  };

  const getInputStyle = (field) => [
    styles.input,
    focusedField === field && styles.inputFocused,
    field === "confirmPassword" && passwordMismatch && styles.inputError,
    field === "confirmPassword" && passwordMatch && styles.inputSuccess,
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
            <Text style={styles.iconEmoji}>⚡</Text>
          </View>
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>Join the squad, no cap 🔥</Text>
        </View>

        {/* Card */}
        <View style={styles.card}>
          {/* Progress */}
          <View style={styles.progressRow}>
            <View style={[styles.dot, styles.dotActive]} />
            <View style={styles.dotLine} />
            <View style={styles.dot} />
            <View style={styles.dotLine} />
            <View style={styles.dot} />
          </View>

          {/* Nama */}
          <Text style={styles.label}>👤 Nama Lengkap</Text>
          <TextInput
            style={getInputStyle("name")}
            placeholder="Nama lo siapa?"
            placeholderTextColor="#3d5a7a"
            value={name}
            onChangeText={setName}
            onFocus={() => setFocusedField("name")}
            onBlur={() => setFocusedField(null)}
            returnKeyType="next"
            onSubmitEditing={() => emailRef.current?.focus()}
            blurOnSubmit={false}
          />

          {/* Email */}
          <Text style={styles.label}>📧 Email Aktif</Text>
          <TextInput
            ref={emailRef}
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
            onSubmitEditing={() => phoneRef.current?.focus()}
            blurOnSubmit={false}
          />

          {/* Phone */}
          <Text style={styles.label}>📱 Nomor HP</Text>
          <TextInput
            ref={phoneRef}
            style={getInputStyle("phone")}
            placeholder="08xxxxxxxxxx"
            placeholderTextColor="#3d5a7a"
            value={phone}
            onChangeText={handlePhoneChange}
            keyboardType="number-pad"
            maxLength={15}
            onFocus={() => setFocusedField("phone")}
            onBlur={() => setFocusedField(null)}
            returnKeyType="next"
            onSubmitEditing={() => passwordRef.current?.focus()}
            blurOnSubmit={false}
          />
          {phone.length > 0 && phone.length < 10 && (
            <Text style={styles.hintText}>
              Kurang {10 - phone.length} digit lagi
            </Text>
          )}

          {/* Password */}
          <Text style={styles.label}>🔒 Password</Text>
          <TextInput
            ref={passwordRef}
            style={getInputStyle("password")}
            placeholder="Min. 6 karakter"
            placeholderTextColor="#3d5a7a"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            onFocus={() => setFocusedField("password")}
            onBlur={() => setFocusedField(null)}
            returnKeyType="next"
            onSubmitEditing={() => confirmRef.current?.focus()}
            blurOnSubmit={false}
          />

          {/* Confirm Password */}
          <Text style={styles.label}>🔑 Confirm Password</Text>
          <TextInput
            ref={confirmRef}
            style={getInputStyle("confirmPassword")}
            placeholder="Ulangi password lo"
            placeholderTextColor="#3d5a7a"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
            onFocus={() => setFocusedField("confirmPassword")}
            onBlur={() => setFocusedField(null)}
            returnKeyType="done"
            onSubmitEditing={handleRegister}
          />
          {passwordMismatch && (
            <Text style={styles.errorText}>⚠️ Password belum sama!</Text>
          )}
          {passwordMatch && (
            <Text style={styles.successText}>✅ Password cocok!</Text>
          )}

          {/* Tombol daftar */}
          <TouchableOpacity
            style={styles.btnRegister}
            onPress={handleRegister}
            activeOpacity={0.85}
          >
            <Text style={styles.btnText}>Daftar Sekarang 🚀</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.btnLogin}
            onPress={() => router.replace("/")}
            activeOpacity={0.75}
          >
            <Text style={styles.btnLoginText}>
              Udah punya akun?{" "}
              <Text style={styles.btnLoginAccent}>Login aja 👈</Text>
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.footer}>No cap, it's 100% free 💸</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#050A14" },
  scroll: { flexGrow: 1, padding: 24, paddingBottom: 48 },

  header: { alignItems: "center", marginTop: 20, marginBottom: 32 },
  iconBox: {
    width: 72,
    height: 72,
    borderRadius: 22,
    backgroundColor: "#0D1F35",
    borderWidth: 1.5,
    borderColor: "#1A4A7A",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
    shadowColor: "#2563eb",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 10,
  },
  iconEmoji: { fontSize: 34 },
  title: {
    fontSize: 30,
    fontWeight: "900",
    color: "#F0F6FF",
    letterSpacing: -0.8,
    marginBottom: 6,
  },
  subtitle: { fontSize: 14, color: "#5B8DB8", fontWeight: "500" },

  card: {
    backgroundColor: "#0A1628",
    borderRadius: 28,
    padding: 24,
    borderWidth: 1,
    borderColor: "#162B4A",
    shadowColor: "#2563eb",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.2,
    shadowRadius: 24,
    elevation: 12,
  },

  progressRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 28,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 99,
    backgroundColor: "#162B4A",
    borderWidth: 1.5,
    borderColor: "#1A4A7A",
  },
  dotActive: {
    backgroundColor: "#2563eb",
    borderColor: "#2563eb",
    shadowColor: "#2563eb",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
  },
  dotLine: {
    flex: 1,
    height: 1.5,
    backgroundColor: "#162B4A",
    marginHorizontal: 6,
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
    marginBottom: 18,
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
  inputError: { borderColor: "#ef4444", marginBottom: 6 },
  inputSuccess: { borderColor: "#22c55e", marginBottom: 6 },

  hintText: {
    color: "#5B8DB8",
    fontSize: 11,
    fontWeight: "600",
    marginBottom: 14,
    marginLeft: 4,
  },
  errorText: {
    color: "#ef4444",
    fontSize: 11,
    fontWeight: "600",
    marginBottom: 16,
    marginLeft: 4,
  },
  successText: {
    color: "#22c55e",
    fontSize: 11,
    fontWeight: "600",
    marginBottom: 16,
    marginLeft: 4,
  },

  btnRegister: {
    backgroundColor: "#2563eb",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 8,
    marginBottom: 12,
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

  btnLogin: { paddingVertical: 14, alignItems: "center" },
  btnLoginText: { color: "#5B8DB8", fontSize: 14, fontWeight: "500" },
  btnLoginAccent: { color: "#2563eb", fontWeight: "700" },

  footer: {
    textAlign: "center",
    color: "#1A3A5C",
    marginTop: 28,
    fontSize: 13,
  },
});
