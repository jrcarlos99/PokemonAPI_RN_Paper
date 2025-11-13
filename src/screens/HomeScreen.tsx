import React, { useEffect, useState } from "react";
import { FlatList, Image } from "react-native";
import { Card, Text, Button, ActivityIndicator } from "react-native-paper";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Pokemon = { name: string; url: string };
type PokemonDetail = {
  id: number;
  name: string;
  sprites: { front_default: string };
};

export default function HomeScreen() {
  const [pokemons, setPokemons] = useState<PokemonDetail[]>([]);
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    const fetchPokemons = async () => {
      const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon?limit=20"
      );
      const data = await response.json();

      // Buscar detalhes de cada Pokémon
      const details = await Promise.all(
        data.results.map(async (pokemon: Pokemon) => {
          const res = await fetch(pokemon.url);
          return await res.json();
        })
      );

      setPokemons(details);
      setLoading(false);
    };

    const loadFavorites = async () => {
      const favs = await AsyncStorage.getItem("favorites");
      if (favs) setFavorites(JSON.parse(favs));
    };

    fetchPokemons();
    loadFavorites();
  }, []);

  const toggleFavorite = async (name: string) => {
    let newFavorites;
    if (favorites.includes(name)) {
      newFavorites = favorites.filter((f) => f !== name);
    } else {
      newFavorites = [...favorites, name];
    }
    setFavorites(newFavorites);
    await AsyncStorage.setItem("favorites", JSON.stringify(newFavorites));
  };

  if (loading) {
    return (
      <ActivityIndicator animating size="large" style={{ marginTop: 50 }} />
    );
  }

  return (
    <FlatList
      data={pokemons}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <Card style={{ margin: 10 }}>
          <Card.Content style={{ flexDirection: "row", alignItems: "center" }}>
            <Image
              source={{ uri: item.sprites.front_default }}
              style={{ width: 60, height: 60, marginRight: 15 }}
            />
            <Text variant="titleMedium">{item.name.toUpperCase()}</Text>
          </Card.Content>
          <Card.Actions>
            <Button
              mode={favorites.includes(item.name) ? "contained" : "outlined"}
              onPress={() => toggleFavorite(item.name)}
            >
              {favorites.includes(item.name)
                ? "Remover Favorito"
                : "Adicionar Favorito"}
            </Button>
          </Card.Actions>
        </Card>
      )}
    />
  );
}
