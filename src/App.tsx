import { useState } from "react";

type FormData = {
  firstName: string;
  lastName: string;
}

function App() {

  const [fullName, setFullName] = useState<string>('');

  // start useState with firstName and lastName as empty strings. is the good practice.
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName:''
  });

  // if change any input i will go treat 
  function handleInputChange(event: any) {
    const value = event.target.value;
    const name = event.target.name;
    setFormData({...formData, [name]: value});
  }

  function handleFormSubmit(event: any) {
    event.preventDefault();
    setFullName(formData.firstName + ' ' + formData.lastName);
  }

  return (
    <>
    <form onSubmit={handleFormSubmit} >
      <div>
        <input 
          name="firstName"
          value={formData.firstName}
          type="text" 
          placeholder="Digite seu nome"
          onChange={handleInputChange}
        />
      </div>
      <div>
        <input 
          name="lastName"
          value={formData.lastName}
          type="text" 
          placeholder="Digite o sobrenome"
          onChange={handleInputChange}
        />
      </div>
      <div>
        <button type="submit" >Mostrar nome completo</button>
      </div>
    </form>
    <div>
      <h2>{fullName}</h2>
    </div>
    </>
  );

}

export default App;
