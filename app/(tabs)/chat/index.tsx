import { socket } from "@/utils/socket";
import React, { useEffect, useRef, useState } from "react";
import { View, Text, TextInput, Button, FlatList } from "react-native";

export default function ChatScreen() {
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState<any[]>([]);
    const [userTyping, setUserTyping] = useState<any>({});
    const roomId = "69e659038a892513e1b0bb30";

    const isTypingRef = useRef(false);

    const userData = {
        name: "Manas"
    };
    useEffect(() => {
        socket.emit("join room", roomId);

        socket.on("chat message", (msg) => {
            setMessages((prev) => [...prev, msg]);
        });

        socket.on("typing", (msg) => {
            setUserTyping(msg);
        });

        socket.on("stop typing", () => {
            setUserTyping({});
        });

        return () => {
            socket.emit("leave room", roomId);
            socket.off("chat message");
            socket.off("typing");
            socket.off("stop typing");
        };
    }, []);

    const stopTyping = () => {
        if (isTypingRef.current) {
            socket.emit("stop typing", roomId, userData);
            isTypingRef.current = false;
        }
    };

    const sendMessage = async () => {
        if (!message) return;

        stopTyping(); // ✅ stop typing on send

        try {
            await fetch("http://192.168.1.38:4000/api/message/send", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: "Bearer YOUR_TOKEN_HERE",
                },
                body: JSON.stringify({
                    content: message,
                    room_id: roomId,
                }),
            });
        } catch (error) {
            console.log("error", error);
        }

        setMessage("");
    };

    return (
        <View style={{ flex: 1, padding: 20, backgroundColor: "white" }}>
            <FlatList
                data={messages}
                keyExtractor={(item) => item._id}
                renderItem={({ item }) => (
                    <View>
                        <Text>{item.content}</Text>
                        <Text>{item.sender.name}</Text>
                    </View>
                )}
            />

            <TextInput
                value={message}
                placeholder="Type message"
                style={{ borderWidth: 1, marginVertical: 10 }}
                onFocus={() => {
                    // optional
                }}
                onBlur={() => {
                    stopTyping(); // ✅ guaranteed stop
                }}
                onChangeText={(text) => {
                    setMessage(text);

                    if (text.length > 0) {
                        if (!isTypingRef.current) {
                            socket.emit("typing", roomId, userData);
                            isTypingRef.current = true;
                        }
                    } else {
                        stopTyping(); // ✅ stop if input cleared
                    }
                }}
            />

            {userTyping?.name ? (
                <Text>{userTyping.name} is typing...</Text>
            ) : null}

            <Button title="Send" onPress={sendMessage} />
        </View>
    );
}