import { useRef, useEffect, useState } from 'react';

export default function Home(){
    const [currentContacts, setCurrentContacts] = useState([])
    const [contactsShown, setContactsShown] = useState(false)
    const [selectedContact, setSelectedContact] = useState(0)

    function ContactList(){
      const contactList = currentContacts.map(func => <p key={func.id}><span className="inline-flex hoverable" onClick={() => openContact(func.id)}>{func.email} ― {func.subject}</span> <img className="w-8 h-8 inline-flex hoverable" onClick={() => deleteContact(func.id, func.email)} src="/trash.png" /></p>)
      return <div className="w-2/5 h-4/5 left-1/10 absolute outline-4 outline-foreground p-4 overscroll-x-none overscroll-y-auto">{contactList}</div>
    }
    function CurrentContact(){
      var openedContact = currentContacts.find(({ id }) => id === selectedContact)
      if(openedContact == undefined){
        openedContact = {email: "", subject: "", message: ""}
      }
      return (<div className="w-2/5 h-4/5 right-1/10 absolute outline-4 outline-foreground p-4 overscroll-x-none overscroll-y-auto">
        <p>E-mail: {openedContact.email}</p>
        <p>Subject: {openedContact.subject}</p>
        <br />
        <p>{openedContact.message}</p>
      </div>)
    }

    function openContact(contactId){
      setSelectedContact(contactId)
    }

    async function getContacts(){
        try {
          const res = await fetch('/api/getforms', {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
          });
          if (!res.ok) throw new Error('Find failed');
          
          const data = await res.json();
          setCurrentContacts(data.requests)
          setContactsShown(true)
          console.log(currentContacts)
        } catch (error) {
          console.error(error);
        }
    }
    async function deleteContact(id, email){
        try {
          const res = await fetch('/api/getforms', {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              email: email,
              id: id,
            }),
          });
          if (!res.ok) throw new Error('Deletion failed'); else getContacts();
        } catch (error) {
          console.error(error);
        }
    }

    return <>{contactsShown ? <><ContactList /><CurrentContact /></> : <button onClick={getContacts} className="hoverable"><p>Get Contacts</p></button>}</>
}

