import React, { useEffect, useState } from "react";
import { FlatList, Image } from "react-native";
import { Card, Text, ActivityIndicator } from "react-native-paper";
import AsyncStorage from "@react-native-async-storage/async-storage";

type PokemonDetail = {
  id: number;
  name: string;
  sprites: { front_default: string };
  height: number;
  weight: number;
};

export default function FavoritesScreen() {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [pokemonDetails, setPokemonDetails] = useState<PokemonDetail[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFavorites = async () => {
      const favs = await AsyncStorage.getItem("favorites");
      if (favs) {
        const favList: string[] = JSON.parse(favs);
        setFavorites(favList);

        const details = await Promise.all(
          favList.map(async (name) => {
            const res = await fetch(
              `https://pokeapi.co/api/v2/pokemon/${name}`
            );
            return await res.json();
          })
        );

        setPokemonDetails(details);
      }
      setLoading(false);
    };

    loadFavorites();
  }, []);

  if (loading) {
    return (
      <ActivityIndicator animating size="large" style={{ marginTop: 50 }} />
    );
  }

  if (favorites.length === 0) {
    return (
      <Text variant="titleLarge" style={{ marginTop: 50, textAlign: "center" }}>
        Nenhum favorito ainda ⭐
      </Text>
    );
  }

  return (
    <FlatList
      data={pokemonDetails}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <Card style={{ margin: 10, padding: 10 }}>
          <Card.Content style={{ alignItems: "center" }}>
            <Text variant="titleLarge">{item.name.toUpperCase()}</Text>
            <Image
              source={{ uri: item.sprites.front_default }}
              style={{ width: 80, height: 80 }}
            />
            <Text variant="bodyMedium">ID: {item.id}</Text>
            <Text variant="bodyMedium">Altura: {item.height}</Text>
            <Text variant="bodyMedium">Peso: {item.weight}</Text>
          </Card.Content>
        </Card>
      )}
    />
  );
}
