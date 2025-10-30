import express from "express";
import cors from "cors";
import axios from "axios";

const app = express()
const port = 3000;

app.use(cors())
app.use(express.json())

type Book ={
   _id: string,
   title: string,
   author: string,
   pages: number,
   createdAt: Date,
   updatedAt: Date
}

let books: Book[]= [
{_id: crypto.randomUUID(), title: "Geronimo stilton", author: "Geronimo", pages: 20, createdAt: new Date(), updatedAt: new Date() },
{_id: crypto.randomUUID(), title: "Lolita", author: "titoPm", pages: 209, createdAt: new Date(), updatedAt: new Date() }
];

//Endpoint Post
app.post("/api/books",(req,res)=>{
const nuevoTitle= req.body.title;
const nuevoAuthor= req.body.author;
const nuevoPages= req.body.pages;


let nuevobook: Book = {
    _id: crypto.randomUUID(),
    title: nuevoTitle,
    author: nuevoAuthor,
    pages: nuevoPages,
    createdAt: new Date(),
    updatedAt: new Date()
}

if(typeof(nuevoTitle)==="string" && typeof(nuevoAuthor)==="string" && typeof(nuevoPages)==="number"){
    books.push(nuevobook);  
    res.status(201).send("created").json(nuevobook);
}else{
    res.status(400).send("Error, el body no es correcto");
}

});

//Endpoint get
app.get("/api/books",(req,res)=>{
    res.json(books);
    res.status(200).send("OK");
});
//
//Endpoint put
app.put("/api/books/:id",(req,res)=>{
    const id= String(req.params.id);
    const indice= books.findIndex((n)=> n._id===id);

    if(indice=== -1){
        return res.status(404).json({ Message: "Not Found" });
    }
    else{
     if(typeof(books[indice].title)==="string" && typeof(books[indice].author)==="string" && typeof(books[indice].pages)==="number"){
        books[indice]= {...books[indice], ...req.body};
        res.status(200).send("OK").json(books[indice]);
    }else{
         return res.status(400).json({ Message: "Error, el body no es correcto" });
    }
        
    }

});

//Endpoint delete
app.delete("/api/books/:id",(req,res)=>{
    const id= String(req.params.id);
    const existe= books.some((n)=> n._id==id);

    if(!existe){
        res.status(404).send("Not found").json({
            message:"Not found"
        });
    }else{
        res.status(200).send("OK").json({
            message:"Deleted Successfully"
        })
    }
});

//Comprobar endpoint valido
app.use((req, res) => {
  res.status(404).json({ error: "Endpoint not found" });
});






