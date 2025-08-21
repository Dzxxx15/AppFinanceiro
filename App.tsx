import * as React from 'react';
import { createStaticNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Home from './views/Home';
import Financeiro from './views/Financeiro'
import Investimento from './views/Investimento'

const RootStack = createNativeStackNavigator({
  screens: {
    Home: Home,
    Financeiro: Financeiro,
    Investimento: Investimento

  },
});

const Navigation = createStaticNavigation(RootStack);

export default function App() {
  return <Navigation />;
}