let contacts = JSON.parse(localStorage.getItem('arrContacts'))||[];
const addContact = (name, tel) => {
    const newPerson = {
        name: name,
        phone: tel,
        id: Date.now(),
    }
    contacts.push(newPerson);
    localStorage.arrContacts=JSON.stringify(contacts);
}
const render=()=>{
    const container=document.createElement('div');
        container.id = 'contacts';
    for (const person of contacts) {
        let div=document.createElement('div');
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
        select.addEventListener('change',(ev)=>{
            updateCategory(person.id,ev.target.value)
        })
        div.addEventListener('dblclick',()=>{
            location.href=`/conatact-detailes.html?name=${person.name}&phone=${person.phone}`;
        })
    }
    return container;
}
const updateCategory=(id,category)=>{
    for (const element of contacts) {
        if (element.id===id){
            element.category=category;
            break;
        }
    }
    localStorage.arrContacts=JSON.stringify(contacts);
}
const del=()=>{
    contacts=[];
    localStorage.removeItem('arrContacts');
}
export {addContact,render,del};