
import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    Pressable,
    ScrollView,
    StyleSheet,
    Alert,
} from "react-native";
import { insertRecipe } from "../../database";

export default function AddRecipeScreen() {
    const [title, setTitle] = useState("");
    const [ingredients, setIngredients] = useState("");
    const [instructions, setInstructions] = useState("");
    const [image, setImage] = useState("");
    const [saving, setSaving] = useState(false);

    const handleSave = async () => {
        if (!title.trim() || !ingredients.trim() || !instructions.trim()) {
            Alert.alert("Eroare", "Completeaza titlul, ingredientele si instructiunile.");
            return;
        }

        try {
            setSaving(true);
            await insertRecipe(title.trim(), ingredients.trim(), instructions.trim(), image.trim() || null);
            Alert.alert("Succes", "Reteta a fost salvata.");
            setTitle("");
            setIngredients("");
            setInstructions("");
            setImage("");
        } catch (e) {
            console.log("Eroare la salvare:", e);
            Alert.alert("Eroare", "Nu s-a putut salva reteta.");
        } finally {
            setSaving(false);
        }
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <Text style={styles.title}>Adauga reteta personala</Text>

            <Text style={styles.label}>Numele retetei</Text>
            <TextInput
                style={styles.input}
                value={title}
                onChangeText={setTitle}
                placeholder="Ex: Paste cu pui"
            />

            <Text style={styles.label}>Ingrediente</Text>
            <TextInput
                style={[styles.input, styles.multiline]}
                value={ingredients}
                onChangeText={setIngredients}
                placeholder="Lista de ingrediente..."
                multiline
            />

            <Text style={styles.label}>Instructiuni</Text>
            <TextInput
                style={[styles.input, styles.multiline]}
                value={instructions}
                onChangeText={setInstructions}
                placeholder="Pas cu pas..."
                multiline
            />

            <Text style={styles.label}>Imagine (URL optional)</Text>
            <TextInput
                style={styles.input}
                value={image}
                onChangeText={setImage}
                placeholder="https://..."
            />

            <Pressable style={styles.button} onPress={handleSave} disabled={saving}>
                <Text style={styles.buttonText}>
                    {saving ? "Se salveaza..." : "Salveaza reteta"}
                </Text>
            </Pressable>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f9fafb",
    },
    content: {
        padding: 16,
    },
    title: {
        fontSize: 22,
        fontWeight: "bold",
        marginBottom: 16,
    },
    label: {
        fontSize: 14,
        fontWeight: "600",
        marginTop: 12,
        marginBottom: 4,
    },
    input: {
        borderWidth: 1,
        borderColor: "#d1d5db",
        borderRadius: 8,
        paddingHorizontal: 10,
        paddingVertical: 8,
        backgroundColor: "#fff",
    },
    multiline: {
        minHeight: 80,
        textAlignVertical: "top",
    },
    button: {
        marginTop: 20,
        backgroundColor: "#10b981",
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: "center",
    },
    buttonText: {
        color: "#fff",
        fontWeight: "bold",
        fontSize: 16,
    },
});
