import React from 'react';
import ReactDOM from 'react-dom';
import {App} from './App.js';
import {Audience} from './views/Audience.js';
import '@fortawesome/fontawesome-free/css/fontawesome.css';
import '@fortawesome/fontawesome-free/css/solid.css';
import '@fortawesome/fontawesome-free/css/brands.css';
import './styles.css';

ReactDOM.render(React.createElement(location.hash==='#sala'?Audience:App),document.getElementById('root'));

if(import.meta.env.PROD&&'serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register(import.meta.env.BASE_URL+'sw.js').catch(console.error));
