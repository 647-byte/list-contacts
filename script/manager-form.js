import {addContact,render,del} from './db.js'
const el={
    form:document.getElementsByTagName('form')[0],
    btnPrint:document.getElementById('print'),
    btnDelet:document.getElementById('delet'),
    btnClose:document.getElementById('close'),
    contactsDiv: document.getElementById('contacts'),
}
el.form.elements.phon.addEventListener('keypress',(ev)=>{
    const ch=ev.key;
    if ((ch>'9'||ch<'0')&&ch!='-')
        ev.preventDefault();
})
el.form.addEventListener('submit',(ev)=>{
    ev.preventDefault();
    const name=el.form.elements.newName.value;
    const phone=el.form.elements.phon.value;
    if (name!=""&&phone!=""){
        addContact(name,phone);
        const oldContacts=document.getElementById('contacts');
        oldContacts.replaceWith(render());   
        el.form.reset();
    }
})
el.btnPrint.onclick=(ev)=>{
    ev.preventDefault();
    window.print();
}
el.btnDelet.onclick=(ev)=>{
    ev.preventDefault();
    del();
    document.getElementById('contacts').replaceWith(render());
}
el.btnClose.onclick=(ev)=>{
    ev.preventDefault();
    window.close();
}