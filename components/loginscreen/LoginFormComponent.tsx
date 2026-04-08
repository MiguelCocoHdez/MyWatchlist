import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { mockUser } from "../../mocks/user.mock";
import Ionicons from "@react-native-vector-icons/ionicons";


interface Props {
  onSuccess: () => void;
}

const LoginFormComponent = ({ onSuccess }: Props) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => { // Basic validation
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    if (email !== mockUser.email || password !== mockUser.password) {
      setError("Invalid email or password");
      return;
    }

    setError(null);
    onSuccess();
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={[styles.input, error && styles.inputError]}
        placeholder="Email Address"
        placeholderTextColor="#94A3B8"
        value={email}
        onChangeText={(text) => {
          setEmail(text);
          setError(null);
        }}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
      />

      <View style={styles.passwordContainer}>
        <TextInput
          style={[styles.input, styles.passwordInput, error && styles.inputError]}
          placeholder="Password"
          placeholderTextColor="#94A3B8"
          value={password}
          onChangeText={(text) => {
            setPassword(text);
            setError(null);
          }}
          secureTextEntry={!showPassword}
          autoCapitalize="none"
        />
        <TouchableOpacity
          style={styles.eyeIcon}
          onPress={() => setShowPassword(!showPassword)}
        >
          <Ionicons
            name={showPassword ? "eye-off" : "eye"}
            size={20}
            color="#94A3B8"
          />
        </TouchableOpacity>
      </View>

      {error && <Text style={styles.errorText}>{error}</Text>}

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Sign In</Text>
      </TouchableOpacity>

      <Text style={styles.hint}>Use {mockUser.email} / {mockUser.password}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#1E293B",
    borderRadius: 20,
    padding: 24,
    gap: 12,
  },
  input: {
    backgroundColor: "#0F172A",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    color: "#F1F5F9",
    fontSize: 15,
  },
  inputError: {
    borderWidth: 1,
    borderColor: "#F87171",
  },
  passwordContainer: {
    position: "relative",
  },
  passwordInput: {
    paddingRight: 48,
  },
  eyeIcon: {
    position: "absolute",
    right: 16,
    top: 14,
  },
  errorText: {
    color: "#F87171",
    fontSize: 13,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#2E90FA",
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 4,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  hint: {
    color: "#94A3B8",
    fontSize: 12,
    textAlign: "center",
  },
});

export default LoginFormComponent;