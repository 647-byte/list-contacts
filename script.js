const contacts=[

];
const el={
    form:document.getElementsByTagName('form')[0],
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
        const newPerson={
            name:name,
            phone:phone,
        }
        contacts.push(newPerson);
        el.form.reset();
    }
})
