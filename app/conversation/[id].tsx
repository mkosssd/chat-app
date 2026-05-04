import { BackHandler, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router'

const ConversationScreen = () => {
    const params = useLocalSearchParams()

    useFocusEffect(
        React.useCallback(() => {
            const subscription = BackHandler.addEventListener("hardwareBackPress", () => {
                router.dismissAll()
                return true
            })

            return () => subscription.remove()
        }, [])
    )

    return (
        <View style={styles.container}>
            <Text>{params.id}</Text>
        </View>
    )
}

export default ConversationScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "white",
    },
})
