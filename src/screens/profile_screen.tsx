import { View, Text, StyleSheet, Image } from "react-native";

export default function ProfileScreen() {
    return (
        <View style={styles.container}>
            <Image
            source={require("../../assets/usuario.png")}
            style={styles.avatar}
            />

            <Text style={styles.name}>Deborah Alves</Text>
            <Text style={styles.email}>deborahacvigliar@gmail.com</Text>

            <View style={styles.card}>
            <Text style={styles.cardTitle}>Informações</Text>
            <Text style={styles.cardText}>Pedidos realizados: 2</Text>
            <Text style={styles.cardText}>Favoritos: 10</Text>
            <Text style={styles.cardText}>Membro desde: 2025</Text>
            </View>

            <View style={styles.card}>
            <Text style={styles.cardTitle}>Endereço principal</Text>
            <Text style={styles.cardText}>Rua Noberto, 328</Text>
            <Text style={styles.cardText}>São Paulo - SP</Text>
            <Text style={styles.cardText}>CEP 15975-315</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        padding: 24,
        backgroundColor: "#f7f7fb",
    },
    avatar: {
        width: 110,
        height: 110,
        borderRadius: 55,
        marginTop: 24,
        marginBottom: 16,
    },
    name: {
        fontSize: 22,
        fontWeight: "700",
        color: "#1e1e1e",
    },
    email: {
        fontSize: 14,
        color: "#666",
        marginTop: 4,
        marginBottom: 24,
    },
    card: {
        width: "100%",
        backgroundColor: "#fff",
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 2 },
        elevation: 2,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: "700",
        marginBottom: 8,
        color: "#333",
    },
    cardText: {
        fontSize: 14,
        color: "#555",
        marginBottom: 4,
    },
});