import page from 'page';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { SearchUi , SearchLogic } from './pages/search.js';
import { Home } from './pages/home.js';
import '@fortawesome/fontawesome-free/css/all.min.css';

const app = document.getElementById('app');

page('/',() => {
  app.innerHTML= Home();
});
page('/search',  () => {
  app.innerHTML =  SearchUi();
   SearchLogic();
});

page()
