import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Provider as PaperProvider } from "react-native-paper";
import HomeScreen from "./src/screens/HomeScreen";
import DetailScreen from "./src/screens/DetailScreen";
import FavoritesScreen from "./src/screens/FavoriteScreen";
import { MaterialCommunityIcons } from "@expo/vector-icons";

type PokemonStackParamList = {
  Home: undefined;
  Detail: { name: string };
};

const Tab = createBottomTabNavigator();
const PokemonStack = createNativeStackNavigator<PokemonStackParamList>();

function PokemonStackNavigator() {
  return (
    <PokemonStack.Navigator>
      <PokemonStack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: "Pokémons" }}
      />
      <PokemonStack.Screen
        name="Detail"
        component={DetailScreen}
        options={{ title: "Detalhes" }}
      />
    </PokemonStack.Navigator>
  );
}

export default function App() {
  return (
    <PaperProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ color, size }) => {
              const iconName = route.name === "Pokémons" ? "pokeball" : "star";
              return (
                <MaterialCommunityIcons
                  name={iconName}
                  size={size}
                  color={color}
                />
              );
            },
            tabBarActiveTintColor: "#e91e63",
            tabBarInactiveTintColor: "gray",
          })}
        >
          <Tab.Screen
            name="Pokémons"
            component={PokemonStackNavigator}
            options={{ headerShown: false }}
          />
          <Tab.Screen name="Favoritos" component={FavoritesScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}
