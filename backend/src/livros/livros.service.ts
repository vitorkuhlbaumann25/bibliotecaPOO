import { Injectable } from '@nestjs/common';
import { CreateLivroDto } from './dto/create-livro.dto';
import { UpdateLivroDto } from './dto/update-livro.dto';
import { Livro, } from './entities/livro.entity';

@Injectable()
export class LivrosService {
  //encapulamento EHP
  //pilar POO: encapsulamento, herança, polimorfismo
  private livros: Livro[] = [];


  create(titulo: string, autor: string, qtdPaginas: number) {
    //INSTALAR NOVO OBJETO LIVRO
    const novolivro = new Livro(0, titulo, autor, 0, qtdPaginas, true);
    novolivro.id = this.livros.length +1;
    novolivro.titulo = titulo;
    novolivro.autor = autor;
    novolivro.qtdPaginas = qtdPaginas;
    this.livros.push(novolivro);
    return novolivro;
  }

  findAll() {
    return this.livros;
  }

  findOne(id: number) {
    return `This action returns a #${id} livro`;
  }

  update(id: number,dados:Partial<Livro>) {
      const index = this.livros.findIndex(livro => livro.id === id);
      if (index >=0){
       this.livros[index]={...this.livros[index], ...dados}; 
        return `o livro #${id} foi atualizado com sucesso.`;
      }
    return `o livro #${id} não foi atualizado.`;

  }
  

  remove(id: number) {
    const index = this.livros.findIndex(livro => livro.id === id);
    if (index >=0){
      this.livros.splice(index, 1);
      return `livro #${id} removido com sucesso.`;
    }
    return `O livro #${id} não foi encontrado.`;
  }
}
