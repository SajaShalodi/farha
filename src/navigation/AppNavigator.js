import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const AppNavigator = () => {
    return ( <
        View style = { styles.container } >
        <
        Text style = { styles.title } > 🎉Farha < /Text> <
        Text style = { styles.subtitle } > Palestinian Wedding Planning App < /Text> <
        Text style = { styles.welcome } >
        Welcome!Your Farha app is running successfully. <
        /Text> <
        /View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        padding: 20,
    },
    title: {
        fontSize: 36,
        fontWeight: 'bold',
        color: '#FFC0CB',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 18,
        color: '#333333',
        marginBottom: 20,
        textAlign: 'center',
    },
    welcome: {
        fontSize: 16,
        color: '#666666',
        textAlign: 'center',
    },
});

export default AppNavigator;