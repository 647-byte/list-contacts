const contacts = [

];
const addContact = (name, tel) => {
    const newPerson = {
        name: name,
        phone: tel,
        id: Date.now(),
    }
    contacts.push(newPerson);
}
const render=()=>{
    const container=document.createElement('div');

    for (const person of contacts) {
        let div=document.createElement('div');
        container.id = 'contacts';
        const name=document.createElement('p');
        name.textContent=person.name;
        const tel=document.createElement('p');
        tel.textContent=person.phone;
        div.append(name,tel);
        container.append(div);
    }
    return container;
}
export {addContact,render};