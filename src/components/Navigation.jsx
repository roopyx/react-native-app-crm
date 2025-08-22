import { createMaterialBottomTabNavigator } from "@react-navigation/material-bottom-tabs";
import { Icon } from "react-native-vector-icons/EvilIcons";
import PeopleList from "./PeopleList.jsx";
import CompanyList from "./CompanyList.jsx";
import AddPerson from "./AddPerson.jsx";

const Tab = createMaterialBottomTabNavigator();
const Navigation = () => {
  return (
    <Tab.Navigator 
      initialRouteName="People" 
      activeColor="#FF7043" 
      barStyle={{
        backgroundColor: "#4db6ac"
      }}
    >
      <Tab.Screen
        name="people"
        component={PeopleList}
        options={{
          tabBarLabel: 'People',
          tabBarIcon: ({ color }) => (
            <Icon name={'user'} size={24} color={color} />
          )
        }}
      />
      <Tab.Screen
        name="Add"
        component={AddPerson}
        options={{
          tabBarLabel: 'Add',
          tabBarIcon: ({ color }) => (
            <Icon name={'plus'} size={24} color={color} />
          )
        }}
      />
      <Tab.Screen
        name="Company"
        component={CompanyList}
        options={{
          tabBarLabel: 'Company',
          tabBarIcon: ({ color }) => (
            <Icon name={'archive'} size={24} color={color} />
          )
        }}
      />
    </Tab.Navigator>
  )
}

export default Navigation;