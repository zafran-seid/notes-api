//let everything happen here

import Fastify from "fastify";

import{
  createnote,
  readall,
  getbyid,
  updatenote,
  deletenote
} from './repository.ts';
// create an instance 
const fastify=Fastify({
    logger:true
});
//schema validation here will this stop the wrong execution?

//create an object to use them later
 const noteshema={
    type:'object',
    required:['title'],
    properties:{
        title:{type:'string',minlength:1},
        content:{type:'string'}
    }
 };
  const idschema={
    type:'object',
    required:['id'],
    properties:{
        id:{type:'string',},
       
    }
 }; 

 const querySchema={
    type:'object',
    properties:{
        q:{type:'string'}
    }
 };


 //let's create a fastify route 
 fastify.post('/notes',{schema:{body:noteshema}},async(request,reply)=>{
    const{title,content}=request.body as{
        title:string;
        content?:string
    };
    const now=new Date().toISOString();  

    const note={
        id:Date.now().toString(),
        title,
        content,
        createdAt:now,
        updatedAt:now
    };
    createnote(note);

    return reply.status(201).send(note);


 });

 fastify.get('/notes',{
   schema:{querystring:querySchema}},async(request)=>{
        const{q}= request.query as { q?:string};
        let notes=readall();

        if(q){
            notes=notes.filter(n=>n.title.includes(q)||(n.content&&n.content.includes(q)));
        }
    
    
    return notes;
 } );
 // update  to update the value in our database
   //upsate route
 fastify.put('/notes/:id', {schema:{params:idschema,
    body:noteshema}
 },async(request,reply)=>{
    const {id}=request.params as {id:string};
    const body=request.body as {title:string,content?:string};

    const updated=updatenote(id,{ ...body,updatedAt:new Date().toISOString()});
    if(!updated){
   return reply.status(404).send({
     error: "NotFoundError",
      message: "Note not found"
   });
    }
    return updated;
 });
 // delete notes bi id

 fastify.delete('/notes',{schema:{params:idschema}},async(request,reply)=>{
    const{id}=request.params as {id:string};
    const note=deletenote(id);

    if(!note){
        return reply.status(404).send({
             error: "NotFoundError",
      message: "Note not found"
        })

    }
    return reply.status(204).send();
 })

