class p{
    constructor(name, age){
        this.name = name;
        this.age = age;
    }

    getD(){
        return `${this.age} is ${this.name} years old. `;
    }
}

const p1 = new p("Lochana", 23);
console.log(p1);
