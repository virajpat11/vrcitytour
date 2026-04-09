import './styles.css';
import { App } from './app.js';

const mountNode = document.querySelector('#app');
const app = new App(mountNode);

void app.init();
