import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
// import { Component1 } from './component1/component1';
import { Post } from './post/post';

@Component({
selector: 'app-root',
standalone: true,
imports: [Post, CommonModule],
templateUrl: './app.html',
styleUrl: './app.css'
})
export class App {
messaggio = 'Ciao dal componente padre!';
//array di post va messo nell'app.ts
posts = [
    {
      titolo: 'Post Corto',
      testo: 'esempio di testo1' // 17 caratteri -> MOSTRA
    },
    {
      titolo: 'Post Lungo',
      testo: 'Questo è un post con un testo troppo lungo per essere mostrato' // 61 caratteri -> NASCONDI
    },
    {
      titolo: 'Post Medio',
      testo: 'Testo di 20 caratteri' // 20 caratteri -> MOSTRA
    },
    {
      titolo: 'Altro Corto',
      testo: 'Ciao!' // 5 caratteri -> MOSTRA
    }
  ];
get postsVisualizzati() {
    return this.posts.filter(post => post.testo.length <= 20);
  }
}