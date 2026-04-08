import { NavigationProp, useNavigation } from "@react-navigation/native";
import { RootStackParamList } from "../types/RootStackParamList";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  KeyboardAvoidingView,
  Platform,
  View,
  Text,
  StyleSheet,
} from "react-native";
import LoginFormComponent from "../components/loginscreen/LoginFormComponent";

export default function LoginScreen() {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View style={styles.header}>
          <View style={styles.logoRow}>
            <Text style={styles.logoText}>MyWatchlist</Text>
          </View>
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>
            Securely access your financial insights
          </Text>
        
        </View>
        
        <LoginFormComponent onSuccess={() => navigation.navigate("Tabs")} />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0F172A",
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: "center",
    gap: 40,
  },
  header: {
    alignItems: "center",
    gap: 12,
  },
  logoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },
  logoText: {
    color: "#F1F5F9",
    fontSize: 18,
    fontWeight: "700",
  },
  title: {
    color: "#F1F5F9",
    fontSize: 32,
    fontWeight: "800",
    textAlign: "center",
  },
  subtitle: {
    color: "#94A3B8",
    fontSize: 15,
    textAlign: "center",
  },
});
