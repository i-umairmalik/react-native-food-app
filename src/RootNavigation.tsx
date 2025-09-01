import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import TaskList from './screens/TaskList';
import Projects from './screens/Projects';
const Tab = createBottomTabNavigator();

const RootNavigation: React.FC = () => {
  return (
    <Tab.Navigator>
      <Tab.Screen name="TaskList" component={TaskList} />
      <Tab.Screen name="Projects" component={Projects} />
    </Tab.Navigator>
  );
};

export default RootNavigation;
