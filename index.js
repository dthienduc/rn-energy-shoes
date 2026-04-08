/**
 * @format
 */

import 'react-native-get-random-values';
import 'react-native-url-polyfill/auto';
import { Amplify } from 'aws-amplify';
import amplifyconfig from './src/amplifyconfiguration.json';
import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

Amplify.configure(amplifyconfig);

AppRegistry.registerComponent(appName, () => App);
