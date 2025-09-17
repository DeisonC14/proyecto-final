import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  Image,
  TouchableOpacity,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";

interface AnimeDetails {
  mal_id: number;
  title: string;
  title_japanese: string;
  synopsis: string;
  images: {
    jpg: { image_url: string };
  };
  type: string;
  episodes: number;
  status: string;
  duration: string;
  rating: string;
  score: number;
  rank: number;
  popularity: number;
  members: number;
  year: number;
  genres: { name: string }[];
  studios: { name: string }[];
}

export default function AnimeDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [anime, setAnime] = useState<AnimeDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (!id) return;
    setLoading(true);

    fetch(`https://api.jikan.moe/v4/anime/${id}/full`)
      .then((response) => {
        if (!response.ok) throw new Error("Error en la respuesta de la API");
        return response.json();
      })
      .then((json) => {
        setAnime(json.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Error al cargar los datos del anime");
        setLoading(false);
      });
  }, [id]);

  if (loading)
    return (
      <ActivityIndicator size="large" color="#0000ff" style={styles.loader} />
    );

  if (error) return <Text style={styles.error}>{error}</Text>;

  if (!anime) return <Text style={styles.error}>Anime no encontrado</Text>;

  return (
    <ScrollView style={styles.container}>
      {/* Botón de regreso */}
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backButtonText}>⬅ Volver</Text>
      </TouchableOpacity>

      {/* Imagen principal */}
      <Image
        source={{ uri: anime.images.jpg.image_url }}
        style={styles.image}
      />

      {/* Títulos */}
      <Text style={styles.title}>{anime.title}</Text>
      <Text style={styles.subtitle}>{anime.title_japanese}</Text>

      {/* Info principal */}
      <View style={styles.infoBox}>
        <Text>📅 Año: {anime.year || "N/A"}</Text>
        <Text>🎬 Tipo: {anime.type}</Text>
        <Text>🎞 Episodios: {anime.episodes || "?"}</Text>
        <Text>⏱ Duración: {anime.duration}</Text>
        <Text>📡 Estado: {anime.status}</Text>
        <Text>⭐ Puntuación: {anime.score || "N/A"}</Text>
        <Text>🏆 Rank: {anime.rank}</Text>
        <Text>🔥 Popularidad: {anime.popularity}</Text>
        <Text>👥 Miembros: {anime.members}</Text>
      </View>

      {/* Géneros */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🎭 Géneros:</Text>
        <Text>
          {anime.genres.map((g) => g.name).join(", ") || "No especificado"}
        </Text>
      </View>

      {/* Estudios */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🏢 Estudios:</Text>
        <Text>
          {anime.studios.map((s) => s.name).join(", ") || "No especificado"}
        </Text>
      </View>

      {/* Sinopsis */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📝 Sinopsis:</Text>
        <Text>{anime.synopsis || "Sin sinopsis disponible"}</Text>
      </View>
    </ScrollView>
  );
}

// ==================
// 🎨 Estilos
// ==================
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f7f7f7", padding: 15 },
  loader: { flex: 1, justifyContent: "center", alignItems: "center" },
  error: { color: "red", textAlign: "center", marginTop: 20 },

  backButton: {
    backgroundColor: "#007AFF",
    padding: 10,
    borderRadius: 8,
    alignSelf: "flex-start",
    marginBottom: 15,
  },
  backButtonText: { color: "#fff", fontWeight: "bold" },

  image: {
    width: "100%",
    height: 350,
    borderRadius: 12,
    marginBottom: 15,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    fontStyle: "italic",
    textAlign: "center",
    marginBottom: 15,
    color: "#555",
  },
  infoBox: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    elevation: 2,
  },
  section: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    elevation: 2,
  },
  sectionTitle: {
    fontWeight: "bold",
    marginBottom: 8,
    fontSize: 16,
  },
});
