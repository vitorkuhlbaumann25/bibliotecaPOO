export class Livro {
    //Atributos
    id: number;
    titulo: string;
    autor: string;
    qtdPaginas: number;
    disponivel: boolean;
    //metodos
    //Construtor
    constructor(id: number, titulo: string, autor: string, ano: number, qtdPaginas: number, disponivel: boolean) {
        this.id = id;
        this.titulo = titulo;
        this.autor = autor;
        this.qtdPaginas = qtdPaginas;
        this.disponivel = true;
    }
}
