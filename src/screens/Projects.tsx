import React from 'react'
import { Text, View , StyleSheet} from 'react-native'

const Projects: React.FC = () => {
  return (
    <View style={styles.container}>
       <Text style={styles.header}>
        Projcets
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container:{
    flex: 1,
    backgroundColor: '#f5f5f5'
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold'
  }
})


export default Projects
