import React from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { router } from "expo-router";

const chats = [
    {
        id: "1",
        name: "John Doe",
        message: "Hey! How are you?",
        time: "2:30 PM",
        avatar: "https://i.pravatar.cc/150?img=1",
    },
    {
        id: "2",
        name: "Alice",
        message: "Let's catch up tomorrow",
        time: "1:10 PM",
        avatar: "https://i.pravatar.cc/150?img=2",
    },
    {
        id: "3",
        name: "Rahul",
        message: "Project completed ✅",
        time: "Yesterday",
        avatar: "https://i.pravatar.cc/150?img=3",
    },
];

export default function ChatHomeScreen() {

    const renderItem = ({ item }: any) => (
        <TouchableOpacity onPress={() => router.push(`/conversation/${item.id}`)} style={styles.chatItem}>
            <Image source={{ uri: item.avatar }} style={styles.avatar} />

            <View style={styles.chatContent}>
                <View style={styles.row}>
                    <Text style={styles.name}>{item.name}</Text>
                    <Text style={styles.time}>{item.time}</Text>
                </View>

                <Text style={styles.message} numberOfLines={1}>
                    {item.message}
                </Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Chats</Text>

            <FlatList
                data={chats}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                ItemSeparatorComponent={() => <View style={styles.separator} />}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        paddingTop: 50,
    },
    header: {
        fontSize: 28,
        fontWeight: "bold",
        paddingHorizontal: 16,
        marginBottom: 10,
    },
    chatItem: {
        flexDirection: "row",
        padding: 12,
        alignItems: "center",
    },
    avatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
    },
    chatContent: {
        flex: 1,
        marginLeft: 12,
    },
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    name: {
        fontSize: 16,
        fontWeight: "600",
    },
    time: {
        fontSize: 12,
        color: "#888",
    },
    message: {
        fontSize: 14,
        color: "#555",
        marginTop: 4,
    },
    separator: {
        height: 1,
        backgroundColor: "#eee",
        marginLeft: 74,
    },
});
