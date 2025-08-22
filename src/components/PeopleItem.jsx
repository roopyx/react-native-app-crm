import React from "react";
import { View, StyleSheet, Image, TouchableWithoutFeedback, Text } from "react-native";
import { connect } from "react-redux";
import Icon from 'react-native-vector-icons/EvilIcons';
import * as actions from "../actions/index.js";

const styles = StyleSheet.create({
  title: {
    top: -60,
    left: 100,
    fontSize: 24,
  },
  image: {
    height: 100,
  },
  action: {
    top: -30,
    backgroundColor: "black",
    color: "white",
    fontSize: 24
  },
  icon: {
    position: 'absolute',
    top: 15,
    left: 0,
    color: 'white',
    backgroundColor: 'rgba(255, 255, 255, 0)',
  }
});

const PeopleItem = ({ selectPerson, people }) => {
  return (
    <TouchableWithoutFeedback onPress={() => selectPerson(people)}>
      <View>
        <Image
          source={require('../images/background.jpg')}
          style={styles.image}
        />
        <Icon
          name={'user'}
          size={100}
          style={styles.icon}
        />
        <Text style={styles.title}>{people.firstName} {people.lastName}</Text>
        <Text style={styles.action}>{people.company}</Text>
      </View>
    </TouchableWithoutFeedback>
  );
};

export default connect(null, actions)(PeopleItem);