import React from 'react';
import {Web3Provider} from './context/Web3Context';
import {SafeProvider} from './context/SafeContext';
import AppRouter from "./router";
import './App.css';

export const App = () => {
	return (
		<Web3Provider>
			<SafeProvider>
				<AppRouter />
			</SafeProvider>
		</Web3Provider>
	);
};

