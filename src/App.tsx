import Navbar from './components/template/navbar/Navbar' ;
import Posts from './components/Post/Posts';
import './App.css';
import { useState } from 'react';

function App() {
  // add ", setPosts" to enable state update
  const [posts] = useState([
    {
      id: 0,
      titulo: "Boas Vindas",
      mensagem: "Bem vindo ao blog do billy fazendas! noticias sobre o mundo da fazenda e de ZZZ.",
      imagem: "./src/assets/Logo_BillyFazendas.png"
    },
    {
      id: 1,
      titulo: "tuacha",
      mensagem: "tuacha1000vezes",
      imagem: "./src/assets/BillyFazendas_Baner.png"
    }
    
  ]);

  
  return (
    <div>
      <Navbar />

      <div className='posts-container'>
        <Posts posts={posts}/>
      </div>
      
    </div>
  );
}

export default App;   
