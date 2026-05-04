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
    novolivro.id = this.livros.length ++;
    novolivro.titulo = titulo;
    novolivro.autor = autor;
    novolivro.qtdPaginas = qtdPaginas;
    this.livros.push(novolivro);
    return novolivro;
  }

  findAll() {
    return `This action returns all livros`;
  }

  findOne(id: number) {
    return `This action returns a #${id} livro`;
  }

  update(id: number, updateLivroDto: UpdateLivroDto) {
    return `This action updates a #${id} livro`;
  }

  remove(id: number) {
    return `This action removes a #${id} livro`;
  }
}
