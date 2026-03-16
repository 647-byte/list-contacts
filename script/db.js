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
        const select=document.createElement('select');
        const op1=document.createElement('option');
        op1.textContent="חברים";
        op1.value="💛";
        const op2=document.createElement('option');
        op2.textContent="משפחה";
        op2.value="🏠";
        const op3=document.createElement('option');
        op3.textContent="עבודה";
        op3.value="💻";
        select.append(op1,op2,op3);
        div.append(name,tel,select);
        container.append(div);
    }
    return container;
}
export {addContact,render};