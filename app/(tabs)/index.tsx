import api from "@/services/api";
import { useQuery } from "@tanstack/react-query";
import { Image } from "expo-image";
import { router } from "expo-router";
import React from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";



export default function ChatHomeScreen() {
    const { data: chats, isLoading, error } = useQuery({
        queryKey: ['chats'],
        queryFn: () => api.getAllRooms(),
    })
    console.log('chats', chats)
    const renderItem = ({ item }: any) => (
        <TouchableOpacity onPress={() => router.push(`/conversation/${item._id}`)} style={styles.chatItem}>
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
                data={chats?.rooms}
                keyExtractor={(item) => item._id}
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
