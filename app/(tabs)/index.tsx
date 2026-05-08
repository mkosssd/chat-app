import { Button, ButtonText } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import api from "@/services/api";
import { useQuery } from "@tanstack/react-query";
import { Image } from "expo-image";
import { router } from "expo-router";
import React from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";

export default function ChatHomeScreen() {
    const {
        data: chats,
        error,
        refetch,
        isFetching,
    } = useQuery({
        queryKey: ["chats"],
        queryFn: () => api.getAllRooms(),
    });

    const renderItem = ({ item }: any) => (
        <TouchableOpacity
            onPress={() => router.push(`/conversation/${item._id}`)}
            className="flex-row items-center px-4 py-3"
        >
            <Image
                source={{ uri: item.avatar }}
                style={{
                    width: 54,
                    height: 54,
                    borderRadius: 999,
                }}
            />

            <View className="flex-1 ml-3 border-b border-outline-800 pb-3">
                <View className="flex-row items-center justify-between">
                    <Text className="text-typography-0 font-bold text-base">
                        {item.name}
                    </Text>

                    <Text className="text-typography-400 text-xs">
                        {item.time}
                    </Text>
                </View>

                <Text
                    numberOfLines={1}
                    className="text-typography-300 text-sm mt-1"
                >
                    {item.message}
                </Text>
            </View>
        </TouchableOpacity>
    );

    if (error) {
        return (
            <View className="flex-1 items-center justify-center bg-background-950 px-6">
                <Text className="text-typography-0 text-xl">
                    Something went wrong
                </Text>

                <Text className="text-typography-400 mt-2 text-center">
                    Please try again later...
                </Text>

                <Button
                    onPress={() => refetch()}
                    action="primary"
                    className="mt-5 rounded-xl bg-primary-500"
                >
                    <ButtonText>Refresh</ButtonText>
                </Button>
            </View>
        );
    }

    return (
        <View className="flex-1 bg-background-950 pt-14">
            <View className="px-4 pb-4">
                <Text className="text-3xl font-extrabold">
                    Chats
                </Text>
            </View>

            {isFetching ? (
                <View className="flex-1 items-center justify-center">
                    <Spinner
                        size="large"
                        className="text-primary-500"
                    />
                </View>
            ) : (
                <FlatList
                    data={chats?.rooms}
                    keyExtractor={(item) => item._id}
                    renderItem={renderItem}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{
                        paddingBottom: 120,
                    }}
                />
            )}
        </View>
    );
}