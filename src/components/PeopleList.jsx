import React, { useEffect } from "react";
import { View, StyleSheet, FlatList, Text } from "react-native";
import { connect } from "react-redux";
import { loadInitialContacts, selectPerson } from "../actions/index.js";
import PeopleItem from "./PeopleItem.jsx";
import PeopleDetail from "./PeopleDetail.jsx";

const styles = StyleSheet.create({
  container: {
    paddingTop: 80,
  }
});

const PeopleList = ({ people, detailView, loadInitialContacts }) => {
  useEffect(() => {
    loadInitialContacts();
  }, [loadInitialContacts]);  
  
  const renderInitialView = () => {
    if (detailView === true) {
      return <PeopleDetail />
    } else {
      return (
        <FlatList
          data={people}
          renderItem={({ item }) => <PeopleItem selectPerson={selectPerson} people={item} />}
          keyExtractor={(item, index) => index.toString()}
        />
      );
    }
  };

  return (
    <View style={styles.container}>
      {renderInitialView()}
    </View>
  );
};

const mapStateToProps = (state) => {
  return {
    people: state.people,
    detailView: state.detailView,
  };
}

export default connect(mapStateToProps, { loadInitialContacts })(PeopleList);