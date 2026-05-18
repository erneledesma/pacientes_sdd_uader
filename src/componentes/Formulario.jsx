import { useState } from "react"
 
 const Formulario = ({pacientes, setPacientes}) => {

    const [nombreMascota, setNombreMascota] = useState("")
    const [nombrePropietario, setNombrePropietario] = useState("")
    const [email, setEmail] = useState("")
    const [fechaIngreso, setFechaIngreso] = useState("")
    const [sintomas, setSintomas] = useState("")


    const handleSubmit = (e) => {
        e.preventDefault()
      
        //validar el formulario
        if([nombreMascota, nombrePropietario, email, fechaIngreso, sintomas].includes("")) {
            console.log("Todos los campos son requeridos")
            return
        }

        //objeto con la informacion del paciente
        const paciente = { nombreMascota, nombrePropietario, email, fechaIngreso, sintomas }

        setPacientes([...pacientes, paciente])
        setNombreMascota("")
        setNombrePropietario("")
        setEmail("")
        setFechaIngreso("")
        setSintomas("")

        //reiniciar el formulario
        setNombreMascota("")
        setNombrePropietario("")
        setEmail("")
        setFechaIngreso("")
        setSintomas("")

        //eliminar el paciente

        //Editar el paciente
        
    }
   return (
     <div className="md:w-1/2 lg:w-2/5">
        <h2 className="font-black text-3xl text-center">Seguimiento de pacientes</h2>
        <p className="text-lg mt-5 text-center">Añade Pacientes y {""}
        <span className="text-indigo-600 font-bold">Administralos</span>
        </p>

        <form >
            <div>
                <label htmlFor="nombre" className="block text-gray-700 uppercase font-bold">Nombre Mascota</label>
                <input 
                    id="nombre_mascota"
                    type="text"
                    placeholder="Nombre de la mascota"
                    className="border-2 w-full p-2 mt-2 placeholder-gray-400 rounded-md"
                    value={nombreMascota}
                    onChange={(e) => setNombreMascota(e.target.value)}
                />
                <label htmlFor="nombre" className="block text-gray-700 uppercase font-bold">Nombre Propietario</label>
                <input 
                    id="nombre_propietario"
                    type="text"
                    placeholder="Nombre del propietario"
                    className="border-2 w-full p-2 mt-2 placeholder-gray-400 rounded-md"
                    value={nombrePropietario}
                    onChange={(e) => setNombrePropietario(e.target.value)}
                />
                <label htmlFor="nombre" className="block text-gray-700 uppercase font-bold">Email</label>
                <input 
                    id="email"
                    type="email"
                    placeholder="Email del propietario"
                    className="border-2 w-full p-2 mt-2 placeholder-gray-400 rounded-md"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <label htmlFor="nombre" className="block text-gray-700 uppercase font-bold">Fecha de ingreso</label>
                <input 
                    id="fecha_ingreso"
                    type="date"
                    className="border-2 w-full p-2 mt-2 placeholder-gray-400 rounded-md"
                    value={fechaIngreso}
                    onChange={(e) => setFechaIngreso(e.target.value)}
                />
                  <label htmlFor="nombre" className="block text-gray-700 uppercase font-bold">Sintomas</label>
                <textarea 
                    id="sintomas"
                    type="textarea"
                    className="border-2 w-full p-2 mt-2 placeholder-gray-400 rounded-md"
                    placeholder="Describe los sintomas"
                    value={sintomas}
                    onChange={(e) => setSintomas(e.target.value)}
                />
            </div>
                <input 
                    type="submit"
                    className="bg-indigo-600 w-full p-3 text-white uppercase font-bold hover:bg-indigo-700 cursor-pointer transition-all"
                    value="Agregar Paciente"
                    onClick={handleSubmit}
                />
           
        </form>

     </div>
   )
 }
 
 export default Formulario
 