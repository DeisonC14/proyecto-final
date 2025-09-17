import { ThemedText } from "@/components/themed-text"; // 👈 Componente personalizado para texto
import { Image } from "expo-image"; // 👈 Componente para imágenes
import { LinearGradient } from "expo-linear-gradient"; // 👈 Componente para degradado
import { Link } from "expo-router"; // 👈 Para navegación
import React from "react"; // 👈 React
import { StyleSheet, TouchableOpacity } from "react-native"; // 👈 Componentes de estilo y botones

export default function HomeScreen() {

  return (
    // Fondo negro sólido
    <LinearGradient colors={["#547ed3ff", "#577ab3ff"]} style={styles.container}>
      {/* Logo de la app */}
      <Image source={require("@/assets/images/logo-jikan.png")} style={styles.logo} />

      {/* Título principal */}
      <ThemedText type="title" style={styles.title}>JIKAN</ThemedText>

      {/* Subtítulo */}
      <ThemedText style={styles.subtitle}>Api de anime</ThemedText>

      {/* Botón primario con color elegante #4c0027 */}
      <LinearGradient colors={["#021c68ff", "#0a46b7ff"]} style={styles.buttonPrimary}>
        <Link href="/login" asChild>
          <TouchableOpacity style={styles.buttonInner}>
            <ThemedText style={styles.buttonText}>Login</ThemedText>
          </TouchableOpacity>
        </Link>
      </LinearGradient>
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
    backgroundColor: "#d51212ff", // 👈 Fondo negro
  },
  logo: { 
    width: 180, 
    height: 180, 
    borderRadius: 100,
    marginBottom: 20, // 👈 Separación debajo del logo
  },
  title: { 
    fontSize: 28, 
    fontWeight: "bold", 
    color: "#FFFFFF", // 👈 Texto en blanco
    textAlign: "center", 
    marginBottom: 10, 
  },
  subtitle: { 
    fontSize: 16, 
    color: "#FFFFFF", // 👈 Texto en blanco
    textAlign: "center", 
    marginBottom: 20, 
  },
  // Botón primario con color #4c0027
  buttonPrimary: { 
    borderRadius: 12, 
    marginTop: 10, 
    width: "80%", 
  },
  // Estilo interno para TouchableOpacity dentro del degradado
  buttonInner: { 
    paddingVertical: 14, 
    paddingHorizontal: 30, 
    borderRadius: 12, 
    alignItems: "center", 
  },
  buttonText: { 
    color: "#FFFFFF", // 👈 Texto del botón en blanco
    fontWeight: "bold", 
    fontSize: 16, 
  },
});
