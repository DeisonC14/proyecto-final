import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Image,
  TouchableOpacity,
  TextInput,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

// informacion usasda en este componente
interface Anime {
  mal_id: number;
  title: string;
  images: {
    jpg: {
      image_url: string;
    };
  };
}

export default function TopAnimeList() {
  const [animes, setAnimes] = useState<Anime[]>([]);
  const [filteredAnimes, setFilteredAnimes] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1); // 👈 control de paginación
  const [isFetchingMore, setIsFetchingMore] = useState(false);

  const router = useRouter();

  useEffect(() => {
    setLoading(true);
    fetch(`https://api.jikan.moe/v4/top/anime?page=${page}`)
      .then((response) => {
        if (!response.ok) throw new Error("Error en la respuesta de la API");
        return response.json();
      })
      .then((json) => {
        setAnimes((prev) => [...prev, ...json.data]);
        setFilteredAnimes((prev) => [...prev, ...json.data]);
        setLoading(false);
        setIsFetchingMore(false);
      })
      .catch(() => {
        setError("Error al cargar los datos");
        setLoading(false);
        setIsFetchingMore(false);
      });
  }, [page]);

  // 🔹 Filtro
  const handleSearch = (text: string) => {
    setSearch(text);
    if (text.trim() === "") {
      setFilteredAnimes(animes);
    } else {
      const results = animes.filter((anime) =>
        anime.title.toLowerCase().includes(text.toLowerCase())
      );
      setFilteredAnimes(results);
    }
  };

  // 🔹 Cargar la siguiente paginacion cuando llegue al final
  const loadMore = () => {
    if (!isFetchingMore) {
      setIsFetchingMore(true);
      setPage((prev) => prev + 1);
    }
  };

  if (loading && page === 1) {
    return (
      <ActivityIndicator size="large" color="#0000ff" style={styles.loader} />
    );
  }

  if (error) return <Text style={styles.error}>{error}</Text>;

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#555" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar anime..."
          value={search}
          onChangeText={handleSearch}
        />
      </View>

      <FlatList
        data={filteredAnimes}
        keyExtractor={(item) => item.mal_id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image
              source={{ uri: item.images.jpg.image_url }}
              style={styles.image}
            />
            <Text style={styles.title} numberOfLines={1}>
              {item.title}
            </Text>
            <TouchableOpacity
              style={styles.button}
              onPress={() =>
                router.push({
                  pathname: "/anime/[id]", // 👈 pantalla dinámica
                  params: { id: item.mal_id },
                })
              }
            >
              <Text style={styles.buttonText}>Ver detalles</Text>
            </TouchableOpacity>
          </View>
        )}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          isFetchingMore ? (
            <ActivityIndicator size="small" color="#0000ff" style={{ margin: 10 }} />
          ) : null
        }
      />
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7f7f7",
    padding: 10,
  },
  loader: { flex: 1, justifyContent: "center", alignItems: "center" },
  error: { color: "red", textAlign: "center", marginTop: 20 },

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingHorizontal: 10,
    marginBottom: 15,
    elevation: 3,
  },
  searchIcon: { marginRight: 5 },
  searchInput: { flex: 1, padding: 10 },

  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 15,
    flex: 0.48,
    alignItems: "center",
    padding: 10,
    elevation: 3,
  },
  image: {
    width: "100%",
    height: 180,
    borderRadius: 8,
    marginBottom: 10,
  },
  title: {
    fontWeight: "bold",
    fontSize: 14,
    textAlign: "center",
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#0a46b7",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  buttonText: { 
    color: "#fff", 
    fontWeight: "bold",
    fontSize: 12 
    },
});
