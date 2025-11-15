import { View, Text, StyleSheet, ImageBackground } from 'react-native'
import React from 'react'
import batManBg from '@/assets/images/batman.jpg'
const app = () => {
  return (
    <View style={styles.container}>
      <ImageBackground
        source={batManBg}
        resizeMode='cover'
        style={styles.image}
      >
        <Text style={styles.text}>I Am BatMan</Text>
      </ImageBackground>

    </View>
  )
}

export default app

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
    flex: 1,
    justifyContent: 'center',
  },
  text: {
    color: 'white',
    fontSize: 40,
    textAlign: 'center',
    backgroundColor:'rgba(0, 0, 0, 0.5)',
  }
})