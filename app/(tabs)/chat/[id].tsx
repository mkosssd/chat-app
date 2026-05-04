import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useLocalSearchParams } from 'expo-router'

const ChatScreen = () => {
    const params = useLocalSearchParams()
    console.log(params)
    return (
        <View>
            <Text>{params.id}</Text>
        </View>
    )
}

export default ChatScreen

const styles = StyleSheet.create({})