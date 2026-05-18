


const Paciente = ({paciente, setPaciente}) => {

    const {nombreMascota, nombrePropietario, email, fechaIngreso, sintomas} = paciente
  return (
    <div className="mx-5 my-10 bg-white shadow-md px-5 py-10 rounded-xl">
      <p className="font-bold mb-3 text-gray-700 uppercase">Nombre: {""}
        <span className="font-normal normal-case text-black">{nombreMascota}</span>
      </p>
      <p className="font-bold mb-3 text-gray-700 uppercase">Propietario: {""}
        <span className="font-normal normal-case text-black">{nombrePropietario}</span>
      </p>
      <p className="font-bold mb-3 text-gray-700 uppercase">Email: {""}
        <span className="font-normal normal-case text-black">{email}</span>
      </p>
      <p className="font-bold mb-3 text-gray-700 uppercase">Fecha de ingreso: {""}
        <span className="font-normal normal-case text-black">{fechaIngreso}</span>
      </p>
      <p className="font-bold mb-3 text-gray-700 uppercase">Sintomas: {""}
        <span className="font-normal normal-case text-black">{sintomas}</span>
      </p>
     
      <div className="flex justify-between my-5">
        <button className="bg-indigo-600 text-white px-10 py-2 rounded-md uppercase font-bold hover:bg-indigo-700 cursor-pointer transition-all">Editar</button>
        <button className="bg-red-600 text-white px-10 py-2 rounded-md uppercase font-bold hover:bg-red-700 cursor-pointer transition-all"
        onClick={handleEliminar}
        >Eliminar</button>
      </div>
    </div>
  )
}

export default Paciente
