import React, { useState } from 'react'
import { View, Text, StyleSheet } from 'react-native'

const TaskList: React.FC = () => {
  const [isModalVisible, setIsModalVisible] =useState(false)
  return (
    <View style={styles.container}>
      <Text style={styles.header}>
        Hello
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
export default TaskList
