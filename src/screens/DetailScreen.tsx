import React, { useEffect, useState } from "react";
import { Image } from "react-native";
import { Card, Text, ActivityIndicator } from "react-native-paper";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

type PokemonDetail = {
  id: number;
  name: string;
  sprites: { front_default: string };
  height: number;
  weight: number;
};
type PokemonStackParamList = { Home: undefined; Detail: { name: string } };
type Props = NativeStackScreenProps<PokemonStackParamList, "Detail">;

export default function DetailScreen({ route }: Props) {
  const { name } = route.params;
  const [pokemon, setPokemon] = useState<PokemonDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPokemon = async () => {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
      const data = await response.json();
      setPokemon(data);
      setLoading(false);
    };
    fetchPokemon();
  }, [name]);

  if (loading)
    return (
      <ActivityIndicator animating size="large" style={{ marginTop: 50 }} />
    );

  return (
    <Card style={{ margin: 20, padding: 20 }}>
      <Card.Content style={{ alignItems: "center" }}>
        <Text variant="titleLarge">{pokemon?.name.toUpperCase()}</Text>
        <Image
          source={{ uri: pokemon?.sprites.front_default }}
          style={{ width: 120, height: 120 }}
        />
        <Text variant="bodyMedium">ID: {pokemon?.id}</Text>
        <Text variant="bodyMedium">Altura: {pokemon?.height}</Text>
        <Text variant="bodyMedium">Peso: {pokemon?.weight}</Text>
      </Card.Content>
    </Card>
  );
}
