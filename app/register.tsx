import { LinearGradient } from "expo-linear-gradient"; // 👈 Componente para degradado
import { useRouter } from "expo-router"; // 👈 Para navegación
import { createUserWithEmailAndPassword } from "firebase/auth"; // 👈 Función de Firebase para registro
import React, { useState } from "react"; // 👈 React y hooks
import {
    Alert,
    Image,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity
} from "react-native"; // 👈 Componentes de UI
import { auth } from "../firebaseConfig"; // 👈 Configuración de Firebase

export default function RegisterScreen() {
  // Estados para almacenar email y contraseña
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  // Función para registrar usuario
  const handleRegister = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password); // 👈 Registro con Firebase
      router.replace("/welcome"); // 👈 Redirige a pantalla de bienvenida
    } catch (error: any) {
      Alert.alert("Error", error.message); // 👈 Manejo de errores
    }
  };

  return (
    // Fondo negro sólido
    <LinearGradient colors={["#547ed3ff", "#577ab3ff"]} style={styles.container}>
      {/* Logo de la app */}
      <Image source={require("../assets/images/logo-jikan.png")} style={styles.logo} />

      {/* Título principal */}
      <Text style={styles.title}>Crea tu cuenta</Text>

      {/* Subtítulo */}
      <Text style={styles.subtitle}>Regístrate con correo y contraseña</Text>

      {/* Input para email */}
      <TextInput
        placeholder="Correo electrónico"
        placeholderTextColor="#2d2c2cf9" // 👈 Color del placeholder
        style={styles.input}
        value={email}
        onChangeText={setEmail}
      />

      {/* Input para contraseña */}
      <TextInput
        placeholder="Contraseña"
        placeholderTextColor="#2d2c2cf9"
        style={styles.input}
        value={password}
        onChangeText={setPassword}
        secureTextEntry // 👈 Oculta el texto
      />

      {/* Botón de registro con color elegante #4c0027 */}
      <LinearGradient colors={["#021c68ff", "#0a46b7ff"]} style={styles.buttonContainer}>
        <TouchableOpacity style={styles.buttonInner} onPress={handleRegister}>
          <Text style={styles.buttonText}>Registrarme</Text>
        </TouchableOpacity>
      </LinearGradient>

      {/* Link para volver al login */}
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.link}>¿Ya tienes cuenta? Inicia sesión</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

// ========================
// ESTILOS ACTUALIZADOS
// ========================
const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: "center", 
    alignItems: "center", 
    padding: 20, 
    backgroundColor: "#000000", // 👈 Fondo negro
  },
  logo: { 
    width: 120, 
    height: 120, 
    borderRadius: 100,
    marginBottom: 30, // 👈 Separación debajo del logo
  },
  title: { 
    fontSize: 30, 
    fontWeight: "bold", 
    color: "#000", // 👈 Texto en blanco
    marginBottom: 5,
  },
  subtitle: { 
    fontSize: 16, 
    color: "#000", // 👈 Texto en blanco
    marginBottom: 30, 
  },
  input: {
    backgroundColor: "rgba(255,255,255,0.2)", // 👈 Fondo semitransparente
    width: "100%",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    color: "#000", // 👈 Texto en blanco
  },
  // Contenedor del botón con color #4c0027
  buttonContainer: { 
    borderRadius: 12, 
    width: "100%", 
    marginTop: 10,
  },
  // Estilo interno para TouchableOpacity dentro del degradado
  buttonInner: { 
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: { 
    color: "#FFFFFF", // 👈 Texto del botón en blanco
    fontWeight: "bold",
    fontSize: 16,
  },
  link: { 
    color: "#000", // 👈 Texto del link en blanco
    marginTop: 20,
    fontSize: 14,
  },
});
