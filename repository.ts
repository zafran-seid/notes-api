import {note} from './type.ts';
let notes:note[]=[];

//create like the post
export function createnote(note:note):note{
    notes.push(note);
    return note;
}

// read all like  the get
export function readall():note[]{
    return notes;
}

//read one by using  the id

export function  getbyid(id:string):note | undefined{
 return notes.find(n=>n.id===id);
}

//update it is either using put or patch

export function updatenote(id:string,data:partial<note>):note |null{
    const note=notes.find(n=>n.id===id);
    if(!note) return null;
    Object.assign(note,data);//this will assign the data properties to note
    return note;
}

//delete 
export function deletenote(id:string):boolean{
    const index=notes.findIndex(n=>n.id===id);
    if(index===-1) return false;

    notes.splice(index,1);
    return true;

}