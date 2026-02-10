import { Stack, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

interface PokemonDetails {
  name: string;
  height: number;
  weight: number;
  sprites: {
    front_default: string;
    back_default: string;
    other: {
      "official-artwork": {
        front_default: string;
      };
    };
  };
  types: {
    type: {
      name: string;
    };
  }[];
  stats: {
    base_stat: number;
    stat: {
      name: string;
    };
  }[];
}

const colorsByType: { [key: string]: string } = {
  fire: "#E79F90",
  water: "#A4C3D2",
  grass: "#ACC18A",
  electric: "#E5D799",
  ice: "#C0E4E6",
  fighting: "#CC9592",
  poison: "#C4A7C5",
  ground: "#DFC999",
  flying: "#BEB9E6",
  psychic: "#ECA8B7",
  bug: "#C3D295",
  rock: "#D0C89E",
  ghost: "#ABA5C6",
  dragon: "#A89ECC",
  dark: "#948983",
  steel: "#C3C8CB",
  fairy: "#F0C8D4",
  normal: "#D7D6BF",
};

export default function Details() {
  const params = useLocalSearchParams();
  const [pokemon, setPokemon] = useState<PokemonDetails | null>(null);
  const [loading, setLoading] = useState(true);

  async function fetchPokemonDetails(name: string) {
    try {
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`,
      );
      const data = await response.json();
      setPokemon(data);
    } catch (error) {
      console.error("Error fetching Pokémon details:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (params.name) {
      fetchPokemonDetails(params.name as string);
    }
  }, [params.name]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  if (!pokemon) {
    return (
      <View style={styles.center}>
        <Text>Pokémon not found</Text>
      </View>
    );
  }

  const mainColor = colorsByType[pokemon.types[0].type.name] || "#A8A878";

  return (
    <>
      <Stack.Screen
        options={{
          headerTitle: pokemon.name.toUpperCase(),
          headerStyle: { backgroundColor: mainColor },
          headerTintColor: "#fff",
        }}
      />
      <ScrollView
        contentContainerStyle={styles.container}
        style={{ backgroundColor: mainColor + "20" }} // Light background color
      >
        {/* Images */}
        <View style={[styles.card, styles.imageCard]}>
          <Image
            source={{
              uri:
                pokemon.sprites.other["official-artwork"].front_default ||
                pokemon.sprites.front_default,
            }}
            style={styles.mainImage}
            resizeMode="contain"
          />
          <View style={styles.miniImagesRow}>
            <Image
              source={{ uri: pokemon.sprites.front_default }}
              style={styles.miniImage}
            />
            <Image
              source={{ uri: pokemon.sprites.back_default }}
              style={styles.miniImage}
            />
          </View>
        </View>

        {/* Info */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Types</Text>
          <View style={styles.typesRow}>
            {pokemon.types.map((t) => (
              <View
                key={t.type.name}
                style={[
                  styles.typeBadge,
                  { backgroundColor: colorsByType[t.type.name] || "#777" },
                ]}
              >
                <Text style={styles.typeText}>{t.type.name}</Text>
              </View>
            ))}
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Height</Text>
              <Text style={styles.statValue}>{pokemon.height / 10} m</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Weight</Text>
              <Text style={styles.statValue}>{pokemon.weight / 10} kg</Text>
            </View>
          </View>
        </View>

        {/* Base Stats */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Base Stats</Text>
          {pokemon.stats.map((stat) => (
            <View key={stat.stat.name} style={styles.statBarContainer}>
              <Text style={styles.statName}>
                {stat.stat.name.toUpperCase()}
              </Text>
              <View style={styles.progressBarBg}>
                <View
                  style={[
                    styles.progressBarFill,
                    {
                      width: `${Math.min(stat.base_stat, 100)}%`,
                      backgroundColor:
                        stat.base_stat > 50 ? "#4CAF50" : "#FFC107",
                    },
                  ]}
                />
              </View>
              <Text style={styles.statNumber}>{stat.base_stat}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    padding: 16,
    gap: 16,
  },
  card: {
    backgroundColor: "white",
    borderRadius: 20,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#F0F0F0",
  },
  imageCard: {
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.8)",
  },
  mainImage: {
    width: 200,
    height: 200,
  },
  miniImagesRow: {
    flexDirection: "row",
    gap: 20,
    marginTop: 10,
  },
  miniImage: {
    width: 60,
    height: 60,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#333",
  },
  typesRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 20,
  },
  typeBadge: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  typeText: {
    color: "white",
    fontWeight: "bold",
    textTransform: "capitalize",
    fontSize: 16,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  statItem: {
    alignItems: "center",
  },
  statLabel: {
    color: "#666",
    fontSize: 14,
  },
  statValue: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 4,
  },
  statBarContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  statName: {
    width: 100,
    fontSize: 12,
    color: "#666",
    fontWeight: "bold",
  },
  progressBarBg: {
    flex: 1,
    height: 10,
    backgroundColor: "#eee",
    borderRadius: 5,
    marginHorizontal: 10,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    borderRadius: 5,
  },
  statNumber: {
    width: 30,
    textAlign: "right",
    fontWeight: "bold",
    fontSize: 12,
  },
});
