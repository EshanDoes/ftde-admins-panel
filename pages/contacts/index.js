import { useRef, useEffect, useState } from 'react';

export default function Home(){
    const [currentContacts, setCurrentContacts] = useState([])
    const [selectedContact, setSelectedContact] = useState(0)

    function ContactList(){
      const contactList = currentContacts.map(func => <p key={func.id} className="text-pretty"><span className="inline-flex hoverable" onClick={() => openContact(func.id)}>{func.email} ― {func.subject}</span> <img className="w-8 h-8 inline-flex hoverable" onClick={() => deleteContact(func.id, func.email)} src="/trash.png" /></p>)
        return <div className="w-2/5 h-4/5 left-1/10 absolute outline-4 outline-foreground p-4 overflow-x-hidden overflow-y-auto">{contactList}</div>
    }
    function CurrentContact(){
      var openedContact = currentContacts.find(({ id }) => id === selectedContact)
      if(openedContact == undefined){
        openedContact = {email: "", subject: "", message: ""}
      }
        return (<div className="w-2/5 h-4/5 right-1/10 absolute outline-4 outline-foreground p-4 overflow-x-hidden overflow-y-auto">
        <p>E-mail: {openedContact.email}</p>
        <p>Subject: {openedContact.subject}</p>
        <p>ID: {openedContact.id}</p>
        <br />
        <p className="whitespace-pre-line text-pretty">{openedContact.message}</p>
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
          if (!res.ok) throw new Error('Deletion failed');

          const result = await res.json();

          // If API returned the updated requests, use them (reliable). Otherwise, fall back to re-fetch.
          if (result && result.requests) {
            setCurrentContacts(result.requests);
          } else {
            // Optimistic UI update and re-fetch
            setCurrentContacts(prev => prev.filter(item => !(item.id === id && item.email === email)));
            await getContacts();
          }
        } catch (error) {
          console.error(error);
        }
    }

    return (<>
      <style></style>
      <button onClick={getContacts} className="hoverable absolute justify-self-end align-self-flex-end bottom-[3%] left-[50%] transform-[translate-x(50%)]"><p>Get Contacts</p></button>
      <ContactList /><CurrentContact />
    </>)
}

