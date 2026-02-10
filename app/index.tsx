import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
interface Pokemon {
  name: string;
  url: string;
  front_image: string;
  back_image: string;
  types: PokemonType[];
}
interface PokemonType {
  type: {
    name: string;
    url: string;
  };
}
const colorsByType: { [key: string]: string } = {
  fire: "#E79F90", // Morandi Orange/Red
  water: "#A4C3D2", // Morandi Blue
  grass: "#ACC18A", // Morandi Green
  electric: "#E5D799", // Morandi Yellow
  ice: "#C0E4E6", // Morandi Ice
  fighting: "#CC9592", // Morandi Red
  poison: "#C4A7C5", // Morandi Purple
  ground: "#DFC999", // Morandi Brown/Yellow
  flying: "#BEB9E6", // Morandi Violet
  psychic: "#ECA8B7", // Morandi Pink
  bug: "#C3D295", // Morandi Lime
  rock: "#D0C89E", // Morandi Beige
  ghost: "#ABA5C6", // Morandi Lavender
  dragon: "#A89ECC", // Morandi Indigo
  dark: "#948983", // Morandi Dark Brown
  steel: "#C3C8CB", // Morandi Gray
  fairy: "#F0C8D4", // Morandi Pinkish
  normal: "#D7D6BF", // Morandi Cream
};
export default function Index() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  useEffect(() => {
    fetchPokemons();
  }, []);
  async function fetchPokemons() {
    try {
      const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon/?limit=10",
      );
      const data = await response.json();
      const detailedPokemons = await Promise.all(
        data.results.map(async (pokemon: Pokemon) => {
          const res = await fetch(pokemon.url);
          const details = await res.json();
          return {
            name: pokemon.name,
            url: pokemon.url,
            front_image: details.sprites.front_default,
            back_image: details.sprites.back_default,
            types: details.types,
          };
        }),
      );
      setPokemons(detailedPokemons);
      console.log(pokemons[0]);
    } catch (error) {
      console.error("Error fetching Pokemons:", error);
    }
  }
  return (
    <ScrollView contentContainerStyle={{ gap: 16, padding: 16 }}>
      {pokemons.map((pokemon) => (
        <Link
          key={pokemon.name}
          href={{ pathname: "/details", params: { name: pokemon.name } }}
          style={{
            backgroundColor:
              // @ts-ignore
              colorsByType[pokemon.types[0].type.name] + "50" || "#FFF",
            padding: 16,
            borderRadius: 20,
          }}
        >
          <View>
            <Text style={styles.name}>{pokemon.name}</Text>
            <Text style={styles.type}>{pokemon.types[0].type.name}</Text>
            <View style={{ flexDirection: "row" }}>
              <Image
                source={{ uri: pokemon.front_image }}
                style={{ width: 150, height: 150 }}
              />
              <Image
                source={{ uri: pokemon.back_image }}
                style={{ width: 150, height: 150 }}
              />
            </View>
          </View>
        </Link>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  name: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
  },
  type: {
    fontSize: 20,
    fontWeight: "bold",
    color: "gray",
    textAlign: "center",
  },
  row: {
    flexDirection: "row",
  },
  image: {
    width: 150,
    height: 150,
  },
});
