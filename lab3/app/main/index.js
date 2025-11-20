
import React, { useEffect, useState } from "react";
import {
    View,
    Text,
    TextInput,
    FlatList,
    Image,
    Pressable,
    ActivityIndicator,
    StyleSheet,
} from "react-native";
import { router } from "expo-router";

const DEFAULT_CATEGORY = "Seafood";

export default function ExploreScreen() {
    const [query, setQuery] = useState("");
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(false);
    const [errorText, setErrorText] = useState("");

    useEffect(() => {
        fetchCategory(DEFAULT_CATEGORY);
    }, []);

    const fetchCategory = async (category) => {
        try {
            setLoading(true);
            setErrorText("");
            const res = await fetch(
                `https://www.themealdb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(
                    category
                )}`
            );
            const data = await res.json();
            setRecipes(data.meals || []);
        } catch (e) {
            setErrorText("Eroare la incarcarea retetelor.");
        } finally {
            setLoading(false);
        }
    };

    const searchByName = async () => {
        if (!query.trim()) {
            fetchCategory(DEFAULT_CATEGORY);
            return;
        }

        try {
            setLoading(true);
            setErrorText("");
            const res = await fetch(
                `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(
                    query.trim()
                )}`
            );
            const data = await res.json();
            if (data.meals) {
                setRecipes(data.meals);
            } else {
                setRecipes([]);
                setErrorText("Nu au fost gasite retete pentru cautarea data.");
            }
        } catch (e) {
            setErrorText("Eroare la cautare.");
        } finally {
            setLoading(false);
        }
    };

    const renderItem = ({ item }) => (
        <Pressable
            style={styles.card}
            onPress={() =>
                router.push({
                    pathname: "/main/recipe/[id]",
                    params: { id: item.idMeal },
                })
            }
        >
            <Image source={{ uri: item.strMealThumb }} style={styles.image} />
            <View style={styles.cardContent}>
                <Text style={styles.cardTitle}>{item.strMeal}</Text>
                <Text style={styles.cardSubtitle}>ID: {item.idMeal}</Text>
            </View>
        </Pressable>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Exploreaza retete</Text>
            <Text style={styles.info}>
                Implicit se afiseaza categoria {DEFAULT_CATEGORY}. Poti cauta dupa nume.
            </Text>

            <View style={styles.searchRow}>
                <TextInput
                    style={styles.input}
                    placeholder="Cauta reteta dupa nume..."
                    value={query}
                    onChangeText={setQuery}
                />
                <Pressable style={styles.searchButton} onPress={searchByName}>
                    <Text style={styles.searchButtonText}>Cauta</Text>
                </Pressable>
            </View>

            {loading && <ActivityIndicator size="large" style={styles.loader} />}

            {!!errorText && <Text style={styles.errorText}>{errorText}</Text>}

            <FlatList
                data={recipes}
                keyExtractor={(item) => item.idMeal}
                renderItem={renderItem}
                contentContainerStyle={styles.listContent}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: "#f8fafc",
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 4,
    },
    info: {
        fontSize: 14,
        color: "#4b5563",
        marginBottom: 12,
    },
    searchRow: {
        flexDirection: "row",
        marginBottom: 12,
    },
    input: {
        flex: 1,
        borderWidth: 1,
        borderColor: "#d1d5db",
        borderRadius: 8,
        paddingHorizontal: 10,
        paddingVertical: 8,
        marginRight: 8,
        backgroundColor: "#fff",
    },
    searchButton: {
        backgroundColor: "#3b82f6",
        paddingHorizontal: 12,
        justifyContent: "center",
        borderRadius: 8,
    },
    searchButtonText: {
        color: "#fff",
        fontWeight: "bold",
    },
    loader: {
        marginVertical: 16,
    },
    errorText: {
        color: "#ef4444",
        marginBottom: 8,
    },
    listContent: {
        paddingBottom: 16,
    },
    card: {
        flexDirection: "row",
        backgroundColor: "#fff",
        borderRadius: 8,
        marginBottom: 12,
        overflow: "hidden",
        elevation: 1,
    },
    image: {
        width: 90,
        height: 90,
    },
    cardContent: {
        flex: 1,
        padding: 8,
        justifyContent: "center",
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: "bold",
        marginBottom: 4,
    },
    cardSubtitle: {
        fontSize: 12,
        color: "#6b7280",
    },
});
